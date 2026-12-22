# Speed, easing, landing, lens

All numbers were measured from the two reference Shorts by tracking every frame. They come from
the 2D picture, not from the original 3D camera file, so treat them as close estimates.

## What "zoom rate" means

Zoom rate is how fast the subject grows or shrinks on screen, in % per second. It is caused by the
camera body moving (a dolly), not by an optical zoom.

- At 100 %/s the subject doubles in size in 0.7 s.
- Doubling time in seconds = 69 / rate. So 20 %/s doubles in 3.5 s; 400 %/s doubles in 0.17 s.
- For sideways moves use the same tiers by feel: S1 slides 5-18% of frame width per second, S3
  40-120%, S4 above 120% (a whip).

## The four tiers

| Tier | Peak zoom rate | Subject doubles in | Length of move | Use for |
| --- | --- | --- | --- | --- |
| S1 Creep | 10-35 %/s | 2-7 s | 1-4 s | Explanation lines, reactions, the ending, every "hold" |
| S2 Glide | 40-100 %/s | 0.7-1.7 s | 0.7-2.4 s | Reveals, pull-backs to context, arcs around an object |
| S3 Drive | 100-280 %/s | 0.25-0.7 s | 0.5-2.2 s | Pushing to a detail on a keyword; the hook |
| S4 Snap | 300-615 %/s | 0.1-0.25 s | 0.2-1.0 s | Transitions, whips, x-ray entry, following a fall |

HOLD (under 10 %/s on every axis) is not a tier. It is allowed for at most 0.4 s, plus one planned
hold of up to 1.2 s per short.

## The mix to aim for

Shares below come from the two reference tracks in `assets/`.

| Measure | Video 2 (26.5 s) | Video 3 (47.6 s) | Target |
| --- | --- | --- | --- |
| S1 share of runtime | 21% | 39% | 20-40% |
| S2 share | 17% | 22% | 15-25% |
| S3 share | 45% | 29% | 30-45% |
| S4 share | 12% | 9% | under 15% |
| Hold share | 5% | 0% | under 5% |
| Average phase | 1.10 s | 1.54 s | 1.2-1.7 s |
| Pushes : pulls | 8 : 9 | 13 : 13 | near 1 : 1 |

A fast, physical story sits near Video 2. A list or explainer sits near Video 3. A script about
one tiny object naturally runs more S3 than either, because every return from macro to the hand
is a large move; that is fine up to about 55%.

## Easing: the S-curve

- Every move speeds up and slows down. The median move takes 0.53 s to reach peak speed and
  0.53 s to come back down.
- The peak sits in the middle: at 55% of the move for pushes, 45% for pulls.
- Short moves (under 0.6 s) are almost all ramp: up, then straight down.
- Nothing is linear and nothing snaps to a stop.

## Landing: how a move ends

This is the part that makes the camera feel expensive. Four landings are used.

| Landing | What happens | Use on |
| --- | --- | --- |
| `through` | The move flows straight into the next one. Speed passes through zero with no pause, like a pendulum. | Mid-sentence moves, pushes that feed a transition |
| `creep` | The move slows to an S1 creep (10-25 %/s) in the same direction and keeps going. | Most landings |
| `tail` | Fast arrival (peak within 0.25 s), then a long soft slow-down of up to 1.25 s, then a creep. | Macro arrivals on a named part |
| `hold` | The camera settles under 10 %/s. | The one planned hold, usually the last shot |

Measured `tail` example (push onto the lever, V2 3.1-4.8 s), zoom rate each quarter second:
113, 95, 44, 42, 34, 28, then 5. The next phase starts from that 5 and builds the other way:
-1, -5, -9, -14, -22, -44, -126.

**Land on the noun.** Time the peak about 0.2-0.4 s before the keyword, so the slow-down happens
as the word is spoken. The viewer's eye and ear arrive together. For a `tail` landing that means
the phase starts about 0.3-0.6 s before the keyword: the peak comes within 0.25 s of the start,
then the tail runs through and past the word.

**Land, then glow.** A highlight (glow, arrow, label) starts after the camera has slowed below
about 40 %/s, lasts about 0.5 s, and sits on the noun. Video 3 has 11 of them in 47.6 s.

## Size jumps and tiers

- One S3 move changes the size by about 2-4x. Run `python3 scripts/ztrack.py peak RATIO DURATION`
  to see the peak rate a planned jump needs.
- A bigger jump (hand to a 1 mm ball is 10x or more) is a two-surge push, an S4 phase, or two
  phases. Do not label it a single ordinary S3.
- Size labels are loose steps, not exact ratios: the measured push onto the pin grew the picture
  2.3x and reads as "MS to MACRO". When exact size matters, key the frame width (below).
- When the lens changes during a move, zoom rate means the change of **frame width at the hero
  object**, not of camera distance. In a code engine key the frame width and the field of view,
  and work the distance out from them.

## Micro-zoom

- After a push lands, keep pushing at 10-35 %/s. After a pull, keep pulling.
- On wide shots add a sideways slide of 9-18% of frame width per second.
- A long push can surge twice: 105 %/s, ease to about 18 %/s, then 116 %/s onto a smaller detail.
- Roll (Dutch tilt) of 35-55 degrees/s belongs to travelling moves; 70-80 degrees/s only inside whips.

## Lens and focus

| Element | Value |
| --- | --- |
| Close-ups and macro | About 14-20 mm full-frame look; in a 9:16 frame roughly 85-100 degrees vertical field of view. Strong perspective: what is near the lens looks big. |
| Mid and wide shots | About 24-28 mm; roughly 65-75 degrees vertical field of view. |
| Never | A telephoto look (over 35 mm), an optical zoom on a still camera, a snap zoom. |
| Camera distance | Close. Macro shots sit a few centimetres from the part. |
| Depth of field | Deep on wide and mid shots. Shallow on macro and floor-level shots. |
| Rack focus | Only during a pull-back from object to face. |
| Motion blur | Only on S4 moves. |
| Horizon | Tilted 10-30 degrees on object shots; level on faces. |

## Framing in 9:16

- Hero object on the centre vertical line.
- Hero object between 25% and 65% of frame height; captions sit at about 77%.
- Hero object fills 30-60% of frame width in a mid phase and 80-100% or more at a macro landing.
- Three camera heights only: floor, eye (the subject's own level), overhead.

## Opening and ending

- Frame 1 is already moving. Video 2 opens inside a push; Video 3 opens inside a whip.
- The final shot is the slowest of the short: an S1 creep on a reaction, or the one planned hold.
