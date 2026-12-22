#!/usr/bin/env python3
"""Camera Z filter - track checker, sheet writer and small helpers.

Usage:
  python3 ztrack.py check track.json          rule check; prints a report; exit 1 on errors
  python3 ztrack.py sheet track.json          camera sheet as a markdown table (the owner's reading copy)
  python3 ztrack.py stats track.json          summary numbers only
  python3 ztrack.py time narration.txt [words_per_second] [pause_between_sentences] [lead_in]
                                              estimated word times; one sentence per line in the file
  python3 ztrack.py ratio PEAK DURATION       distance ratio of an S-curve move (PEAK in %/s, DURATION in s)
  python3 ztrack.py peak RATIO DURATION       peak rate needed for a distance ratio over a duration

The track format and every check are described in references/z-track-format.md.
"""
import json
import math
import sys

CODES = {
    # travel moves
    "DrivePush", "CreepPush", "PullReveal", "CreepPull", "ArcOrbit", "SwayArc",
    "CraneUpLookDown", "CraneDownToFace", "TiltUpReveal", "ObjectRide",
    "DiveFollow", "GroundSkim", "LeadBack", "ThroughPass",
    # angles and framings
    "LowHero", "TopDown", "HighThreeQuarter", "MacroLand", "FaceWide", "DutchTransit",
    # focus and ending
    "RackReveal", "ForegroundWipe", "ReactionCreep",
    # transitions
    "ObjectFillMorph", "WhipPan", "FlipWipe", "MatchGraphic", "XrayIris", "PropDropIn",
}
# transitions that may carry the picture from one take (place/topic) to the next
SCENE_CHANGERS = {"ObjectFillMorph", "WhipPan", "FlipWipe", "MatchGraphic", "ForegroundWipe", "ThroughPass"}
TOPIC_ONLY = {"FlipWipe", "MatchGraphic"}      # only make sense at a change of topic
IN_PHASE_ONLY = {"XrayIris", "PropDropIn"}     # happen inside a phase: belong in codes, not transition_in
TIERS = {"S1": (10, 35), "S2": (40, 100), "S3": (100, 280), "S4": (300, 615)}
SIZES = ["XWS", "WS", "MS", "MCU", "CU", "MACRO"]
CLOSE, OPEN = {"CU", "MACRO"}, {"XWS", "WS", "MS"}
ANGLES = {"low", "eye", "high", "top"}
HEIGHTS = {"floor", "eye", "overhead"}
DIRS = {"in", "out", "side", "none"}
LANDS = {"creep", "tail", "through", "hold", "stop"}
EPS = 1e-6


def norm(code):
    return code.strip().lstrip("/")


def tfmt(t):
    """Seconds with up to two decimals, so the sheet never disagrees with the track."""
    return f"{t:.2f}".rstrip("0").rstrip(".") if t != int(t) else f"{t:.1f}"


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def house_of(track):
    h = dict(track.get("house") or {})
    h.setdefault("holds", False)
    h.setdefault("hold_max", 1.0)
    h.setdefault("hold_share_max", 0.25)
    h.setdefault("cuts", bool(track.get("allow_cuts")))
    return h


def stats(track):
    ph = track["phases"]
    dur = float(track.get("duration") or ph[-1]["t1"])
    lens = [p["t1"] - p["t0"] for p in ph]
    share, angles = {}, {}
    for p, ln in zip(ph, lens):
        share[p.get("speed", "?")] = share.get(p.get("speed", "?"), 0.0) + ln
        angles[p.get("angle", "?")] = angles.get(p.get("angle", "?"), 0.0) + ln
    return {
        "duration": dur,
        "phases": len(ph),
        "avg_phase": sum(lens) / len(lens),
        "pushes": sum(1 for p in ph if p.get("dir") == "in"),
        "pulls": sum(1 for p in ph if p.get("dir") == "out"),
        "share": {k: v / dur for k, v in sorted(share.items())},
        "angles": {k: v / dur for k, v in sorted(angles.items())},
        "takes": len({p.get("take") for p in ph}),
    }


def check(track):
    """Return (errors, warnings)."""
    err, warn = [], []
    strength = (track.get("strength") or "full").lower()
    full, light = strength == "full", strength == "light"
    house = house_of(track)
    ph = track.get("phases") or []
    if not ph:
        return ["track has no phases"], []
    dur = float(track.get("duration") or ph[-1]["t1"])

    def soft(msg):  # a Z-only rule: error in full strength, warning in blend
        (err if full else warn).append(msg)

    # timeline and numbering
    if [p.get("n") for p in ph] != list(range(1, len(ph) + 1)):
        err.append("phase numbers must run 1, 2, 3 ... in order")
    if abs(ph[0]["t0"]) > 0.05:
        err.append(f"phase 1 starts at {ph[0]['t0']} s, not 0 s")
    for a, b in zip(ph, ph[1:]):
        if abs(a["t1"] - b["t0"]) > 0.05:
            err.append(f"gap or overlap between phase {a['n']} (ends {a['t1']}) and phase {b['n']} (starts {b['t0']})")
    if abs(ph[-1]["t1"] - dur) > 0.05:
        err.append(f"last phase ends at {ph[-1]['t1']} s but the duration is {dur} s")

    planned_holds, z_hold_time, house_hold_time = 0, 0.0, 0.0
    prev = None
    for p in ph:
        n, ln = p.get("n"), p["t1"] - p["t0"]
        codes = [norm(c) for c in p.get("codes", [])]
        sp = p.get("speed")
        covered = bool(p.get("covered"))
        # vocabulary
        for c in codes:
            if c not in CODES:
                err.append(f"phase {n}: unknown shot code /{c}")
        if not codes:
            err.append(f"phase {n}: no shot code (a hold takes the framing code of the frame it holds)")
        if not str(p.get("hero", "")).strip():
            err.append(f"phase {n}: no hero object")
        if p.get("dir") not in DIRS:
            err.append(f"phase {n}: dir must be one of {sorted(DIRS)}")
        if p.get("angle") not in ANGLES:
            err.append(f"phase {n}: angle must be one of {sorted(ANGLES)}")
        if p.get("height") not in HEIGHTS:
            err.append(f"phase {n}: height must be one of {sorted(HEIGHTS)}")
        if p.get("size_end") not in SIZES:
            err.append(f"phase {n}: size_end must be one of {SIZES}")
        if p.get("size_start") is not None and p.get("size_start") not in SIZES:
            err.append(f"phase {n}: size_start must be one of {SIZES}")
        if p.get("land") not in LANDS:
            err.append(f"phase {n}: land must be one of {sorted(LANDS)}")
        if (prev and prev.get("take") == p.get("take") and prev.get("hero") == p.get("hero")
                and p.get("size_start") in SIZES and prev.get("size_end") in SIZES
                and p["size_start"] != prev["size_end"]):
            warn.append(f"phase {n}: starts at {p['size_start']} but phase {prev['n']} ended at {prev['size_end']} on the same hero")
        # speed tier
        if sp not in TIERS and sp != "HOLD":
            err.append(f"phase {n}: speed must be S1, S2, S3, S4 or HOLD")
        elif sp in TIERS and p.get("peak") is not None:
            lo, hi = TIERS[sp]
            if not (lo * 0.8 <= p["peak"] <= hi * 1.05):
                warn.append(f"phase {n}: peak {p['peak']} %/s does not fit {sp} ({lo}-{hi} %/s); change the tier or the peak")
        # lens
        mm = p.get("lens_mm")
        if mm is not None and (mm > 35 or mm < 12):
            warn.append(f"phase {n}: {mm} mm is outside the wide range (12-35 mm); the Z look never goes telephoto")
        # landing
        if p.get("land") == "stop":
            soft(f"phase {n}: a dead stop; land in a creep or a soft tail instead")
        lw = str(p.get("land_word", "")).strip()
        if p.get("dir") == "in" and sp == "S3" and p.get("land") != "through" and not lw:
            warn.append(f"phase {n}: an S3 push needs a land_word (the noun it lands on)")
        if lw and lw.lower() not in str(p.get("words", "")).lower():
            warn.append(f"phase {n}: land_word '{lw}' is not in this phase's words")
        prev = p
        if light or covered:
            continue
        # holds
        if sp == "HOLD":
            if p.get("planned_hold"):
                planned_holds += 1
                z_hold_time += ln
                if ln > 1.2 + EPS:
                    soft(f"phase {n}: planned hold of {ln:.2f} s (limit 1.2 s)")
            elif p.get("house_hold") and house["holds"] and not full:
                house_hold_time += ln
                if ln > house["hold_max"] + EPS:
                    warn.append(f"phase {n}: house hold of {ln:.2f} s is longer than the house limit of {house['hold_max']} s")
            else:
                z_hold_time += ln
                if ln > 0.4 + EPS:
                    if full:
                        err.append(f"phase {n}: hold of {ln:.2f} s (limit 0.4 s); turn it into an S1 creep")
                    else:
                        warn.append(f"phase {n}: hold of {ln:.2f} s; if the workflow holds here mark it house_hold, otherwise make it an S1 creep")
        # lengths
        if ln < 0.25 - EPS:
            err.append(f"phase {n}: only {ln:.2f} s long; merge it into a neighbour")
        if ln > 4.5 + EPS:
            warn.append(f"phase {n}: {ln:.1f} s in one phase; split it or add a second surge")
        if sp == "S3" and ln > 2.5 + EPS:
            warn.append(f"phase {n}: S3 for {ln:.1f} s; a drive move lasts 0.5-2.2 s")
        s4_limit = 1.6 if "DiveFollow" in codes else 1.0  # a fall is followed for as long as it lasts
        if sp == "S4" and ln > s4_limit + EPS:
            soft(f"phase {n}: S4 for {ln:.1f} s; a snap lasts 0.2-{s4_limit:.1f} s")
        # land, then glow
        if p.get("highlight") and sp in ("S3", "S4") and p.get("land") not in ("tail", "creep"):
            warn.append(f"phase {n}: highlight on a fast move; land first, then glow")
    if light:
        return err, warn

    # hold totals
    if planned_holds > 1:
        soft(f"{planned_holds} planned holds; the limit is one per short")
    if z_hold_time / dur > 0.05 + EPS:
        soft(f"camera is held for {z_hold_time / dur:.0%} of the runtime outside house holds (limit 5%)")
    if house_hold_time / dur > house["hold_share_max"] + EPS:
        warn.append(f"house holds fill {house_hold_time / dur:.0%} of the runtime (house limit {house['hold_share_max']:.0%})")
    # first and last
    if ph[0].get("speed") == "HOLD" and not ph[0].get("covered"):
        err.append("phase 1 is a hold; the first frame must already be moving")
    last = ph[-1]
    last_ok = (last.get("speed") == "S1"
               or (last.get("speed") == "HOLD" and (last.get("planned_hold") or last.get("covered")
                                                    or (last.get("house_hold") and house["holds"] and not full))))
    if not last_ok:
        soft("the last phase is not slow; end on an S1 creep or the one planned hold")
    # breathing
    run_dir, run_n = None, 0
    for p in ph:
        d = p.get("dir")
        if d in ("in", "out") and d == run_dir:
            run_n += 1
        else:
            run_dir, run_n = d, 1
        # the references never run more than three pushes together; long retreats of several pulls do occur
        if d == "in" and run_n == 3:
            warn.append(f"phases {p['n'] - 2}-{p['n']}: three pushes in a row; a pull, an arc or a ride between them breathes better")
        if d == "in" and run_n == 4:
            soft(f"phases {p['n'] - 3}-{p['n']}: four pushes in a row; break them with a pull or an arc")
        if d == "out" and run_n == 4:
            warn.append(f"phases {p['n'] - 3}-{p['n']}: four pulls in a row; add a push to a detail")
    s = stats(track)
    if s["pushes"] and s["pulls"]:
        ratio = s["pushes"] / s["pulls"]
        if not 0.6 <= ratio <= 1.7:
            warn.append(f"push:pull is {s['pushes']}:{s['pulls']}; keep it close to 1:1")
    elif len(ph) > 4:
        warn.append("the track has pushes or pulls only; the camera must breathe both ways")
    # rest after speed: fast phases that all flow "through" leave no moment to read the picture
    start = None
    for i, p in enumerate(ph + [None]):
        fast = p is not None and p.get("speed") in ("S3", "S4") and p.get("land") == "through"
        if fast and start is None:
            start = i
        if not fast and start is not None:
            span = ph[i - 1]["t1"] - ph[start]["t0"]
            if span > 3.5 + EPS:
                warn.append(f"phases {ph[start]['n']}-{ph[i - 1]['n']}: {span:.1f} s of S3/S4 flowing through with no landing; let one of them land in a creep or add a slow phase")
            start = None
    # variety
    key = lambda p: (p.get("angle"), p.get("height"), p.get("size_end"))
    start = 0
    for i in range(1, len(ph) + 1):
        if i == len(ph) or key(ph[i]) != key(ph[start]):
            span = ph[i - 1]["t1"] - ph[start]["t0"]
            if span > 4.5 + EPS:
                who = f"phase {ph[start]['n']}" if i - 1 == start else f"phases {ph[start]['n']}-{ph[i - 1]['n']}"
                warn.append(f"{who}: same angle, height and size for {span:.1f} s; change one of them")
            start = i
    # density and tier mix
    lo, hi = (1.0, 3.0) if str(track.get("engine", "")).lower().startswith("ai") else (0.8, 2.2)
    if full and not lo <= s["avg_phase"] <= hi:  # in blend the written shots set the density
        warn.append(f"average phase is {s['avg_phase']:.2f} s; aim for {lo}-{hi} s with this engine")
    if s["share"].get("S4", 0) > 0.15:
        warn.append(f"S4 fills {s['share']['S4']:.0%} of the runtime (keep under 15%)")
    if s["share"].get("S3", 0) > 0.55:
        warn.append(f"S3 fills {s['share']['S3']:.0%} of the runtime (the references use 29-45%); some drives should be glides")
    s1 = s["share"].get("S1", 0)
    if s1 < 0.10 and not house["holds"]:
        warn.append(f"S1 fills only {s1:.0%}; explanation lines need creeps to breathe")
    if s1 > 0.60:
        warn.append(f"S1 fills {s1:.0%}; add drive moves on the keywords")
    # transitions
    for a, b in zip(ph, ph[1:]):
        tin = norm(b["transition_in"]) if b.get("transition_in") else None
        if tin and tin not in CODES:
            err.append(f"phase {b['n']}: unknown transition /{tin}")
        if tin in IN_PHASE_ONLY:
            err.append(f"phase {b['n']}: /{tin} happens inside a phase; put it in codes, not transition_in")
        if a.get("take") != b.get("take"):
            if tin in SCENE_CHANGERS:
                continue
            if b.get("house_cut") and house["cuts"] and not full:
                continue
            if full:
                err.append(f"phase {b['n']}: new take with no designed transition (a hard cut)")
            else:
                warn.append(f"phase {b['n']}: hard cut; if the workflow cuts here mark it house_cut, otherwise use a transition")
        elif tin in TOPIC_ONLY:
            warn.append(f"phase {b['n']}: /{tin} inside one take; keep it for a topic change")
    # two scales per take
    takes = {}
    for p in ph:
        takes.setdefault(p.get("take"), []).append(p)
    for tk, plist in takes.items():
        if plist[-1]["t1"] - plist[0]["t0"] < 4.0:
            continue
        sizes = {p.get("size_end") for p in plist} | {p.get("size_start") for p in plist}
        if not (sizes & CLOSE and sizes & OPEN):
            warn.append(f"take {tk}: needs both a close size (CU or MACRO) and an open size (MS, WS or XWS)")
    return err, warn


def print_stats(track):
    s = stats(track)
    print(f"duration {s['duration']:.1f} s | {s['phases']} phases | average {s['avg_phase']:.2f} s | takes {s['takes']}")
    print(f"pushes {s['pushes']} | pulls {s['pulls']}")
    print("runtime by speed: " + ", ".join(f"{k} {v:.0%}" for k, v in s["share"].items()))
    print("runtime by angle: " + ", ".join(f"{k} {v:.0%}" for k, v in s["angles"].items()))


def sheet(track):
    rows = ["| # | Take | Time (s) | Words | Hero | Shot code | Angle, height | Size | Lens | Speed | Landing | Transition in |",
            "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |"]
    notes = []
    prev_take = None
    for p in track["phases"]:
        codes = " + ".join("/" + norm(c) for c in p.get("codes", []))
        size = p.get("size_end", "")
        if p.get("size_start") and p["size_start"] != size:
            size = f"{p['size_start']} to {size}"
        speed = p.get("speed", "")
        if p.get("peak") is not None:
            speed += f" ({p['peak']} %/s)"
        elif p.get("side_rate") is not None:
            speed += f" (side {p['side_rate']} %/s)"
        if p.get("house_hold"):
            speed += ", house hold"
        if p.get("covered"):
            speed += ", under overlay"
        land = p.get("land", "")
        if p.get("land_word"):
            land += f" on '{p['land_word']}'"
        if p.get("highlight"):
            land += ", then glow"
        if p.get("transition_in"):
            tin = "/" + norm(p["transition_in"])
        elif prev_take is not None and p.get("take") != prev_take:
            tin = "hard cut (house)" if p.get("house_cut") else "hard cut"
        else:
            tin = ""
        prev_take = p.get("take")
        lens = f"{p['lens_mm']} mm" if p.get("lens_mm") else ""
        rows.append(f"| {p.get('n', '')} | {p.get('take', '')} | {tfmt(p['t0'])}-{tfmt(p['t1'])} | {p.get('words', '')} | {p.get('hero', '')} | "
                    f"{codes} | {p.get('angle', '')}, {p.get('height', '')} | {size} | {lens} | {speed} | {land} | {tin} |")
        if str(p.get("note", "")).strip():
            notes.append(f"- Phase {p.get('n')}: {p['note']}")
    out = "\n".join(rows)
    for n in track.get("notes") or []:
        notes.append(f"- {n}")
    if notes:
        out += "\n\nNotes\n\n" + "\n".join(notes)
    return out


def time_words(path, wps=3.5, pause=0.4, lead=0.2):
    t = lead
    with open(path, encoding="utf-8") as fh:
        sentences = [ln.strip() for ln in fh if ln.strip()]
    print(f"estimated at {wps} words/s, {pause} s between sentences, {lead} s lead-in (replace with real word timings when the voiceover exists)")
    for i, sentence in enumerate(sentences, 1):
        words = sentence.split()
        print(f"\nsentence {i}: {t:.2f}-{t + len(words) / wps:.2f} s")
        for w in words:
            print(f"  {t:6.2f}  {w}")
            t += 1.0 / wps
        t += pause
    print(f"\nnarration ends at {t - pause:.2f} s")


def main(argv):
    cmd = argv[1] if len(argv) > 1 else ""
    try:
        if cmd == "ratio" and len(argv) == 4:
            peak, dur = float(argv[2]), float(argv[3])
            print(f"distance ratio {math.exp(0.64 * peak * dur / 100):.2f}x  (S-curve move, peak {peak:g} %/s, {dur:g} s)")
            return 0
        if cmd == "peak" and len(argv) == 4:
            ratio, dur = float(argv[2]), float(argv[3])
            pk = math.log(ratio) * 100 / (0.64 * dur)
            tier = next((k for k, (lo, hi) in TIERS.items() if lo * 0.8 <= pk <= hi * 1.05), "between tiers" if pk < 615 else "faster than S4: split the move or use two surges")
            print(f"peak {pk:.0f} %/s  ({tier}) for a {ratio:g}x move in {dur:g} s")
            return 0
        if cmd == "time" and len(argv) >= 3:
            time_words(argv[2], *[float(a) for a in argv[3:6]])
            return 0
        if cmd not in ("check", "sheet", "stats") or len(argv) != 3:
            print(__doc__)
            return 2
        track = load(argv[2])
    except (OSError, ValueError) as exc:
        print(f"could not run: {exc}")
        return 2
    if cmd == "sheet":
        print(sheet(track))
        return 0
    if cmd == "stats":
        print_stats(track)
        return 0
    err, warn = check(track)
    print(f"Camera Z check - strength: {track.get('strength', 'full')}")
    print_stats(track)
    for e in err:
        print("ERROR  ", e)
    for w in warn:
        print("WARNING", w)
    print(f"{len(err)} errors, {len(warn)} warnings" + ("" if err else " - PASS"))
    return 1 if err else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
