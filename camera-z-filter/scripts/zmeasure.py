#!/usr/bin/env python3
"""Camera Z filter - measure the camera of a finished video.

Tracks every frame and reports how the camera actually moved, so a render can be
compared with a reference in numbers and not by eye.

Usage:
  python3 zmeasure.py video.mp4                    one video
  python3 zmeasure.py reference.mp4 render.mp4     side by side (first one is the reference)
  python3 zmeasure.py --json out.json video.mp4    also save the per-frame track

Needs: opencv-python, numpy.

What the numbers mean and how to act on them: references/measure-and-match.md.
The numbers come from the 2D picture (feature tracking), not from a 3D camera file:
treat them as close estimates, and compare videos measured with this same script.
"""
import json
import sys

import cv2
import numpy as np

W, H = 360, 640            # tracking size (9:16). Other shapes are resized to this.
CAPTION_BAND = (0.72, 0.83)  # share of frame height ignored (burned-in captions)


def track(path):
    """Per-frame global motion: zoom rate, sideways speed, roll, frame difference."""
    cap = cv2.VideoCapture(path)
    if not cap.isOpened():
        sys.exit(f"cannot open {path}")
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    mask = np.full((H, W), 255, np.uint8)
    mask[int(H * CAPTION_BAND[0]):int(H * CAPTION_BAND[1]), :] = 0
    mask[:int(H * 0.04), :] = 0
    prev = None
    rows = []
    i = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        g = cv2.cvtColor(cv2.resize(frame, (W, H), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
        if prev is not None:
            diff = float(np.mean(cv2.absdiff(g, prev)))
            s, tx, ty, rot, inl, n = 1.0, 0.0, 0.0, 0.0, 0, 0
            p0 = cv2.goodFeaturesToTrack(prev, 400, 0.01, 7, mask=mask)
            if p0 is not None and len(p0) >= 12:
                p1, st, _ = cv2.calcOpticalFlowPyrLK(prev, g, p0, None, winSize=(21, 21), maxLevel=3)
                a, b = p0[st.ravel() == 1], p1[st.ravel() == 1]
                n = len(a)
                if n >= 12:
                    m, inm = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=2.0)
                    if m is not None:
                        s = float(np.hypot(m[0, 0], m[1, 0]))
                        rot = float(np.degrees(np.arctan2(m[1, 0], m[0, 0])))
                        c = m @ np.array([W / 2, H / 2, 1.0])
                        tx, ty = float(c[0] - W / 2) / W, float(c[1] - H / 2) / H
                        inl = int(inm.sum())
            rows.append(dict(t=i / fps, diff=diff, s=s, tx=tx, ty=ty, rot=rot, inl=inl, n=n))
        prev = g
        i += 1
    return dict(path=path, fps=fps, frames=i, rows=rows)


def _smooth(x, k):
    k = max(1, int(k))
    return np.convolve(x, np.ones(k) / k, mode="same")


def stats(tr):
    fps, rows = tr["fps"], tr["rows"]
    t = np.array([r["t"] for r in rows])
    zoom = np.array([np.log(max(r["s"], 1e-3)) * fps * 100 for r in rows])      # %/s
    lat = np.hypot([r["tx"] * fps * 100 for r in rows], [r["ty"] * fps * 100 for r in rows])  # % of frame/s
    roll = np.array([r["rot"] * fps for r in rows])                              # deg/s
    diff = np.array([r["diff"] for r in rows])
    ratio = np.array([r["inl"] / max(r["n"], 1) for r in rows])
    k = round(fps * 0.23)                       # about a quarter second
    zc = np.clip(zoom, -700, 700)
    zs, ls = _smooth(zc, k), _smooth(np.clip(lat, 0, 400), k)
    # one speed scale for pushes and slides: sideways 18 %/s reads like a 40 %/s zoom
    eq = np.maximum(np.abs(zs), ls * 2.2)
    tiers = {
        "HOLD": float(np.mean(eq < 10)), "S1": float(np.mean((eq >= 10) & (eq < 40))),
        "S2": float(np.mean((eq >= 40) & (eq < 100))), "S3": float(np.mean((eq >= 100) & (eq < 300))),
        "S4": float(np.mean(eq >= 300)),
    }
    still, best, cur = eq < 10, 0, 0
    for v in still:
        cur = cur + 1 if v else 0
        best = max(best, cur)
    # pushes and pulls: runs of one zoom direction above 15 %/s lasting a quarter second or more
    sign = np.where(zs > 15, 1, np.where(zs < -15, -1, 0))
    runs, i, n = [], 0, len(t)
    while i < n:
        j = i
        while j < n and sign[j] == sign[i]:
            j += 1
        if sign[i] != 0 and (j - i) / fps >= 0.25:
            runs.append((int(sign[i]), (j - i) / fps, float(np.max(np.abs(zs[i:j])))))
        i = j
    pushes = [r for r in runs if r[0] > 0]
    pulls = [r for r in runs if r[0] < 0]
    changes = (diff > 28) & (ratio < 0.35)      # cut, whip or cutaway pop: approximate
    n_changes = int(sum(1 for q in range(n) if changes[q] and not changes[q - 1]))
    med = lambda xs, q: float(np.median([x[q] for x in xs])) if xs else 0.0
    return {
        "length_s": float(t[-1]) if n else 0.0, "fps": fps,
        "moves_per_10s": 10 * len(runs) / float(t[-1]) if n else 0.0,
        "pushes": len(pushes), "pulls": len(pulls),
        "push_len_s": med(pushes, 1), "push_peak": med(pushes, 2),
        "pull_len_s": med(pulls, 1), "pull_peak": med(pulls, 2),
        "fast_200": sum(1 for r in runs if r[2] >= 200), "fast_300": sum(1 for r in runs if r[2] >= 300),
        "mean_zoom": float(np.mean(np.abs(zs))),
        "share": tiers, "longest_still_s": best / fps,
        "roll_deg_s": float(np.mean(np.abs(_smooth(roll, k)))),
        "repeated_frames": float(np.mean(diff < 0.35)),
        "shake": float(np.median(np.abs(zc - _smooth(zc, round(fps * 0.17))))),
        "picture_changes": n_changes,
    }


ROWS = [
    ("Camera moves per 10 s", lambda s: f"{s['moves_per_10s']:.1f}"),
    ("Pushes : pulls", lambda s: f"{s['pushes']} : {s['pulls']}"),
    ("Median push length", lambda s: f"{s['push_len_s']:.2f} s"),
    ("Median push peak", lambda s: f"{s['push_peak']:.0f} %/s"),
    ("Median pull peak", lambda s: f"{s['pull_peak']:.0f} %/s"),
    ("Moves over 200 / 300 %/s", lambda s: f"{s['fast_200']} / {s['fast_300']}"),
    ("Mean zoom rate", lambda s: f"{s['mean_zoom']:.0f} %/s"),
    ("Time HOLD / S1 / S2 / S3 / S4", lambda s: " / ".join(f"{100 * s['share'][k]:.0f}%" for k in ("HOLD", "S1", "S2", "S3", "S4"))),
    ("Longest still stretch", lambda s: f"{s['longest_still_s']:.2f} s"),
    ("Average roll", lambda s: f"{s['roll_deg_s']:.0f} deg/s"),
    ("Repeated frames", lambda s: f"{100 * s['repeated_frames']:.1f}%"),
    ("Frame-to-frame shake", lambda s: f"{s['shake']:.0f}"),
    ("Picture changes (approx.)", lambda s: f"{s['picture_changes']}"),
]


def main(argv):
    save = None
    if argv and argv[0] == "--json":
        save, argv = argv[1], argv[2:]
    if not argv:
        sys.exit(__doc__)
    tracks = [track(p) for p in argv]
    if save:
        json.dump(tracks if len(tracks) > 1 else tracks[0], open(save, "w"))
    sts = [stats(tr) for tr in tracks]
    names = ["reference" if (i == 0 and len(argv) > 1) else f"video {i + (0 if len(argv) > 1 else 1)}" for i in range(len(argv))]
    for nm, p, s in zip(names, argv, sts):
        print(f"{nm}: {p}  ({s['length_s']:.1f} s at {s['fps']:.2f} fps)")
    print("| Measure | " + " | ".join(names) + " |")
    print("| --- |" + " --- |" * len(names))
    for label, fn in ROWS:
        print(f"| {label} | " + " | ".join(fn(s) for s in sts) + " |")


if __name__ == "__main__":
    main(sys.argv[1:])
