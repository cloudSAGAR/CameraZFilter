# Worked example: a plain shot list through the filter

A complete run at `full` strength for a code engine. The input is a test script with no workflow.
The track is in `assets/example-pen-track.json`. Read this once to see the shape of the four
outputs; do not copy its choices, because every script needs its own.

Contents: Input · Settings and timing · Output A · Output B · Output C · Output D · What to
notice · Second example in brief (`blend`, AI video)

## Input

```
# TEST SCRIPT - "Why your pen never floods" (30 s explainer Short, no workflow)

Engine: coded 3D animation (Three.js). Final video 30 fps, vertical 9:16.
Pace: about 3.3 words per second. No voiceover recorded yet.

## Narration
This tiny ball is why your pen never floods.
It is a tungsten carbide sphere, smaller than a grain of rice, held in a brass socket.
As you write, the ball rolls, and ink from the tube above sticks to it.
The gap around the ball is thinner than a hair, so only a thin film of ink gets through.
Lift the pen, and the ball seals the tip like a cork.
That is why a pen can sit for a year and still write on the first stroke.

## Current shot list (camera is plain; this is the part to redo)
1. 0-4 s   Hand holds a pen above paper. Static medium shot.
2. 4-10 s  Cut to close-up of the pen tip. Static.
3. 10-17 s Cut to cross-section graphic of the tip, ink flowing. Slow zoom in.
4. 17-23 s Cut to extreme close-up of the gap. Static.
5. 23-26 s Cut to pen lifting off paper. Static.
6. 26-30 s Cut to pen lying in a drawer, then writing a line. Static wide.
```

## Settings and timing

- No workflow, so no house rules. Strength `full` (asked for). Engine: Three.js, 30 fps, 9:16.
- No voiceover exists. The script states a pace (3.3 words per second) and also has old shot
  times, and they disagree. The old times belong only to the cut-based shot list that `full`
  strength replaces, so the six rows were re-timed to the sentences at the stated pace
  (`ztrack.py time`). This is said at the top of the result and again in output D.

## Output A: camera sheet

**Speed tiers**

- **S1 Creep** - the picture grows or shrinks 10-35% per second. Barely noticeable. Used under explanation and for the ending. This is what replaces every "static" shot.
- **S2 Glide** - 40-100% per second. A smooth, steady move. Reveals and arcs.
- **S3 Drive** - 100-280% per second. A fast, decisive push or pull onto a keyword.
- **S4 Snap** - 300-615% per second, with motion blur. Only for the x-ray entry and exit and the time jump.

**Landings**

- **tail** - arrives fast, then slows down for up to a second as the part fills the frame.
- **creep** - slows into an S1 creep in the same direction and keeps going. Never a dead stop.
- **through** - flows straight into the next move with no pause.
- **then glow** - a highlight on the named part, fired after the camera has slowed.

**Shot sizes in this script** (a 1 mm ball needs its own ladder; the number is how much of the scene fits across the frame)

- **MACRO** 3 mm or less: the ball, its rim or the gap fills the frame.
- **CU** 3-8 mm: the brass tip fills the frame.
- **MCU** 8-20 mm: tip and lower barrel, fingertips at the top edge.
- **MS** 20-70 mm: the tip with the fingers that hold the pen.
- **WS** 70 mm or more: the whole pen and what is around it.

**Codes used** (16 of the 29)

- **/DrivePush** - fast dolly-in that lands on a detail as its name is spoken.
- **/MacroLand** - lens almost touching a small part; shallow focus; the part fills the frame.
- **/PullReveal** - dolly-out that shows what is around the object.
- **/TiltUpReveal** - tilt up from the object to who is holding it (here: the fingers).
- **/DutchTransit** - the horizon rolls during a move and levels as the camera settles.
- **/ArcOrbit** - quarter orbit around the object while also moving closer or back.
- **/SwayArc** - slow side-to-side look around an object.
- **/PropDropIn** - a new prop arrives in the live shot while the camera keeps moving.
- **/HighThreeQuarter** - looking down at about 45 degrees onto the work; the "explain" angle.
- **/GroundSkim** - lens at paper level, gliding along the surface; background soft.
- **/XrayIris** - push into a surface; a round cutaway opens and shows the inside.
- **/CreepPull** - slow dolly-out with a little sideways drift.
- **/CreepPush** - slow dolly-in that runs under a whole line.
- **/ObjectRide** - camera locked to the object while a hand moves it.
- **/TopDown** - straight down from overhead.
- **/ObjectFillMorph** - push until the object fills the frame, the world behind it swaps, pull out in the new place or time. The only transition in this short.


Two takes: **T1** = phases 1-20 (desk, one unbroken flight). **T2** = phases 21-25 (the same pen a
year later). The x-ray cutaway opens in phase 9 and stays open until it closes in phase 16.

| # | Take | Time (s) | Words | Hero | Shot code | Angle, height | Size | Lens | Speed | Landing | Transition in |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | T1 | 0.0-1.4 | This tiny ball | ball | /DrivePush + /MacroLand | low, floor | MCU to MACRO | 16 mm | S3 (245 %/s) | tail on 'ball', then glow |  |
| 2 | T1 | 1.4-2.5 | is why your pen | pen | /PullReveal + /TiltUpReveal + /DutchTransit | low, floor | MACRO to MCU | 20 mm | S3 (250 %/s) | through |  |
| 3 | T1 | 2.5-3.6 | never floods. | pen over clean paper | /ArcOrbit | eye, eye | MCU to MS | 24 mm | S2 (75 %/s) | creep |  |
| 4 | T1 | 3.6-5.3 | It is a tungsten carbide sphere, | sphere (the ball) | /DrivePush + /MacroLand | eye, eye | MS to MACRO | 16 mm | S3 (240 %/s) | creep on 'sphere', then glow |  |
| 5 | T1 | 5.3-7.1 | smaller than a grain of rice, | rice grain beside the ball | /PullReveal + /PropDropIn | eye, floor | MACRO to CU | 18 mm | S2 (100 %/s) | creep on 'rice' |  |
| 6 | T1 | 7.1-8.7 | held in a brass socket. | brass socket | /ArcOrbit + /MacroLand + /DutchTransit | low, floor | CU to MACRO | 16 mm | S2 (60 %/s) | creep on 'socket', then glow |  |
| 7 | T1 | 8.7-9.9 | As you write, | hand writing with the pen | /PullReveal + /HighThreeQuarter | high, overhead | MACRO to MS | 24 mm | S3 (260 %/s) | through |  |
| 8 | T1 | 9.9-10.9 | the ball rolls, | ball rolling on the paper | /GroundSkim + /DrivePush | low, floor | MS to CU | 16 mm | S3 (160 %/s) | tail on 'ball' |  |
| 9 | T1 | 10.9-11.6 | and ink from | tip wall opening | /DrivePush + /XrayIris | eye, floor | CU to MACRO | 16 mm | S4 (300 %/s) | through |  |
| 10 | T1 | 11.6-12.7 | the tube above | ink tube | /XrayIris + /CreepPull | low, floor | MACRO | 16 mm | S1 (25 %/s) | creep on 'tube', then glow |  |
| 11 | T1 | 12.7-14.0 | sticks to it. | ink reaching the ball | /ObjectRide | eye, floor | MACRO | 16 mm | S2 | creep |  |
| 12 | T1 | 14.0-15.0 | The gap | gap around the ball | /DrivePush + /MacroLand | eye, floor | MACRO | 16 mm | S3 (230 %/s) | tail on 'gap', then glow |  |
| 13 | T1 | 15.0-17.1 | around the ball is thinner than a hair, | gap beside a hair | /SwayArc + /PropDropIn + /MacroLand | low, floor | MACRO | 16 mm | S1 | creep on 'hair', then glow |  |
| 14 | T1 | 17.1-18.1 | so only a | ball in its socket | /PullReveal | eye, floor | MACRO to CU | 18 mm | S3 (225 %/s) | through |  |
| 15 | T1 | 18.1-19.3 | thin film of ink | ink film on the ball | /SwayArc | eye, floor | CU | 18 mm | S1 | creep on 'film', then glow |  |
| 16 | T1 | 19.3-20.2 | gets through. | pen and hand | /PullReveal + /HighThreeQuarter | high, overhead | CU to MS | 24 mm | S4 (300 %/s) | creep |  |
| 17 | T1 | 20.2-21.3 | Lift the pen, | pen tip | /ObjectRide | low, eye | MS | 24 mm | S2 | through |  |
| 18 | T1 | 21.3-23.1 | and the ball seals the tip | ball sealing the tip | /DrivePush + /MacroLand | low, eye | MS to MACRO | 16 mm | S3 (240 %/s) | tail on 'tip', then glow |  |
| 19 | T1 | 23.1-24.4 | like a cork. | sealed tip | /SwayArc + /MacroLand | eye, eye | MACRO | 16 mm | S1 | creep on 'cork' |  |
| 20 | T1 | 24.4-25.1 | That is | pen tip filling the frame | /DrivePush | eye, eye | MACRO | 16 mm | S3 (180 %/s) | through |  |
| 21 | T2 | 25.1-25.9 | why a pen | pen tip in the drawer | /PullReveal + /DutchTransit | eye, floor | MACRO to MCU | 20 mm | S4 (530 %/s) | through | /ObjectFillMorph |
| 22 | T2 | 25.9-26.9 | can sit | pen lying in the drawer | /PullReveal + /TopDown | top, overhead | MCU to MS | 24 mm | S3 (250 %/s) | creep |  |
| 23 | T2 | 26.9-27.6 | for a year | pen lying in the drawer | /CreepPull + /TopDown | top, overhead | MS to WS | 24 mm | S1 (24 %/s) | through on 'year' |  |
| 24 | T2 | 27.6-28.5 | and still write | pen tip carried to the paper | /ObjectRide + /DrivePush | eye, eye | WS to MS | 24 mm | S3 (220 %/s) | creep on 'write' |  |
| 25 | T2 | 28.5-30.0 | on the first stroke. | first ink stroke | /GroundSkim + /CreepPush | low, floor | MS to MCU | 24 mm | S1 (15 %/s) | creep on 'stroke' |  |

Notes

- Phase 1: Hook. Frame 1 is already inside the push. Pen hovers as scripted; lens at paper level looking up at the tip.
- Phase 2: TiltUpReveal is used on a hand, not a face: the look-at slides up the barrel to the fingers.
- Phase 3: Arc shows the clean, unblotted paper under the tip. Action unchanged: the pen is still held above the paper.
- Phase 4: Second arrival on the ball, from the side at tip level with a rolled horizon so it does not repeat the hook frame.
- Phase 5: ADDED PROP: a rice grain drops onto the paper beside the tip at 6.15 s for scale. Owner may decline; the pull stays.
- Phase 6: Quarter orbit across the front of the tip, dipping under it to look up into the rim that grips the ball.
- Phase 7: Camera rises to the explain angle while the hand lowers the pen and starts the line.
- Phase 8: Dive to paper level and travel with the tip; the line streams out behind it. Shallow focus.
- Phase 9: X-ray entry: the round cutaway opens on the near brass wall 11.2-11.6 s and stays open until P16. Replaces the cut to a cross-section graphic.
- Phase 10: The S1 rest inside the cutaway: lens tilts up the ink column.
- Phase 11: Rides the ink down the channel onto the rolling ball. 'it' is a pronoun, so no landing word; the ride settles on the ball.
- Phase 12: Tightest frame of the short. Size label stays MACRO but the frame width drops from 2.6 mm to 0.6 mm.
- Phase 13: ADDED PROP: a hair slides in at 16.3 s as a floating scale prop pinned to the tip (the pen is moving, so it cannot lie on the paper). Owner may decline; the sway stays.
- Phase 14: Leaves the gap to show the whole ball and socket before the film is named.
- Phase 15: Slow look-around as the film rolls out of the socket onto the paper.
- Phase 16: X-ray exit: the cutaway closes 19.3-19.7 s inside the snap back to the hand.
- Phase 17: Tip stays centred and the same size while the hand lifts it 40 mm; the paper falls away and the lens ends looking up at the tip.
- Phase 18: Two-surge push: lands on 'ball' at CU (frame width 5 mm) by 22.2 s, eases to about 20 %/s, surges again onto the seal line for 'tip'.
- Phase 19: The rest after the S3 landing; no new glow, the P18 glow fades here.
- Phase 20: First half of the morph: push until the tip is wider than the frame.
- Phase 21: Second half of the morph. Same pen, a year later, lying in the open desk drawer. The drawer interior is what surrounds the pen.
- Phase 22: Rises to look straight down into the open drawer. The drawer is pulled out, so the camera is in clear air above it.
- Phase 23: The one rest in the last sentence: a slow drift so 'a year' reads as time passing. Whole pen in frame, lying diagonally.
- Phase 24: Hand reaches in and carries the pen up to the paper on the same desk; the camera rides the tip, so no transition is needed.
- Phase 25: Ending: slowest move of the short, level horizon. No face in this script, so /ReactionCreep is not used; the 'reaction' is the clean line.

## Output B: the rewritten camera part, in the script's own format

The script keeps the camera as a clause inside each numbered shot. The six rows stay; the picture
of each row is kept; "Cut to" and "Static" are gone because `full` strength has no cuts and no
still frames.

```
## Shot list (camera: Camera Z filter, full strength)

1. 0.0-3.6 s   Hand holds a pen above paper.
   CAMERA: /DrivePush + /MacroLand · S3 · lands on "ball" — already moving on frame 1, lens at paper level looking up at the tip; fast push until the ball and its socket fill the frame; soft tail; glow on the ball
   → /PullReveal + /TiltUpReveal + /DutchTransit · S3 · flows through — pulls back and tilts up the barrel to the fingers on "your pen"; the horizon rolls, then starts to level
   → /ArcOrbit · S2 · creep — 75 degree arc around the tip, rising to tip level and widening to the pen in the hand over clean, unblotted paper

2. 3.6-8.7 s   The pen tip.
   CAMERA: /DrivePush + /MacroLand · S3 · lands on "sphere" — fast push from the hand view to the ball, side-on with a tilted horizon; slows into a creep; glow on the ball
   → /PullReveal + /PropDropIn · S2 · lands on "rice" — eases back and down to paper level; a grain of rice drops in beside the tip for scale
   → /ArcOrbit + /MacroLand + /DutchTransit · S2 · lands on "socket" — 90 degree arc across the front of the tip, dipping under it to look up at the brass rim holding the ball; glow on the rim

3. 8.7-14.0 s  Cross-section of the tip, ink flowing.
   CAMERA: /PullReveal + /HighThreeQuarter · S3 · flows through — pulls back and rises to look down at 45 degrees as the hand lowers the pen and starts writing
   → /GroundSkim + /DrivePush · S3 · lands on "ball" — dives to paper level and travels with the tip as the ball rolls; soft tail
   → /DrivePush + /XrayIris · S4 · flows through — snaps into the brass wall and a round cutaway opens (this replaces the cut to a graphic)
   → /XrayIris + /CreepPull · S1 · lands on "tube" — slow drift back, tilting up the ink column; glow on the ink
   → /ObjectRide · S2 · creep — rides the ink down the channel until it coats the rolling ball

4. 14.0-20.2 s The gap.
   CAMERA: /DrivePush + /MacroLand · S3 · lands on "gap" — fast push to the edge where the ball leaves the socket; soft tail; glow in the gap
   → /SwayArc + /PropDropIn + /MacroLand · S1 · lands on "hair" — slow look-around the rim; a hair slides in beside the gap for scale; glow
   → /PullReveal · S3 · flows through — pulls back to the whole ball in its socket
   → /SwayArc · S1 · lands on "film" — slow 25 degree arc as the thin film rolls out onto the paper; glow on the film
   → /PullReveal + /HighThreeQuarter · S4 · creep — snaps back and up to the hand; the cutaway closes inside the move

5. 20.2-24.4 s Pen lifting off paper.
   CAMERA: /ObjectRide · S2 · flows through — stays locked to the tip as the hand lifts it; the paper falls away; ends looking up at the tip
   → /DrivePush + /MacroLand · S3 · lands on "ball", then "tip" — one push in two surges: to the ball, a short ease, then on to the seal line; soft tail; glow on the seal
   → /SwayArc + /MacroLand · S1 · lands on "cork" — slow sway around the sealed tip

6. 24.4-30.0 s Pen lying in a drawer, then writing a line.
   CAMERA: /DrivePush · S3 · flows through — pushes until the tip fills the whole frame
   → TRANSITION /ObjectFillMorph at 25.1 s — behind the tip, the desk becomes the inside of the drawer
   → /PullReveal + /DutchTransit · S4 · flows through — snaps back from the same tip, now lying in the open drawer; the horizon levels
   → /PullReveal + /TopDown · S3 · creep — rises to look straight down into the drawer
   → /CreepPull + /TopDown · S1 · lands on "year" — slow drift back and sideways; the whole pen lies still
   → /ObjectRide + /DrivePush · S3 · lands on "write" — the hand takes the pen; the camera rides the tip up to the paper
   → /GroundSkim + /CreepPush · S1 · lands on "stroke" — paper-level creep toward the tip as it draws the first clean line; still creeping on the last frame
```

## Output C: engine numbers (code engine)

The conventions block comes first. These are the definitions this run used.

- **Units:** 1 scene unit = 1 mm. Assumed sizes: ball 1 mm across, rice grain about 6 mm, hair about 0.07 mm, pen about 140 mm. If your model is built at another scale, multiply every distance and frame width by the same factor. Sizes never change between phases.
- **Camera:** `PerspectiveCamera`, aspect 9/16, `fov` is vertical degrees. From the lens look: fov = 2 x atan(18 / mm), so 16 mm = 97, 18 mm = 90, 20 mm = 84, 24 mm = 74.
- **Frame width** = how many mm fit across the picture at the pivot. It is the real measure of size on screen. Key the frame width and the fov, interpolate the **log** of the frame width with the phase's easing, and work the distance out every frame: `dist = W / (2 * tan(fov / 2) * aspect)`. This keeps the growth S-curved even where the lens changes during the move. The "dolly Nx" figure is the true distance ratio; where the fov also changes it differs from the frame-width ratio.
- **orbit** = angle around the vertical axis through the pivot. 0 = straight in front of the tip, with the pen leaning away from the camera. Plus = the camera moves to its own right. Values are absolute, start -> end.
- **elev** = camera elevation seen from the pivot. Plus = above it looking down, minus = below it looking up. The camera always looks at the pivot, plus any look-at offset written at the end of the line.
- **roll** = around the lens axis, degrees.
- **end speed** = the zoom rate left on the last frame. Never key zero velocity. Simple way: hold back (end speed x 0.25 / 100) of the log travel and spend it at a constant rate over the last 0.25 s. "through" means the next phase starts from this phase's end velocity; where a push turns into a pull it passes through zero with no flat section.
- **Tail easing:** about 2 frames of ease-in, then ease-out cubic (about 60% of the travel in the first 30% of the time).
- **Floor clamp:** keep the lens at least 0.3 mm above the paper or the drawer floor.
- **Renderer:** distances run from 0.47 mm to 84 mm, so use near = 0.02, far = 2000 and `logarithmicDepthBuffer: true`.
- **Motion blur:** only on P09, P16 and P21. **Depth of field:** on for MACRO and paper-level phases, off elsewhere.
- **Pen action the camera relies on** (kept as scripted): ball hovers about 2.5 mm above the paper for P01-P06; lowers and writes from P07; lifts about 40 mm in P17; lies in the open drawer in P21-P23; is carried to the paper in P24; touches down at 28.6 s.

Per-phase lines (first six and last two of 25 shown):

```
P01 0.0-1.4 s (f 0-42) | /DrivePush+/MacroLand | pivot: ball | dolly in 9.2x (dist 17.38 -> 1.90 mm, frame width 22 -> 2.4 mm), tail: 2-frame ease-in, then ease-out cubic | height: floor | elev -7 -> -5 | orbit +0 -> +8 | fov 97 -> 97 | roll -14 -> -4 | end speed +20 %/s | glow at 0.9 s
P02 1.4-2.5 s (f 42-75) | /PullReveal+/TiltUpReveal+/DutchTransit | pivot: ball | dolly out 7.3x (dist 1.90 -> 13.83 mm, frame width 2.4 -> 14 mm), ease in-out sine, peak at 45% | height: floor | elev -5 -> -9 | orbit +8 -> +20 | fov 97 -> 84 | roll -4 -> +10 | end speed through | look-at slides 6 mm up the barrel (lens pitches up about 25 deg)
P03 2.5-3.6 s (f 75-108) | /ArcOrbit | pivot: ball | dolly out 2.1x (dist 13.83 -> 28.44 mm, frame width 14 -> 24 mm), ease in-out sine | height: eye | elev -9 -> +5 | orbit +20 -> +95 | fov 84 -> 74 | roll +10 -> +0 | end speed -15 %/s (keeps pulling) | look-at returns to the ball
P04 3.6-5.3 s (f 108-159) | /DrivePush+/MacroLand | pivot: ball | dolly in 20.0x (dist 28.44 -> 1.42 mm, frame width 24 -> 1.8 mm), ease in-out sine, peak at 55% (4.5 s) | height: eye | elev +5 -> +0 | orbit +95 -> +60 | fov 74 -> 97 | roll +0 -> +15 | end speed +20 %/s | glow at 5.0 s
P05 5.3-7.1 s (f 159-213) | /PullReveal+/PropDropIn | pivot: ball | dolly out 3.5x (dist 1.42 -> 4.98 mm, frame width 1.8 -> 5.6 mm), ease in-out sine | height: floor | elev +0 -> -8 | orbit +60 -> +50 | fov 97 -> 90 | roll +15 -> +8 | end speed -12 %/s | rice grain (about 6 mm) drops in at 6.15 s, settled by 6.7 s; look-at drops 1 mm so ball and grain share the 25-65% band
P06 7.1-8.7 s (f 213-261) | /ArcOrbit+/MacroLand+/DutchTransit | pivot: socket rim | dolly in 2.1x (dist 4.98 -> 2.37 mm, frame width 5.6 -> 3 mm), ease in-out sine | height: floor | elev -8 -> -20 | orbit +50 -> -40 | fov 90 -> 97 | roll +8 -> -12 | end speed +15 %/s | glow at 8.3 s | orbit 90 deg, spiralling in
...
P24 27.6-28.5 s (f 828-855) | /ObjectRide+/DrivePush | pivot: ball (target parented to the tip) | dolly in 3.6x (dist 84.15 -> 23.70 mm, frame width 71 -> 20 mm), ease in-out sine, peak at 55% | height: eye | elev +88 -> +5 | orbit +16 -> +30 | fov 74 -> 74 | roll +0 -> +0 | end speed +15 %/s | pen travels drawer -> desktop paper
P25 28.5-30.0 s (f 855-900) | /GroundSkim+/CreepPush | pivot: ball | dolly in 1.2x (dist 23.70 -> 18.96 mm, frame width 20 -> 16 mm), constant rate in log width | height: floor | elev +5 -> +2 | orbit +30 -> +38 | fov 74 -> 74 | roll +0 -> +0 | end speed +15 %/s (never stops) | tip touches down at 28.6 s, stroke drawn 28.8-29.6 s; look-at 3 mm above the ball; depth of field on
```

## Output D: check report

- **Checker:** `0 errors, 0 warnings - PASS` at full strength. 30.0 s, 25 phases, average 1.20 s,
  2 takes, pushes 10 : pulls 10, S1 26% / S2 23% / S3 43% / S4 8%. No warnings kept.
- **Timing source:** estimated from the stated pace; rows re-timed. Re-time on the real voiceover
  before coding the keys.
- **House-rule conflicts:** none (no workflow). What full strength replaced: 5 hard cuts became
  one unbroken take plus one /ObjectFillMorph; every static shot became a moving one.
- **Added elements, optional (owner's choice):** a rice grain (phase 5) and a hair (phase 13) as
  scale props; 8 glows; the cross-section graphic became a live cutaway. Remove any of them and
  the plan still passes.
- **Bridging action:** the pen hovers 2.5 mm above the paper until phase 7; a hand carries it from
  the drawer to the paper in phase 24.
- **Judgement notes:** S3 is 43%, high for an explainer, because the frame that shows the hand is
  ten times wider than the frame that shows the ball. From 9.9 s to 19.3 s the camera stays at
  paper level inside the tip; kept because two sentences are about the inside.
- **One-world read-through:** passed. No face in this script, so the ending is a creep on the
  first ink stroke instead of a reaction.

## What to notice

- The hook starts inside a push on the ball, not on a wide shot of a hand.
- Each sentence has the same inner shape: arrive (S3), rest while it is explained (S1), leave.
- After the read-through, one S1 phase was added on "for a year" because four fast phases in a
  row left the line no rest. The checker had passed the plan before that change; judgement
  found it.
- Jumps of 9x and more (hand to ball) were written as strong S3 or two-surge pushes, with the
  peak worked out from the frame widths so the sheet and the engine numbers agree.
- Everything the filter added to the picture is listed as optional. The owner decides.

---

# Second example, in brief: `blend` on a workflow script (AI video)

The same filter on a Mostly Miracle story sheet (a fictional test script), where the house rules
are "move, then hold", hard cuts on key words, a real 24-28 mm camera and no graphics inside
clips. The track is in `assets/example-blend-track.json`. Only the parts that differ from the
first example are shown.

**Settings.** The owner could not be asked, so `blend` was used and said at the top. Timing came
from the written row times. The house block was
`{"holds": true, "hold_max": 1.0, "hold_share_max": 0.25, "cuts": true}`; the bible gives no
hold lengths, so those two numbers are stated as assumptions.

**Structure.** All 11 written shots stay 11 takes and all 10 cuts stay hard cuts (`house_cut`).
Each shot gets one or two Z moves that slow softly into a house hold (`house_hold`, 0.5-0.85 s).

**Output A, first rows.** Note the Take column, the house hold and the house cut:

| # | Take | Time (s) | Words | Hero | Shot code | Angle, height | Size | Lens | Speed | Landing | Transition in |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | T1 | 0.0-1.3 | She was sixty metres up | the climber on the cliff face | /DrivePush + /HighThreeQuarter | high, overhead | WS to MS | 24 mm | S3 (160 %/s) | creep on 'metres' |  |
| 2 | T1 | 1.3-2.08 | when the anchor | the climber on the cliff face | /SwayArc + /HighThreeQuarter | high, overhead | MS | 24 mm | S1 (side 12 %/s) | hold |  |
| 3 | T1 | 2.08-2.6 | bolt snapped. | the climber on the cliff face | /HighThreeQuarter | high, overhead | MS | 24 mm | HOLD, house hold | hold |  |
| 4 | T2 | 2.6-3.9 | She fell eleven metres | the climber, falling | /DiveFollow + /DutchTransit | eye, eye | MS | 24 mm | S4 | through | hard cut (house) |
| 5 | T2 | 3.9-4.55 | in under | the climber's face | /DrivePush + /FaceWide | low, eye | MS to CU | 24 mm | S3 (220 %/s) | hold on 'under' |  |
| 6 | T2 | 4.55-5.2 | two seconds. | the climber's face | /FaceWide | low, eye | CU | 24 mm | HOLD, house hold | hold |  |
| 7 | T3 | 5.2-6.69 | One thing stood between her and the ground: | orange rope at the metal clip | /SwayArc | low, floor | MS | 24 mm | S1 (side 10 %/s) | through | hard cut (house) |

**Output B, three rows.** Only the "Shot type + camera" column changed; every other cell is copied:

| Time | Narration words | What happens on screen | Shot type + camera | Overlay |
| --- | --- | --- | --- | --- |
| 0.0-2.6 | She was sixty metres up when the anchor bolt snapped. | A woman climber on a grey cliff face; a steel bolt pops out of the rock beside her. | /DrivePush + /HighThreeQuarter · S3 · lands on "metres" — wide drone shot, already flying in fast on frame 1 from out in the air and slightly above her, looking down past her to the ground; eases as she fills half the frame → /SwayArc · S1 — slow arc of about 20 degrees that brings the anchor bolt in beside her, then stops and holds on her (0.5 s) as the bolt pops. | Map drop-in |
| 5.2-8.0 | One thing stood between her and the ground: a rope as thick as her thumb. | The orange rope runs tight through a metal clip. | /SwayArc · S1 — from just below the clip, looking up the tight rope, a slow look-around → /DrivePush + /MacroLand · S3 · lands on "rope" — fast push to macro on the rope in the clip, arriving fast and slowing softly, then holds (0.55 s). | |
| 21.0-24.4 | She jammed her fist into the crack and stood on a ledge the width of a coin. | Her fist locks in the crack; her boot finds a tiny ledge. | /PullReveal + /HighThreeQuarter · S2 — close on fist from above: starts tight on the knuckles going into the crack, eases back until the locked fist fills the frame with her face soft below it, short hold (0.6 s) → cut to boot on "stood" (22.6) → /GroundSkim + /DrivePush + /MacroLand · S3 · lands on "ledge" — lens at ledge level, fast push along the rock to the boot edge, slowing softly, then holds (0.8 s). | |

**Output D, what a blend report adds.**

- Checker: `0 errors, 0 warnings - PASS`.
- House-rule conflicts as a table: house rule, Z rule, what was done. Here 8 rows, and the house
  rule won each one (holds kept, cuts kept, one 24 mm lens, no glows, S4 only for the fall).
- Suggested merges, not applied: rows 3 and 4 (rope to rope) as one flight; the fist-to-boot cut
  inside row 8 as one crane down.
- Assumptions: the hold caps; where the untimed cut inside row 8 falls (on the key word).
- Noticed outside the camera, left as written: an overlay placed where the bible forbids it, a
  word count over the bible's limit, a fact to check.

**What to notice.** The filter changed how each shot moves and lands, not how the short is cut.
That is what `blend` means. The Z look arrives through soft landings on nouns, two scales per
shot and speed tiers, while the short stays a Mostly Miracle short.
