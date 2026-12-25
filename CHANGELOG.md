# Change log

Newest first. The version number is the `Version:` line in `camera-z-filter/SKILL.md`.

## 1.3.0 - 2026-12-25

Learned from a test that met every measured target and was still rejected: its opening was a
swirl through branches before the hero object appeared, and the camera never settled. The owner
supplied a 6 s example of the camera to follow from now on.

- New rule 15, "Move, land, rest": every move is a straight line to or from the hero object,
  lands softly and is followed by about a second of slow creep. The opening frame shows the hero
  object and the first move goes straight to it. Arcs, orbits and tilts need a reason in the line.
- `reference-timelines.md`: "The owner's example", the 6 s clip second by second, with its
  measured numbers.
- `measure-and-match.md`: new section 8 with the measured comparison, what went wrong and the
  camera sentence to use; rule 4 (roll only where the move has a reason) and rule 5 (tell the
  model to rest; "never stops moving" and "slow drifting camera" are gone) rewritten; the targets
  are stated as checks, not goals.
- `adapters.md`: the AI video clip template now alternates MOVE and REST lines and avoids
  orbiting, arcing and swirling instead of "static camera".
- `SKILL.md`: the numbers are a check, not a goal; the one-world check gains "no decoration".
- No change to the 29 codes, the track format, the checker or `zmeasure.py`.

## 1.2.1 - 2026-12-24

- `zmeasure.py` also reports the moves over 200 and 300 %/s and the mean zoom rate, because the
  median push peak drops when slow creeps are added.
- `measure-and-match.md` section 7: the measured result of the 1.2.0 rules on the same story, and
  what still falls short of the reference.

## 1.2.0 - 2026-12-24

Learned from the first full run through an AI video model: the track passed the checker, and the
finished video still moved at about a third of the reference's speed.

- New `scripts/zmeasure.py`: tracks every frame of a finished video and prints its camera numbers
  (moves per 10 s, push length and peak, time in each speed tier, roll, longest still stretch,
  repeated frames), alone or beside a reference.
- New `references/measure-and-match.md`: target numbers from a fourth measured reference, what an
  AI video model does to a plan, seven rules for AI video, and the free edit-side camera polish
  (time ramps, digital creep, roll, whip joins, object-fill morph).
- AI video clip planning changed from "3-5 moves in an 8-10 s clip" to 2-3 moves per clip, one
  clause per clip, generated about 1.6 times longer and compressed in the edit.
- S3 prompt wording made stronger; exact graphics and frame-rate advice added to the adapter.
- `SKILL.md`: new section "After a render exists: measure, then match".
- No change to the 29 codes, the 14 rules, the track format or the checker.

## 1.1.0 - 2026-12-22

- This repository is now the master copy. `SKILL.md` says how to load the skill from here and how
  to save changes back here.
- Added the three move sheets and the code that renders them.

## 1.0.0 - 2026-12-22

- First version: 29 shot codes, 4 speed tiers, 14 rules, three strengths (Full, Blend, Light),
  script and engine adapters, the track checker, two reference tracks and two worked examples.
