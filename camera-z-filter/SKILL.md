---
name: camera-z-filter
description: "Camera Z filter: a camera-motion engine that rewrites ONLY the camera part of any video script in the measured Zack D. Films grammar (one-take flow, push and pull breathing, speed tiers S1-S4, soft landings, wide lens close to the subject, 29 shot codes) and returns a readable camera sheet. Workflow-neutral: run it on a Clever Reasons, Mostly Miracle, Sagar vs Earth, Otto Clips, Drawn Fortunes or any other master script, story sheet, scene review sheet or shot list. Use whenever the user says 'Camera Z filter', 'Z filter', 'apply the Z camera', 'Zack camera', 'redefine / rewrite / upgrade the camera motion', 'camera sheet', 'camera move sheet', 'shot codes', asks for Zack D. Films style camera work on a script, or asks what a shot code such as /DrivePush or /ObjectFillMorph means."
---

# Camera Z filter

A filter, not a workflow. It takes a script that already exists and rewrites its camera part so the
camera behaves like the two Zack D. Films reference Shorts that were measured frame by frame
(793 and 1,426 frames tracked). Story, narration, cast, look and sound stay as they are.

The grammar in one breath: one unbroken camera flight per topic, following one hero object per
sentence, moving in a straight line to it, landing softly on each noun as the narrator says it,
resting there in a slow creep while the viewer reads it, and then moving on.

Version: 1.3.0 (change log: `CHANGELOG.md` in the repository)

## Source of truth: the GitHub repository

The master copy of this skill lives at https://github.com/cloudSAGAR/CameraZFilter, in the folder
`camera-z-filter/`. A copy saved in an app can be older, so work from the repository.

**When the skill runs.** Get the repository first: attach it with the session's repository tool if
there is one, then `git clone --depth 1`, or `git pull` when a clone is already there. If its
`SKILL.md` has a higher version than this one, follow the repository's `SKILL.md`. Take
`references/`, `assets/` and `scripts/` from the repository in every case. If the repository
cannot be reached, use the files saved with this copy, and say in one line which version was used.

**When the owner asks for a change to the skill.** Make it in the repository, not only in the chat:

1. Pull the latest version, and edit the files in `camera-z-filter/`.
2. Run `scripts/ztrack.py check` on every track in `assets/`. All of them must pass.
3. Raise the version line above, and add an entry to `CHANGELOG.md`: what changed and why.
4. Show the owner the change. Commit and push to `main` once the owner has asked for or approved it.
5. Offer the updated skill for the app too, so the saved copy does not fall behind.

Running the filter on a script never changes the repository. The repository is public: never put
client material, unpublished scripts, keys or passwords in it.

First time using this skill, read `references/worked-example.md`: it shows a full run from a
plain shot list to the four outputs.

## What it never does

- It never generates video, images, voice or music. It only writes text.
- It never edits another skill. It returns a rewritten camera part for one script. Changing a
  workflow's own rules is a separate edit that the owner approves.
- It never changes narration words, story facts, cast, costumes or sound.
- It does not fix problems outside the camera. If it notices one (an overlay in the wrong place,
  a fact that looks wrong), it leaves it and mentions it in the check report.

## Before starting, settle four things

Ask only for what the request and the script do not already answer.

1. **The script.** A master script, story sheet, scene review sheet, brief or shot list. It needs
   the narration and what happens on screen.
2. **The workflow.** If the script belongs to a channel workflow, read that workflow's bible
   skill first (for example `clever-reasons-bible`, `mostlymiracle-bible`, `sagarvsearth-bible`).
   Its locked rules are house rules: see "Strength and house rules".
3. **Strength.** `full`, `blend` or `light`. A script with no workflow gets `full`. A workflow
   script whose bible has locked camera rules that clash with the Z grammar is the owner's call:
   ask once, "Full Z or Blend?", naming the two or three biggest clashes. If nobody can answer,
   use `blend` and say so at the top of the result.
4. **Engine.** An AI video model (Seedance, Happy Wan, Veo and similar) or a code engine
   (Blender, Three.js). This decides the wording of output C and how dense the plan should be.

## The seven steps

### 1. Split the narration into phrases and time them
Cut at natural caption breaks: 2-4 words, about 0.5-1.2 s each. Mark the sentence starts and the
keyword (noun) of each phrase.

Timing sources, best first:
1. Real voiceover word timings.
2. Times already written in the script (row or shot times): keep them and spread each row's words
   evenly inside it.
3. The script's stated pace, or 3.5 words per second:
   `python3 scripts/ztrack.py time narration.txt 3.5 0.4`.

When 2 and 3 disagree, written times win. The one exception: at `full` strength, when the written
times belong only to the cut-based shot list being replaced, re-time the rows to the narration and
flag it. Say which source was used; with estimates, landings are good to about a quarter of a second and need
a re-time once the voiceover exists.

### 2. Pick the hero object for each sentence
The hero object is the one thing that sentence is about: a prop, a part, a face, an animal. The
camera keeps it on the centre vertical line and travels with it when it moves. Change it only at
a sentence start or on a reveal, or the viewer loses the thread.

### 3. Group phrases into takes
A take is one unbroken camera flight in one place and time. Inside a take there is no cut.

- `full`: start a new take only when the topic, place or time really changes. A 30 s
  single-story Short is 1-3 takes; a list Short is one take per item.
- `blend` and `light`: keep the script's own shots. Each written shot (footage between two cuts)
  is one take, and a cut written in the script is a house cut. Put the Z phases inside each shot.
  Where two neighbouring shots would clearly be better as one flight, do not merge them silently:
  list it under "Suggested merges" in the check report and let the owner decide. Merge without
  asking only where the workflow's bible itself asks for long takes.

One unbroken take needs action the cut-based script never described (how the pen gets from the
drawer to the paper). Add only the bridging action needed to connect two written beats, keep it
plain, and list it in the check report as "bridging action".

### 4. Write the camera phases
For each phrase choose a shot code from `references/shot-codes.md` (start with its "pick by
narration cue" table), then fill in angle, height, shot size at start and end, lens, speed tier,
landing and landing word. Read `references/speed-and-easing.md` before choosing speeds: the tier
decides how a move feels, and the landing decides whether it looks like the reference or like a
generic zoom.

Density: a phrase is the smallest unit the camera reacts to, not a quota. Fast moves take one
phrase; an S1 creep or a ride runs under several. At `full` strength aim for an average phase of
1.2-1.7 s for a code engine and 1.2-2.0 s for an AI video model. A model performs 2-3 described
moves per clip well and spreads more than that thin, so plan short clips (one clause each) and
read `references/measure-and-match.md` before writing output C for an AI video model. In `blend` the written shots set the density: usually one or
two moves per shot, plus the house hold if the workflow has one.

A highlight, glow, cutaway or scale prop (/XrayIris, /PropDropIn, `highlight`) adds something to
the picture. Use them when the script already has that kind of element or the workflow uses
graphics; otherwise propose them and mark them "added element, optional" in the check report.

### 5. Place the transitions
Between takes use one designed transition (/ObjectFillMorph, /WhipPan, /FlipWipe, /MatchGraphic,
/ForegroundWipe or /ThroughPass). A plain hard cut never appears in the references. In `blend`,
a house cut stays a cut and is marked `house_cut`.

### 6. Write the track and run the checker
Write the plan as a Z track (JSON; fields and the full list of checks are in
`references/z-track-format.md`) and run:

```bash
python3 scripts/ztrack.py check track.json
```

Fix every ERROR. Read every WARNING and either fix it or keep it with a one-line reason in that
phase's `note` (or the track's `notes` when it belongs to no phase). In `blend`, mark the
workflow's own holds and cuts with `house_hold` / `house_cut` and describe them in the `house`
block: then a correct blend passes clean and a real fault still stands out.

Both reference videos pass with 0 errors and 0 warnings (`assets/reference-v2-track.json`,
`assets/reference-v3-track.json`). A clean pass means the plan's rhythm, speed mix and landings
are inside the range the references show. It does not prove the camera choices are right for the
story: that is step 7.

Helpers: `ztrack.py ratio PEAK DURATION` gives the distance ratio of a move, and
`ztrack.py peak RATIO DURATION` gives the peak rate a planned size change needs, so the sheet and
the engine numbers agree.

### 7. One-world and story check (by reading, not by script)
Walk through the phases in order and confirm:

- **State in equals state out.** Each phase starts where the previous one ended: same place, same
  object position, same camera distance. The camera cannot be at floor level in one phase and
  overhead in the next with no travel between.
- **Sizes stay real.** An object keeps one size across all phases. If the camera goes inside
  something, that thing is big enough to hold what was shown inside it.
- **The right side of the wall.** When the camera is inside a room, vehicle or boat, the inside is
  behind the subject, not the outside view.
- **Eye lines.** A person looks toward what they react to.
- **The move serves the line.** Each move shows what the narrator is saying at that moment.
- **Rest after speed.** Every landing is followed by a slow phase, so the viewer can read what the
  camera found (rule 15). Two fast phases in a row are for a hook or a topic change only.
- **No decoration.** Each arc, orbit and tilt can be explained by the line spoken over it. The
  first move of the video goes straight to the hero object.
- **Reactions get time.** A face, or the object's own "reaction" (the ink finally flowing), lasts
  0.6 s or more, usually on an S1 creep.

These are judgement checks. A break is fine when the story intends it; it is slop when it is random.

## The 15 rules, and why each exists

1. **One take per topic.** Cuts give the viewer a place to swipe away; an unbroken flight does not.
2. **One hero object per sentence, on the centre line.** In the references captions sit at about
   77% of frame height and the hero object lives between 25% and 65%, so the eye never has to
   hunt. Use the workflow's own caption position when it differs.
3. **The camera turns on the words.** Every phase starts on a phrase boundary; no phase is
   shorter than a phrase.
4. **Breathe.** After a push comes a pull, an arc or a ride. Pushes and pulls stay near 1:1.
   Three pushes in a row are rare; four never happen.
5. **Never still.** No hold over 0.4 s. A "hold" is an S1 creep of at least 10 %/s. One planned
   hold of up to 1.2 s is allowed, normally the last shot.
6. **Land on the noun.** The fast part of a push ends as the keyword is spoken. A highlight fires
   in the soft tail, after the camera has slowed ("land, then glow").
7. **S-curve always.** About 0.5 s to speed up and 0.5 s to slow down. Macro arrivals get a soft
   tail of up to 1.25 s. Never linear, never a dead stop.
8. **Speed follows the sentence.** Hook S3, explanation S1-S2, keyword detail S3, topic change
   S4, ending S1.
9. **Change angle, height or size every 2-4 s.** Three heights only: floor, eye, overhead.
10. **Two scales per take.** Each take visits a close size (CU or MACRO) and an open size (MS or
    wider), and most sentences do too. The contrast makes a push feel like a discovery.
11. **Wide lens, close camera.** The camera body travels (a dolly). No telephoto, no optical zoom.
12. **Roll in transit, level on faces.** Dutch roll belongs to travelling moves and object shots
    that have a reason for it (rule 15): an opening dive, a whip, a fall. Not to every move.
13. **Start moving.** Frame 1 is already inside a move.
14. **End slow.** The last shot is an S1 creep on a reaction or a result, or the one planned hold.
15. **Move, land, rest.** Every move goes in a straight line to or from the hero object, lands
    softly, and is followed by about a second of S1 creep on the object before the next move. A
    move that circles, swirls or tilts for no story reason is decoration: it hides the object and
    the viewer swipes. This matters most in the first second. The opening frame already shows the
    hero object, and the first move goes straight to it. An /ArcOrbit, /SwayArc or /DutchTransit
    needs a reason in the line being spoken. See "The owner's example" in
    `references/reference-timelines.md`.

## What to deliver

Always these four, in this order, as text. Nothing is generated. `references/worked-example.md`
shows each one.

**A. Camera sheet.** The table from `python3 scripts/ztrack.py sheet track.json`, with a short
key above it: the speed tiers, the landings, and one line for each code used. This is the owner's
reading copy, so it must be readable without opening the references. If the subject is unusually
small or large, add the size ladder used (see speed-and-easing.md).

**B. The rewritten camera part, in the script's own format.** Put the new camera text into the
same columns or lines the original used, so the script drops straight back into its workflow.
Method and known formats: `references/adapters.md`, section 1.

**C. Engine wording.** For an AI video model: camera lines per clip. For a code engine: numbers
per phase plus the conventions they use. `references/adapters.md`, sections 2 and 3.

**D. Check report.** Short, and a table when there are more than three items:
- the checker's summary line;
- timing source used;
- warnings kept, each with its reason;
- house-rule conflicts: house rule, Z rule, which was applied;
- suggested merges, bridging action and added elements, each marked as the owner's choice;
- anything noticed outside the camera.

Then stop and wait. The workflow's own approval gates still apply after this skill returns.

## After a render exists: measure, then match

A clean check proves the plan, not the footage. When a video made from the track exists, measure
it against its reference before calling the camera done:

```bash
python3 scripts/zmeasure.py reference.mp4 render.mp4
```

Report the table to the owner. If the render is slower, stiller or rougher than the reference,
`references/measure-and-match.md` says what to do: the free edit-side polish first (time ramps,
digital creep, roll, unique frames), and a shorter-clip, over-generated regeneration when the
peak speed is still low. Measuring and polishing change no script and no skill.

The numbers are a check, not a goal. Never add a push, a punch-in, a tilt or a speed ramp only to
raise a measured number: a cut that hits every target can still be restless and hard to watch.
When the numbers and the owner's example disagree, follow the example (rule 15) and report the
numbers as they are.

## Strength and house rules

A channel's locked rules outrank this filter. The filter is a lens put over a workflow, not a
replacement for it.

| Strength | What is applied | What stays as written |
| --- | --- | --- |
| `full` | All 15 rules and all 29 codes. Shots may be merged into long takes; cuts become designed transitions. | Narration, story, cast, look, sound. |
| `blend` | Z phases, speed tiers, landings and shot codes inside each shot. | The script's shots and cuts, and every locked house rule (holds, lens, realism, graphics). |
| `light` | Speed tiers and landings on the moves that already exist. | Shots, cuts, holds and angles. |

In the track set `"strength"`, and for `blend` or `light` add the `house` block, for example
`"house": {"holds": true, "hold_max": 0.8, "hold_share_max": 0.25, "cuts": true}`.

**Conflicts.** Workflows have rules that disagree with the Z grammar: dead holds on punchlines, a
level horizon with deep focus, "move then hold" shots, hard cuts on key words, a real physical
camera only. In `blend` and `light` the house rule wins. In `full` the Z rule wins, except rules
that protect the workflow's look or safety (realism, no graphics inside clips, cast rules), which
always stay. Either way list every conflict in the check report. Never resolve one silently: the
owner decides whether a house rule should bend.

## When the user asks what a code means

Answer from `references/shot-codes.md` in two or three plain sentences: what the camera does,
when it is used, its usual speed. No need to run the steps.

## Reference files

| File | Read it when |
| --- | --- |
| `references/worked-example.md` | First use, or unsure what a finished result looks like. |
| `references/shot-codes.md` | Choosing codes in step 4, or explaining a code. |
| `references/speed-and-easing.md` | Choosing speeds, landings, lens and sizes in step 4. |
| `references/z-track-format.md` | Writing the track in step 6; what the checker does and does not check. |
| `references/adapters.md` | Writing outputs B and C. |
| `references/reference-timelines.md` | A move is hard to imagine: see how the references did it, second by second. |
| `references/measure-and-match.md` | The engine is an AI video model, or a finished render needs comparing with a reference. |
| `assets/reference-v2-track.json`, `assets/reference-v3-track.json` | Ground truth tracks; copy their shape. |
