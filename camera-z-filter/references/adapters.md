# Adapters: turning the Z track into usable output

The Z track is neutral. This file says how to write it back (output B) into a script's own format
and (output C) into words or numbers the production engine understands.

Contents: 1. Script formats (output B) · 2. AI video models (output C) · 3. Code engines
(output C) · 4. Realistic-look subset

## 1. Script formats (output B)

### The general method (works for any script)

1. Find where the script keeps camera information. It is usually one of: a "camera" column in a
   table, a `camera:` field in a YAML brief, a "CAMERA:" line inside each shot, or a clause inside
   a shot description.
2. Rewrite only that part. Copy every other cell, field and line exactly as it was, including
   times, overlays and anything that looks wrong (report those; do not fix them).
3. Start each rewritten camera entry with the code, tier and landing word, then the plain
   description, so the owner can match it to the camera sheet:
   `/DrivePush + /MacroLand · S3 · lands on "lever" — fast push from the hands to the lever, soft 1 s tail into a creep`
4. When a row holds several phases, write them in order inside the one cell, joined by " → ".
   Split a row only when the workflow allows more rows.
5. When a shot line was nothing but camera words ("Cut to close-up of the pen tip. Static."),
   keep the noun as the picture ("The pen tip.") and add a `CAMERA:` line under it.
6. Words such as "cut to" and "static" go only where the strength allows the cut or hold to go
   (`full`). In `blend` they stay.
7. If the script counts frames, convert with the track's `fps`.

### Notes on known workflows

These notes were true when the skill was written (December 2026). The workflow's bible is the
authority: read it first; if it disagrees with a note here, follow the bible and mention it.

| Workflow | Where the camera lives | House rules that clash with Z |
| --- | --- | --- |
| Clever Reasons | Story sheet, one line per setup: shot size + lens (vertical field of view) + camera height; camera job; landing word; transition in. Takes are numbered. | Its own measured camera grammar and speed units; dead holds on punchlines (burst acting); lens never below 60 degrees vertical; horizon level except banks and one dutch. |
| Mostly Miracle | Timed story sheet column "Shot type + camera"; brief YAML `shots: [{t0, t1, words, picture, camera, overlay}]`. 24 fps. | "Move, then hold" on every shot; hard cuts on key words; real physical camera only; 24-28 mm lens ("35 mm cinema camera" is the film format, not the lens); mostly low angles; a face in nearly every shot; a few one-take journeys per short; no graphics inside generated clips, so no glows or cutaways there. |
| Sagar vs Earth | Scene Review Sheet, table 2: camera move (type, start to end distance, speed, how it settles); shot size. | Handheld and drone realism; no punch-ins, crash zooms or added shake; whips only at place or time changes; one planned hold of 1.2 s at most. The owner keeps this workflow's skills unchanged: return rewritten lines for the script only. |
| zack-d-films | Shot plan line: `[t0-t1] SIZE / HEIGHT+ANGLE — CAMERA MOVE (type, direction, ~degrees, speed, end framing) — subject + action — ...` | Hard cuts between shots inside a 10 s block; contrast of size and direction on every cut; at least one third of shots orbit. |
| Code-drawn 2D-in-3D (Otto Clips, HF 2D-in-3D, pipeline v2) | Camera keys per take in the episode script. | Otto Clips: level horizon, deep focus, no face close-ups. Skip /DutchTransit, /FaceWide and shallow focus there. |
| Any other | Use the general method. | Read its bible, or ask. |

## 2. AI video models (output C, prompt wording)

AI video models do not take numbers for speed. They follow plain, physical descriptions. Write
what a camera operator would be told.

### Tier wording

| Tier | Say |
| --- | --- |
| S1 | "a very slow, barely noticeable creep" / "drifts slowly" |
| S2 | "a smooth, steady glide" |
| S3 | "a whip-fast push, arriving fast and slowing over a full second" / "sweeps quickly" |
| S4 | "a whip-fast snap with motion blur" |

### Landing wording

| Landing | Say |
| --- | --- |
| `through` | "and without pausing the camera continues into..." |
| `creep` | "slowing into a gentle forward creep that never fully stops" |
| `tail` | "arriving fast, then slowing down gradually over a full second as {hero} fills the frame" |
| `hold` | "the camera settles and holds on {hero}" |

### Clip template, `full` strength

```
{N}-second vertical 9:16 shot. ONE continuous take with no cuts. Wide-angle lens ({mm} mm look)
held close to the subject. CAMERA: it makes only the few moves written below, one at a time.
Every move is a straight line directly toward or directly away from {hero}: it starts fast, then
slows over a full second into a soft landing with {hero} large in the centre. After each landing
the camera RESTS on {hero} for about a second, only creeping forward very slowly, before the next
move begins. No orbiting, no arcing around the subject, no swirling; the horizon stays level
unless a tilt is written. {hero} stays on the vertical centre line, above the lower third.

[0.0-1.0s] MOVE 1, {a straight push / pull / rise}. The first frame is already in motion and
           already shows {hero}: {start framing}. {move at its tier}, {landing wording}.
[1.0-2.4s] REST 1, on {land word}. {what the object or the person does}. The camera only creeps.
[2.4-3.2s] MOVE 2, {the next straight move}.
[3.2-5.0s] REST 2, on {next object}. ...
The shot ends still creeping: {last landing}.

Avoid: orbiting camera, arcing camera, swirling camera, restless camera that never settles,
handheld shake, hard cuts, telephoto compression, zoom-lens look.
```

### Clip template, `blend` strength

Take the workflow's own clip template (it usually lives in the workflow's production skill, not
its bible) and replace only its camera sentences. If the template is not at hand, write the
camera lines shot by shot and let production place them. Do not import the
lines "one continuous take", "only creeping" or "no hard cuts" when the house rule is
move-then-hold or hard cuts: they would fight the workflow. Use the tier and landing wording
above inside the workflow's shot lines, for example:

```
SHOT 3 [4.0-6.5s] {house framing words}. The camera glides low along the deck toward the winch
(smooth, steady), then pushes in fast to the frayed cable, arriving fast and slowing over the
last half second; the camera settles and holds on the cable.
```

### Clip planning

- The track may stay as dense as the story needs; output C is where phases are merged for the
  model. Aim for 2-3 described moves per clip and one clause of narration per clip (3-5 s of
  screen time). Merge neighbours that go the same way into one described move, and keep the
  push-pull turns and the landings on keywords. (Before 1.2.0 this said 3-5 moves in an 8-10 s
  clip; measured renders showed that a model spreads that many moves thin, at about a third of
  reference speed.)
- Ask for about 1.6 times the screen time and compress the clip in the edit. Put each landing on
  its word there, not in the prompt. Label the timed lines MOVE and REST in turn, start each clip
  mid-move with the hero object already in the frame, and write a tilt (with a number) only into
  a move that has a reason for one, such as an opening dive or a whip. Never write "never stops
  moving" or put "static camera" or "slow drifting camera" in the avoid list: the model then
  never lets the camera rest (measure-and-match.md, section 8). The reasons and the edit recipe
  are in `measure-and-match.md`.
- Plan clips at take borders first. Inside a long take, break at a phase that lands in a `creep`
  on the hero object: that frame is easy to continue from.
- Where the model accepts a start frame, give the next clip the last frame of the one before,
  and write its first line as holding that exact framing before the move begins.
- /ObjectFillMorph is two clips: A ends with the object filling the frame, B starts with it
  filling the frame in the new place. Match the object's position and size at the join.
- /FlipWipe, /MatchGraphic and the blur of a /WhipPan are finished in the edit. So are exact
  graphics such as a binocular mask, a dotted outline or a ring: generate the shot clean and draw
  them over it.
- Master at the model's own frame rate (usually 24 fps). Converting 24 to 30 fps repeats one
  frame in five and makes a correct move judder.
- Say the lens look and the centre line in every clip. Models drift back to a normal lens when
  they are not reminded.
- Keep a sight line in one straight flight where the story has one: along the rifle to the sight,
  over the sight to the target; into the lens, then the view through it. One axis reads as one
  thought.
- The workflow's own prompt rules (style formula, reality sheet, negative list, credit gates,
  approval before generation) still apply. This adapter supplies the camera lines only.

## 3. Code engines (output C, numbers)

For Blender, Three.js or any engine where the camera is keyed by code.

### State the conventions first

Open output C with a short conventions block, because the numbers mean nothing without it. Use
these unless the workflow's engine already defines its own:

| Term | Convention |
| --- | --- |
| Units | Say what 1 scene unit is, and the assumed real sizes of the hero objects. Sizes never change between phases. |
| `fov` | Vertical field of view in degrees. From the lens look in a 9:16 frame: fov ≈ 2 × atan(18 / mm). So 16 mm ≈ 97, 20 mm ≈ 84, 24 mm ≈ 74, 28 mm ≈ 65. |
| Frame width | How much of the scene fits across the picture at the pivot. This is the real measure of size on screen. |
| `pivot` | The point the camera looks at and orbits: the hero object, or a named part of it. For /ObjectRide the pivot moves with the object. |
| `orbit` | Angle around the vertical axis through the pivot, start → end, absolute. Say where 0 is. Plus = the camera moves to its own right. |
| `elev` | Camera elevation seen from the pivot. Plus = above it looking down, minus = below it looking up. |
| `roll` | Around the lens axis, degrees. |
| End speed | The zoom rate left on the last frame. Never zero unless the phase is a hold. |

For very small subjects also give the near plane, a minimum clearance above surfaces, and depth
precision advice (for example a logarithmic depth buffer in Three.js).

### From zoom rate to distance

With a fixed lens, on-screen size is proportional to 1 / distance, so a move is defined by its
**distance ratio**. When the lens also changes, use the frame-width ratio instead and work the
distance out each frame: `distance = frame_width / (2 × tan(fov / 2) × aspect)`.

- Average rate of an S-curve move ≈ 0.64 × its peak rate.
- ln(ratio) = average rate × duration ÷ 100.
- `python3 scripts/ztrack.py ratio PEAK DURATION` and `... peak RATIO DURATION` do this sum.

| Move | Peak | Duration | Ratio |
| --- | --- | --- | --- |
| S1 creep | 20 %/s (steady) | 2.0 s | 1.5x |
| S2 glide | 70 %/s | 1.2 s | 1.7x |
| S3 drive | 140 %/s | 1.0 s | 2.5x |
| S3 drive, strong | 250 %/s | 0.8 s | 3.6x |
| S4 snap | 450 %/s | 0.4 s | 3.2x |

Check against the reference: the push onto the pin (V2 1.4-2.5 s, peak 139 %/s, 1.07 s) grew the
subject about 2.3x when measured; the formula gives 2.6x. Expect that kind of agreement, not more.

### Interpolation

- Interpolate the **log** of the distance (or of the frame width), not the value itself. A
  straight-line dolly looks like it speeds up at the end; the log gives the even, S-curved growth
  the references show.
- Symmetric moves: ease in-out sine (or smoothstep) on the log value.
- `tail` landings: about two frames of ease-in, then ease-out cubic. This puts about 60% of the
  travel in the first 30% of the time, as measured.
- Never key zero velocity at the end of a move. Leave an end speed equal to the creep (10-25 %/s
  in the same direction). If the engine has a velocity-at-key value, use a small non-zero one; if
  it has spline tangents, do not flatten them.
- `through`: the next phase starts from this phase's end velocity. A turn from push to pull
  passes through zero without a flat section.

### Lens, orbit, roll

| Parameter | Value |
| --- | --- |
| Vertical field of view, close-ups and macro (9:16) | 85-100 degrees |
| Vertical field of view, mid and wide | 65-75 degrees |
| Lens change | Only together with camera motion, eased over the same span |
| /ArcOrbit | 45-120 degrees, combined with a radius or height change |
| /SwayArc | plus and minus 20-40 degrees |
| Roll in transit | up to 30-55 degrees/s, returning toward level at the landing |
| Whip | 90-180 degrees of yaw or pitch in 8-12 frames, motion blur on |
| Floor height | lens just above the surface (5-10 cm at human scale) |
| Depth of field | on for MACRO and floor shots; off or deep elsewhere |

### Per-phase line

One line per phase, in this order, so it can be typed straight into camera keys. Put glow times
and prop arrivals at the end.

```
P05 3.1-4.8 s (f 93-144) | /DrivePush+/MacroLand | pivot: lever | dolly in 2.4x (frame width 60 -> 25 mm), tail | height: eye | elev 0 -> 0 | orbit +10 -> +10 | fov 97 -> 97 | roll 0 -> 0 | end speed +15 %/s | glow at 4.0 s
```

Use the engine's own function names where the workflow has them (for example a `track()` of
`orbit` / `travel` / `drift` segments): keep the numbers, change the wrapper. Any code sketch
given with the numbers is a sketch: say it is untested unless it was run.

## 4. Realistic-look subset

For live-action-look workflows the camera must be something a real operator, gimbal, crane or
drone could do.

- Use freely: every travel move, every angle, /RackReveal, /ForegroundWipe, /WhipPan,
  /ThroughPass.
- Use only if the workflow already uses graphics or the owner agrees: /XrayIris, /MatchGraphic,
  /FlipWipe, /PropDropIn, /ObjectFillMorph, highlights.
- Keep S4 for whips and falls. A real camera does not snap 600 %/s onto a padlock; use S3 with a
  `tail` landing for those beats.
- Lens: 20-28 mm unless the workflow says wider, and one lens per take: a real shot has one
  prime lens, so do not change `lens_mm` between phases of a take.
