# Shot code library (29 codes)

Every code was seen in the two measured reference Shorts. "Seen at" gives the second in Video 2
(V2, glass-cup short, 26.5 s) or Video 3 (V3, three-inventions short, 47.6 s).

Contents: 1. Pick by narration cue · 2. Travel moves (14) · 3. Angles and framings (6) ·
4. Focus and ending (3) · 5. Transitions (6) · 6. Combining codes · 7. Using the codes well

## 1. Pick by narration cue

Start here. Find what the phrase is doing, then read the code's entry.

| The phrase... | Use | Speed |
| --- | --- | --- |
| names a small part (pin, lever, lock, clip) | /DrivePush to /MacroLand | S3, soft tail |
| explains or lists while nothing new appears | /CreepPush, /CreepPull or /SwayArc | S1 |
| turns from the object to the person ("so he...", a reaction) | /PullReveal + /TiltUpReveal | S2-S3 |
| shows where we are, or the consequence | /PullReveal | S2-S3 |
| has a hand carry, lift or pass the object | /ObjectRide | S2-S3 |
| has something fall, get thrown or drop | /DiveFollow | S4 |
| has a walk, a run or a chase | /LeadBack or /GroundSkim | S1-S3 |
| goes from a face to what the hands are doing | /CraneUpLookDown | S3 |
| goes from the work back to the face | /CraneDownToFace | S3 |
| shows two sides of one object, or two people | /ArcOrbit | S2-S3 |
| shows an object rocking, swinging, working | /SwayArc | S1-S2 |
| says "inside", "hidden", "underneath", how it works | /XrayIris | S4 in, S1 hold |
| adds a part ("then they added...") | /PropDropIn | S2 |
| moves through a door, window, gap | /ThroughPass | S3 |
| jumps to another place or time with the same object | /ObjectFillMorph | S3-S4 |
| says "another", "next", "the second" (list video) | /FlipWipe or /WhipPan | S4 |
| says "patented", "recorded", "the real photo", proof | /MatchGraphic | cut, then S3 pull |
| is the hook | /LowHero or /FaceWide with a push, or /WhipPan in. No person: /DrivePush to /MacroLand on the hero object | S3 |
| is the last line | /ReactionCreep. No face: an S1 creep on the result (for example /GroundSkim + /CreepPush) | S1 |

## 2. Travel moves

### /DrivePush
- **Does:** fast dolly-in that lands on a detail as its name is spoken.
- **Frame:** any angle; MS or WS down to CU or MACRO. Wide lens, 14-20 mm.
- **Speed:** S3 (100-280 %/s), 0.5-2.2 s. Land `tail` or `creep`. Give it a `land_word`. It may also run at S2
  as a gentler push onto a noun; S1 pushes are /CreepPush.
- **Two-surge variant:** push, ease to about 20 %/s, push again onto a smaller detail (V3 0.5-3.3).
- **Seen at:** V2 1.4-2.5, V2 3.1-4.8, V3 7.1-8.5.
- **Prompt:** "the camera pushes in fast and smoothly toward {hero}, slowing into a gentle creep as {hero} fills the centre of the frame".
- **Engine:** dolly along the lens axis, distance ratio 2-4x, ease in-out, end speed = creep.

### /CreepPush
- **Does:** slow dolly-in that runs under a whole line.
- **Frame:** keeps angle and height; size changes by one step at most.
- **Speed:** S1 (10-35 %/s), 1-4 s. Land `through` or `creep`.
- **Seen at:** V3 37.4-41.0, V2 15.4-16.8.
- **Prompt:** "the camera creeps slowly forward toward {hero}, a barely noticeable steady push".
- **Engine:** constant-rate dolly, distance ratio 1.2-2x over the phase, linear in log distance.

### /PullReveal
- **Does:** dolly-out that reveals the person or place around the object.
- **Frame:** MACRO or CU out to MS or WS. Often adds a tilt-up or an arc.
- **Speed:** S2-S3, 0.8-2.2 s. Land `creep` or `through`.
- **Seen at:** V2 6.2-7.7, V3 15.0-16.2, V3 41.2-43.4.
- **Prompt:** "the camera pulls back smoothly from {hero} to reveal {context}, easing into a slow drift".
- **Engine:** dolly out, distance ratio 2-4x, ease in-out.

### /CreepPull
- **Does:** slow dolly-out, usually with a sideways drift of 9-18% of frame per second.
- **Speed:** S1, 2-4 s.
- **Seen at:** V3 17.2-21.1, V3 22.2-26.2.
- **Prompt:** "the camera drifts slowly backward and slightly sideways, keeping {hero} centred".
- **Engine:** constant-rate dolly out, ratio 1.2-1.8x, plus a slow lateral slide.

### /ArcOrbit
- **Does:** quarter orbit of 45-120 degrees around the hero object while the distance also changes.
  Never a flat circle: it always spirals in or out, or rises or sinks.
- **Speed:** S2-S3, 0.5-1.6 s. Roll may run at 30-55 degrees/s during the arc.
- **Seen at:** V2 0.9-1.4, V2 13.3-14.8, V3 8.5-9.4.
- **Prompt:** "the camera arcs {left/right/over the top} around {hero} about {N} degrees while moving {closer/back}".
- **Engine:** orbit N degrees around the hero pivot + radius change + height change on one easing.

### /SwayArc
- **Does:** slow left-right arc around a static object, like looking around it.
- **Speed:** S1-S2, 1.5-2.5 s per swing.
- **Seen at:** V3 29.8-31.3, V3 32.5-34.9.
- **Prompt:** "the camera sways in a slow arc from one side of {hero} to the other".
- **Engine:** orbit +20 to +40 degrees then back, sine easing, radius drifting.

### /CraneUpLookDown
- **Does:** camera rises and tilts down, from a face to the work surface below it.
- **Frame:** ends /HighThreeQuarter, WS.
- **Speed:** S3, about 1.4 s. Land `creep`.
- **Seen at:** V3 5.2-6.6.
- **Prompt:** "the camera cranes up and tilts down from his face to {surface}, ending high above it".
- **Engine:** height up 1-1.5 m, pitch down 40-50 degrees, distance ratio 2-3x out.

### /CraneDownToFace
- **Does:** camera drops from a high angle to face level and pushes in.
- **Speed:** S3, about 1.4 s. Land `tail` on the face detail.
- **Seen at:** V3 7.1-8.5.
- **Prompt:** "the camera swoops down from above and pushes in to a close-up of {face detail}".
- **Engine:** reverse of /CraneUpLookDown, then a short push.

### /TiltUpReveal
- **Does:** tilt up from the object to the person's reaction, usually while pulling back.
- **Speed:** S1-S2, about 1 s.
- **Seen at:** V2 6.2-7.2, V3 21.1-22.2.
- **Prompt:** "the camera tilts up from {object} to {person}'s face, showing the reaction".
- **Engine:** pitch up 25-45 degrees with a small dolly out.

### /ObjectRide
- **Does:** camera stays locked to the hero object while a hand carries, lifts or passes it.
- **Frame:** object stays the same size and on the centre line; the world moves behind it.
- **Speed:** S2-S3. Use `dir: "none"` unless it also pushes.
- **Seen at:** V2 11.2-13.3, V3 3.3-5.2.
- **Prompt:** "the camera follows {hero} closely as {who} {carries/lifts/passes} it, keeping it centred the whole way".
- **Engine:** parent the camera target to the object; camera position follows with a little lag.

### /DiveFollow
- **Does:** camera falls with a dropped object and lands with it at floor level.
- **Speed:** S4 with motion blur, as long as the fall lasts (up to 1.6 s). `dir: "none"`.
- **Seen at:** V2 18.0-19.3.
- **Prompt:** "the camera dives down following {hero} as it falls, landing at floor level as it hits the ground".
- **Engine:** camera follows the object's path from above, then swings to floor level on impact.

### /GroundSkim
- **Does:** lens at floor level, travelling along the ground toward or away from the object.
- **Frame:** `height: floor`, `angle: low`. Shallow focus: what is behind goes soft.
- **Speed:** S2-S3 as a push or pull; S1 as a drift.
- **Seen at:** V2 19.3-21.1, V2 21.9-23.2.
- **Prompt:** "floor-level shot, the lens almost touching the ground, gliding toward {hero}, background softly out of focus".
- **Engine:** camera height 5-10 cm, pitch up 5-10 degrees, dolly along the floor.

### /LeadBack
- **Does:** camera travels backwards in front of a walking or running subject, staying low.
- **Speed:** matches the subject: S1 for a walk, S3 for a run. `dir: "out"` when the subject shrinks.
- **Seen at:** V3 17.2-21.1, V2 24.0-25.3.
- **Prompt:** "the camera moves backward low in front of {hero} as {he/she/it} walks toward it".
- **Engine:** camera path = subject path offset forward, slightly faster or slower than the subject.

### /ThroughPass
- **Does:** camera passes through a doorway, window or gap without a cut.
- **Speed:** S3. Often paired with /ForegroundWipe.
- **Seen at:** V2 23.2-24.0.
- **Prompt:** "the camera travels backward out through the doorway in one continuous move".
- **Engine:** path through the opening; widen the lens 5-10 degrees inside the gap.

## 3. Angles and framings

These describe the frame, not a move. Pair one with a travel move.

| Code | Frame | Seen at |
| --- | --- | --- |
| /LowHero | Low angle looking up at a person; wide lens; makes them large. Good hook frame. | V2 0.0-0.9, V3 21.1-23.0 |
| /TopDown | Overhead, looking straight down; for a table, a floor, documents. | V2 1.4-2.5, V3 41.5-42.5 |
| /HighThreeQuarter | About 45 degrees down onto a work surface or a room; the "explain" angle. | V3 5.5-7.1, V3 26.5-28.5 |
| /MacroLand | Lens a few centimetres from a small part; shallow focus; part fills the frame. | V2 3.5-6.2, V3 9.9-10.4 |
| /FaceWide | Wide-lens face close-up from slightly below; nose and hands near the lens look big. | V3 1.2-3.3, V3 8.0-8.5 |
| /DutchTransit | Horizon rolls 30-55 degrees/s during a move and settles at the landing. | V2 0.9-2.5, V3 26.5-28.5 |

Prompt words: /LowHero "low angle looking up, wide-angle lens"; /TopDown "top-down overhead view";
/HighThreeQuarter "high three-quarter angle looking down"; /MacroLand "extreme macro close-up,
shallow depth of field"; /FaceWide "wide-angle close-up of the face from slightly below";
/DutchTransit "the horizon tilts during the move and levels as the camera settles".

## 4. Focus and ending

| Code | Does | Seen at |
| --- | --- | --- |
| /RackReveal | Focus shifts from the object to the person during a pull-back. | V2 6.25-6.75 |
| /ForegroundWipe | Something close crosses the lens and hides a change of place (legs, a lamp, a door edge). | V2 23.4-23.6, V3 44.0-44.3 |
| /ReactionCreep | The last shot: S1 creep (27-46 %/s) onto a face reaction, level horizon. | V3 46.0-47.6 |

## 5. Transitions

A transition goes in `transition_in` of the phase it leads into, except /XrayIris and /PropDropIn,
which happen inside a phase and go in `codes`.

### /ObjectFillMorph
- **Does:** push until the hero object fills the frame; the world behind it swaps; pull out into
  the new place. The object is the bridge.
- **Length:** about 1.2 s (push 0.5, swap 0.25, pull 0.45). Push peaks near 270 %/s, pull near 310 %/s.
- **Use when:** same object, new place or time.
- **Seen at:** V2 7.7-9.5.
- **Prompt:** two clips: A ends "pushing in until {hero} fills the entire frame"; B starts "{hero} fills the entire frame, the camera pulls back to reveal {new place}".
- **Engine:** match the object's screen position and size on the last frame of A and the first of B.

### /WhipPan
- **Does:** snap pan or tilt with motion blur; the new view arrives inside the blur.
- **Length:** 0.3-0.5 s. Use `speed: S4`.
- **Use when:** a new angle on the same scene, or a new topic.
- **Seen at:** V2 14.8-15.4, V3 0.0-0.5, V3 26.2-26.5.
- **Prompt:** "a fast whip pan with motion blur to {new view}".
- **Engine:** yaw or pitch 90-180 degrees in 8-12 frames, shutter blur on, same direction on both sides of the join.

### /FlipWipe
- **Does:** the picture flips like a turning card to the next scene.
- **Length:** 5 frames (0.17 s). Made in the edit, not in the camera.
- **Use when:** a new item in a list video. Topic changes only.
- **Seen at:** V3 12.9.

### /MatchGraphic
- **Does:** the 3D object becomes a drawing, photo or document in the same pose; the camera then
  pulls out (S3) to show where that document lies.
- **Use when:** going from the story to proof. Topic changes only.
- **Seen at:** V3 41.2.
- **Engine/edit:** line up the object and the graphic exactly on the cut frame.

### /XrayIris
- **Does:** push into a surface; a round cutaway opens and shows the part inside; it closes on
  the pull-out.
- **Length:** S4 push 0.7 s, S1 hold on the part 0.9 s with a glow, S4 pull 0.9 s.
- **Use when:** showing a hidden mechanism.
- **Seen at:** V3 34.9-37.4.
- **Prompt:** "the camera pushes into {surface} and a circular cutaway opens, revealing {part} inside".

### /PropDropIn
- **Does:** a new prop drops or slides into the live shot while the camera keeps moving.
- **Length:** about 0.2 s for the prop to arrive.
- **Use when:** adding a part without a cut.
- **Seen at:** V3 28.9-29.1.

## 6. Combining codes

- One travel move + one angle is the normal phase: `["DrivePush", "MacroLand"]`.
- A reveal often stacks three: `["PullReveal", "TiltUpReveal", "RackReveal"]`.
- Never stack two travel moves that fight (a push and a pull). An arc with a push or pull is fine:
  that is what /ArcOrbit means.
- Two or three fast phases may chain (the references do it), but each chain ends in a landing or
  a slow phase: the viewer needs a beat to read what the camera just found.

## 7. Using the codes well

- **Codes are families, not exact paths.** A crane down a body from a fist to a boot is in the
  /CraneDownToFace family; a dolly along a rope is a /DrivePush or an /ObjectRide. Use the nearest
  code and write the true path in the phase's `note`. Do not invent new codes: the owner reads
  the sheet against a fixed 29-code key.
- **Scripts with no person.** /LowHero, /FaceWide, /TiltUpReveal, /CraneDownToFace and
  /ReactionCreep are written around a person. With only objects or hands: /TiltUpReveal tilts to
  the hand or the larger object; /CraneDownToFace drops to the working end of the object; the
  hook is a push to /MacroLand; the ending is an S1 creep on the result. The object's "reaction"
  (it works, it breaks, it seals) plays the part of the face.
- **A cutaway that stays open.** /XrayIris is written as in, hold, out (about 2.5 s). When
  several sentences happen inside the object, open it on one phase, close it on a later one, and
  put the phases between them in ordinary codes with a note that the cutaway is open.
- **Landing words.** Pushes land on the noun being named. Pulls, sways and rides do not need a
  landing word; give them one only when the move visibly settles on a word.
- **Holds.** A hold has no code of its own. Give the hold phase the framing code of the frame it
  holds (/MacroLand, /HighThreeQuarter, /LowHero ...), and pick the code that matches the true
  angle: /FaceWide is from slightly below, so a face held from above is /HighThreeQuarter.
- **Added elements.** /PropDropIn, /XrayIris and highlights add things to the picture. They are
  proposals unless the script or workflow already has them: mark them optional for the owner.
