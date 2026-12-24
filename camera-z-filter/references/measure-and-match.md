# Measure and match: getting reference speed out of an AI video model

Added in 1.2.0, after the first full run of the filter through an AI video model. The camera plan
passed the checker with 0 errors and 0 warnings, and the finished video still moved at about a
third of the reference's speed. The plan was right; the model's footage was slow. This file says
how to see that in numbers and what to do about it.

Contents: 1. Measure a finished video · 2. Target numbers · 3. What an AI model does to a plan ·
4. Seven rules for AI video · 5. Edit-side camera polish · 6. What polish cannot do ·
7. What the rules achieved

## 1. Measure a finished video

```bash
python3 scripts/zmeasure.py reference.mp4 render.mp4
```

It tracks every frame (feature tracking on the picture, captions masked out) and prints one table.
Needs `opencv-python` and `numpy`. Run it on every finished render before calling the camera done,
and put the table in the report to the owner.

| Row | Meaning |
| --- | --- |
| Camera moves per 10 s | Pushes and pulls of a quarter second or more. Density. |
| Median push length, peak | How long a push lasts and how fast it gets (zoom rate, %/s). |
| Moves over 200 / 300 %/s | How many moves reach drive speed and snap speed. Read this with the median: adding slow creeps lowers the median without making the video slower. |
| Mean zoom rate | Average size change per second over the whole video: overall energy. |
| Time HOLD / S1 / S2 / S3 / S4 | Share of runtime in each speed tier (speed-and-easing.md). |
| Longest still stretch | Longest run under 10 %/s on every axis. |
| Average roll | Horizon roll in degrees per second, averaged over the whole video. |
| Repeated frames | Frames identical to the one before: judder from frame-rate conversion or slow motion. |
| Frame-to-frame shake | Roughness of the zoom rate from one frame to the next. |
| Picture changes | Cuts, whips and cutaway pops together. Approximate: fast moves can be counted too. |

The numbers come from the 2D picture, so compare only videos measured with this script.

## 2. Target numbers

Video 4 is a 33 s single-story reference Short (989 frames tracked). "Typical first render" is the
same story through an AI video model with a clean Z track, five clips of 6-8 s, four or five moves
each, converted from 24 to 30 fps.

| Measure | Video 4 (reference) | Typical first render | Aim for |
| --- | --- | --- | --- |
| Camera moves per 10 s | 7.6 | 4.6 | 6.5 or more |
| Median push length | 0.53 s | 1.02 s | 0.5-0.8 s |
| Median push peak | 321 %/s | 110 %/s | 200 %/s or more |
| Time at S4 | 20% | 4% | 8-15% |
| Average roll | 23 deg/s | 5 deg/s | 12 deg/s or more |
| Longest still stretch | 0.77 s | 1.27 s | under 0.8 s |
| Repeated frames | 4.5% | 23.7% | under 3% |
| Frame-to-frame shake | 5 | 13 | under 8 |

Video 4 also changes the picture about 19 times in 33 s (cuts into cutaways, whips, a few plain
cuts). Rule 1 of the skill (one take per topic) was measured on Videos 2 and 3 and is unchanged;
whether a single-story short should cut that often is the owner's call.

## 3. What an AI model does to a plan

- **It spreads moves thin.** Asked for five moves in 8 s, it performs all five, each at an even,
  gentle rate. Push length doubles and peak speed falls to about a third.
- **It keeps the horizon level** unless roll is written into the move with a number.
- **It stalls between moves.** A "then" in the prompt often becomes a half-second pause.
- **It outputs 24 fps.** Converting to 30 fps repeats one frame in five, and slowing a clip to fit
  the narration repeats more. The camera then judders even where the move is right.
- **It draws exact graphics loosely.** Masks, outlines and iris shapes come out soft or wrong.
- **It lands near the word, not on it.** Timings inside a clip drift by up to half a second.

## 4. Seven rules for AI video

1. **Two or three moves per clip, one clause per clip.** Plan clips of 3-5 s of screen time. A
   33 s short is about ten clips, not five. This replaces "3-5 moves in an 8-10 s clip".
2. **Over-generate, then compress.** Ask for about 1.6 times the screen time (a 3 s slot is a 5 s
   clip) and speed it up in the edit. Compression multiplies every move's speed and never repeats
   a frame. Never stretch a clip to fill time: plan enough footage instead.
3. **Place the landing in the edit.** With spare footage, the edit can put each landing on its
   word exactly (section 5). Write the prompt for the right order of moves; do not rely on its
   timings.
4. **Write roll into every travel move**, with a number: "the horizon tilted about 20 degrees,
   levelling as the camera arrives". Keep faces level.
5. **Use speed words the model obeys.** S3: "a whip-fast push, arriving fast and slowing over a
   full second". S4: "a whip-fast snap with motion blur". Describe the camera once per clip as "a
   fast, agile flying camera held very close to the subject", and put "slow drifting camera" in
   the avoid list.
6. **Start mid-move.** "The first frame is already in fast motion: ..." A clip that begins on a
   settled frame wastes its first half second.
7. **Join short clips with the transitions, not with hope.** Between two clips of one take use an
   object-fill match (A ends with the object filling the frame, B starts there), a through-pass
   (a notch, a lens, a doorway), or a three-frame snap blur. Whips stay for place changes. Exact
   graphics (masks, dotted outlines, rings) are drawn in the edit over a clean generated shot.

Also: master at the model's own frame rate (usually 24 fps) with every frame unique. When a slot
truly needs slow motion below about 0.7x, make in-between frames (motion interpolation) for that
stretch only; check a few of them by eye, since drawn styles can smear.

## 5. Edit-side camera polish

Free, and worth doing on every AI render. All of it is 2D work on the finished frames.

- **Time ramp inside each phase.** Map output time `u` (0-1 across the phase) to source time with
  `0.35*u + 0.65*(1 - (1 - u)**2.2)`. The move starts at about 1.8 times speed and lands at about
  a third: a `tail` landing made in the edit. Use it on pushes that land on a keyword; keep
  `through` phases linear.
- **Digital creep under every stall.** Where the footage sits still, scale the picture at 10 %/s
  or more toward the hero object (about x1.105 per second), then breathe back out during the next
  pull. Stay under x1.22 on 1080p footage or the lines soften.
- **Roll.** Up to about 3 degrees, shaped as `sin(pi*u)**2` so it peaks mid-move and is level at
  the landing. A rolled 9:16 frame needs overscan: scale at least `cos(a) + 1.78*sin(a)` (x1.09
  for 3 degrees). Never roll a phase that lands on a face.
- **Whip join.** Three frames each side of the cut: horizontal blur growing 70, 150, 260 px with a
  slide of 6%, 18%, 38% of frame width toward the cut, then the reverse on the new clip.
- **Object-fill morph.** Push digitally into the object (x1 to x5 over the last 0.4 s, exponent
  2.2), fade to its flat colour over the last four frames, and start the next clip on that colour.

## 6. What polish cannot do

Measured on the same render before and after polish: repeated frames 23.7% to 0.8%, shake 13 to 6,
longest still 1.27 s to 0.71 s, moves per 10 s 4.6 to 6.1. Peak push speed and time at S4 did not
move. Polish fixes smoothness and stillness; it cannot add speed that is not in the footage. If
the peak speed is under about 150 %/s after polish, regenerate with rules 1 and 2.

## 7. What the rules achieved

The same story, regenerated with rules 1-7 (ten clips, 53 s of footage for 33 s of screen time)
and polished as in section 5:

| Measure | Video 4 (reference) | First render | With the rules |
| --- | --- | --- | --- |
| Camera moves (pushes and pulls) | 25 | 15 | 20 |
| Moves over 200 %/s | 15 | 4 | 8 |
| Moves over 300 %/s | 14 | 1 | 5 |
| Mean zoom rate | 80 %/s | 45 %/s | 89 %/s |
| Time at S3 + S4 | 49% | 33% | 52% |
| Time at S4 | 20% | 4% | 12% |
| Average roll | 23 deg/s | 5 deg/s | 18 deg/s |
| Longest still stretch | 0.77 s | 1.27 s | 0.38 s |
| Repeated frames | 4.5% | 23.7% | 1.1% |

Overall energy, roll and smoothness reach the reference. Two things do not yet: the count of
moves (20 against 25) and the half-second lunges above 300 %/s (5 against 14). The next lever is
more compression on the lunges only: generate push clips at twice their slot or more, and keep
the reaction and reading phases near real speed.
