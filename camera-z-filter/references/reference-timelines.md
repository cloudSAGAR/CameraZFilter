# Reference timelines

The two measured Zack D. Films Shorts, written as Z tracks and printed as camera sheets. Use them
to see how the codes chain together in a real short. The same data is in
`assets/reference-v2-track.json` and `assets/reference-v3-track.json`; both pass the checker with
0 errors and 0 warnings.

The "Words" column describes the story beat in our own words. It is not the narration.

## What the timelines teach

- **Video 2 is one story in one flight.** 26.5 s, 24 phases, 2 takes joined by one
  /ObjectFillMorph. The cup, then the grenade, is the hero object in almost every phase. Notice
  how often the camera returns to a macro view and leaves again.
- **Video 3 is a list of three items.** 47.6 s, 31 phases, 4 takes. Each item is one flight;
  the joins are /FlipWipe, /WhipPan and /MatchGraphic. It spends far more time in S1 because it
  explains more.
- **Every sentence has the same inner shape:** arrive on the object (S3), rest in a creep while
  it is explained (S1), leave toward the person or the next object (S2-S3).
- **The hook is never a wide establishing shot.** Both open close, low and already moving.
- **The ending is the slowest shot.** Video 2 ends on the one planned hold; Video 3 on a
  /ReactionCreep.
- **The owner's example (below) is the shortest lesson:** four straight moves in six seconds,
  each one landing softly and resting for about a second. Follow it when in doubt.

## The owner's example: move, land, rest (5.9 s, 30 fps)

Supplied by the owner on 25 Dec 2026 as the camera to follow in every future video: "perfect
camera moves, angle, speed and smooth landing". Measured: 4 moves, median push peak 126 %/s, the
one pull 536 %/s, roll 20 deg/s, 8% hold, 15% S4.

| Time | Words (ours) | What the camera does | Tier | Why |
| --- | --- | --- | --- | --- |
| 0.0-0.45 | he grabs snow | Already moving, the man and his hand in frame, horizon tilted about 30 degrees: one straight dive to the hand, levelling as it comes down. | S3 (129 %/s) | The line is about the hand. |
| 0.45-1.5 | a handful of snow | Lands on the hand; it scoops and lifts the snow until it fills the frame. Slow creep only. | S1 | Time to read the object. |
| 1.5-1.9 | to his mouth | Rises with the handful, pulling back a little, to his face. | S3, lateral | Follows the object, not a new idea. |
| 1.9-2.9 | he eats it | Rests on his face in three-quarter view as the snow goes in. Slow creep. | S1 | Reaction gets time. |
| 3.0-3.7 | his breath | One straight push from the face to a macro of his lips. | S3 (122 %/s) | The line is about breath. |
| 3.7-4.0 | cooled | Rests on the lips; a faint glow on the breath fades (land, then glow). | S1 | |
| 4.0-5.7 | would not be seen | One long straight pull-back, macro to the man lying down, to a high wide view where he is lost in the landscape; slows over the last half second. | S4 easing to S1 (536 %/s) | The move is the meaning: he disappears. |
| 5.7-5.9 | | Whip to the next place. | S4 | Topic change. |

What to copy: the first frame shows the hero object; every move is a straight line to or from
it; each landing is followed by a rest; the only tilt is in the opening dive; there is no orbit;
the one big scale change carries the idea of the sentence.

## Video 2: glass-cup short (26.5 s, 30 fps)

| # | Take | Time (s) | Words | Hero | Shot code | Angle, height | Size | Lens | Speed | Landing | Transition in |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | T1 | 0.0-0.9 | soldier holds the cup to the lens | cup | /LowHero + /CreepPush | low, eye | MS to MCU | 16 mm | S1 (25 %/s) | through |  |
| 2 | T1 | 0.9-1.4 | cup goes down on the table | cup | /ArcOrbit + /DutchTransit | top, overhead | MCU to MS | 16 mm | S3 | through |  |
| 3 | T1 | 1.4-2.5 | finger reaches the pin | pin | /DrivePush + /TopDown | top, overhead | MS to MACRO | 16 mm | S3 (139 %/s) | creep on 'pin' |  |
| 4 | T1 | 2.5-3.1 | pin comes out | pin | /PullReveal | eye, eye | MACRO to CU | 16 mm | S2 (87 %/s) | through |  |
| 5 | T1 | 3.1-4.8 | glass wall holds the lever | lever | /DrivePush + /MacroLand | eye, eye | CU to MACRO | 16 mm | S3 (113 %/s) | tail on 'lever', then glow |  |
| 6 | T1 | 4.8-6.2 | lever stays in place | lever | /MacroLand + /CreepPull | eye, eye | MACRO | 16 mm | S1 (22 %/s) | creep, then glow |  |
| 7 | T1 | 6.2-7.7 | soldier wipes his brow | soldier | /PullReveal + /TiltUpReveal + /RackReveal | low, eye | MACRO to MS | 20 mm | S3 (130 %/s) | through |  |
| 8 | T1 | 7.7-8.9 | cup fills the frame | cup | /DrivePush | eye, eye | MS to MACRO | 16 mm | S3 (270 %/s) | through |  |
| 9 | T2 | 8.9-9.5 | new room appears behind the cup | cup | /PullReveal | eye, eye | MACRO to CU | 20 mm | S4 (310 %/s) | through | /ObjectFillMorph |
| 10 | T2 | 9.5-10.2 | two soldiers with the cup | cup | /PullReveal + /ArcOrbit | eye, eye | CU to MS | 24 mm | S2 (70 %/s) | creep |  |
| 11 | T2 | 10.2-11.2 | cup is handed over | cup | /CreepPush | eye, eye | MS | 24 mm | S1 (10 %/s) | through |  |
| 12 | T2 | 11.2-13.3 | cup is lifted to the top of the door | cup | /ObjectRide + /DrivePush | low, eye | MS to CU | 20 mm | S3 (158 %/s) | creep on 'door' |  |
| 13 | T2 | 13.3-14.8 | cup sits on the door edge | cup | /ArcOrbit + /HighThreeQuarter | high, overhead | CU to MCU | 20 mm | S2 (48 %/s) | creep |  |
| 14 | T2 | 14.8-15.4 | jump to the front of the door | door | /WhipPan | eye, eye | MCU to MS | 24 mm | S4 (510 %/s) | through |  |
| 15 | T2 | 15.4-16.8 | enemies approach through the window | window | /CreepPush | eye, eye | MS to MCU | 24 mm | S1 (35 %/s) | through |  |
| 16 | T2 | 16.8-17.2 | back up to the cup | cup | /ArcOrbit | high, overhead | MCU to CU | 20 mm | S3 (106 %/s) | creep on 'cup' |  |
| 17 | T2 | 17.2-18.0 | door opens and the cup tips | cup | /CreepPush + /HighThreeQuarter | high, overhead | CU | 20 mm | S1 (22 %/s) | through |  |
| 18 | T2 | 18.0-19.3 | cup falls and shatters | cup | /DiveFollow + /TopDown | top, overhead | CU to MS | 16 mm | S4 | through |  |
| 19 | T2 | 19.3-21.1 | lever flies off | lever | /GroundSkim + /DrivePush | low, floor | MS to CU | 16 mm | S2 (99 %/s) | creep on 'lever' |  |
| 20 | T2 | 21.1-21.9 | fuse lights | fuse | /ArcOrbit | low, floor | CU | 16 mm | S4 | through |  |
| 21 | T2 | 21.9-23.2 | smoke rises, legs behind | grenade | /GroundSkim + /PullReveal | low, floor | CU to MS | 16 mm | S3 (121 %/s) | through |  |
| 22 | T2 | 23.2-24.0 | out through the door | runner | /ThroughPass + /ForegroundWipe | low, floor | MS to WS | 20 mm | S3 (196 %/s) | through |  |
| 23 | T2 | 24.0-25.3 | runner in front, blast behind | runner | /LeadBack | low, floor | WS | 20 mm | S3 (156 %/s) | creep |  |
| 24 | T2 | 25.3-26.5 | aftermath | runner | /GroundSkim | low, floor | WS to MS | 20 mm | HOLD | hold |  |

> duration 26.5 s | 24 phases | average 1.10 s | takes 2
> pushes 8 | pulls 9
> runtime by speed: HOLD 5%, S1 21%, S2 17%, S3 45%, S4 12%

## Video 3: three-inventions short (47.6 s, 30 fps)

| # | Take | Time (s) | Words | Hero | Shot code | Angle, height | Size | Lens | Speed | Landing | Transition in |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | T1 | 0.0-0.5 | cook lifts the mask over his head | mask | /WhipPan | eye, eye | WS to MS | 20 mm | S4 | through |  |
| 2 | T1 | 0.5-1.9 | mask goes on | mask | /DrivePush + /FaceWide | low, eye | MS to CU | 16 mm | S3 (105 %/s) | tail on 'mask', then glow |  |
| 3 | T1 | 1.9-3.3 | metal bars over the mouth | bars | /DrivePush + /FaceWide | low, eye | CU to MACRO | 14 mm | S3 (116 %/s) | tail on 'bars', then glow |  |
| 4 | T1 | 3.3-5.2 | snack is blocked by the bars | snack | /PullReveal + /ObjectRide | eye, eye | MACRO to CU | 16 mm | S3 (110 %/s) | creep |  |
| 5 | T1 | 5.2-7.1 | he drops it back in the pan | pan | /CraneUpLookDown + /HighThreeQuarter | high, overhead | CU to WS | 20 mm | S3 (139 %/s) | creep |  |
| 6 | T1 | 7.1-8.5 | cigarette is blocked too | cigarette | /CraneDownToFace + /DrivePush + /FaceWide | low, eye | WS to CU | 16 mm | S3 (203 %/s) | tail on 'cigarette' |  |
| 7 | T1 | 8.5-9.4 | he gives up | cook | /PullReveal + /ArcOrbit | eye, eye | CU to MS | 20 mm | S3 (153 %/s) | through |  |
| 8 | T1 | 9.4-10.4 | padlock on the strap | padlock | /DrivePush + /MacroLand | eye, eye | MS to MACRO | 16 mm | S4 (575 %/s) | tail on 'padlock', then glow |  |
| 9 | T1 | 10.4-11.3 | second man appears behind | second man | /PullReveal | eye, eye | MACRO to MS | 20 mm | S4 (615 %/s) | creep |  |
| 10 | T1 | 11.3-12.9 | second man shows the key | key | /DrivePush + /FaceWide | low, eye | MS to CU | 16 mm | S3 (165 %/s) | creep on 'key', then glow |  |
| 11 | T2 | 12.9-14.2 | inventor with a dog leash | collar | /DrivePush | high, eye | WS to CU | 20 mm | S3 (100 %/s) | tail on 'leash' | /FlipWipe |
| 12 | T2 | 14.2-15.0 | leash clips to the collar | clip | /MacroLand + /DutchTransit | high, eye | MACRO | 16 mm | S1 (15 %/s) | creep on 'clip' |  |
| 13 | T2 | 15.0-15.5 | pull back from the clip | leash | /PullReveal | eye, eye | MACRO to CU | 20 mm | S4 (306 %/s) | through |  |
| 14 | T2 | 15.5-16.2 | umbrella is revealed | umbrella | /PullReveal | eye, eye | CU to MS | 20 mm | S2 (78 %/s) | creep, then glow |  |
| 15 | T2 | 16.2-17.2 | umbrella opens over the dog | dog | /ArcOrbit + /DutchTransit | low, floor | MS to MCU | 16 mm | S2 (47 %/s) | through |  |
| 16 | T2 | 17.2-21.1 | dog walks dry under the dome | dog | /GroundSkim + /LeadBack + /CreepPull | low, floor | MCU to MS | 16 mm | S1 (35 %/s) | creep |  |
| 17 | T2 | 21.1-22.2 | owner is soaked | owner | /TiltUpReveal + /LowHero | low, floor | MS to MCU | 16 mm | S1 (15 %/s) | creep |  |
| 18 | T2 | 22.2-26.2 | owner follows the dog like a servant | owner and dog | /CreepPull | low, floor | MCU to WS | 24 mm | S1 (15 %/s) | through |  |
| 19 | T3 | 26.2-28.5 | man jumps into the tub | tub | /HighThreeQuarter + /DutchTransit | high, overhead | WS | 24 mm | S2 (41 %/s) | through, then glow | /WhipPan |
| 20 | T3 | 28.5-29.8 | cover drops on up to the neck | cover | /DrivePush + /PropDropIn | high, overhead | WS to MCU | 20 mm | S2 (74 %/s) | tail on 'neck', then glow |  |
| 21 | T3 | 29.8-31.3 | waterproof cover | cover | /SwayArc + /PullReveal | high, overhead | MCU to WS | 24 mm | S2 (68 %/s) | creep, then glow |  |
| 22 | T3 | 31.3-32.5 | special frame under the tub | frame leg | /DrivePush | eye, floor | WS to CU | 20 mm | S2 (86 %/s) | tail on 'frame', then glow |  |
| 23 | T3 | 32.5-34.9 | tub rocks back and forth | tub | /SwayArc + /CreepPull | high, overhead | CU to WS | 24 mm | S2 (50 %/s) | creep |  |
| 24 | T3 | 34.9-35.6 | into the frame leg | frame leg | /DrivePush | eye, floor | WS to CU | 16 mm | S4 (376 %/s) | through |  |
| 25 | T3 | 35.6-36.5 | spring inside the leg | spring | /XrayIris + /MacroLand | eye, floor | CU to MACRO | 16 mm | S1 (35 %/s) | creep on 'spring', then glow |  |
| 26 | T3 | 36.5-37.4 | back out to the see-through tub | tub | /PullReveal | high, overhead | MACRO to WS | 24 mm | S4 (461 %/s) | creep |  |
| 27 | T3 | 37.4-41.2 | water rocks over the body | tub | /CreepPush + /HighThreeQuarter | high, overhead | WS to MS | 24 mm | S1 (22 %/s) | through |  |
| 28 | T4 | 41.2-43.4 | three patents on a desk | patents | /PullReveal + /TopDown | top, overhead | CU to WS | 24 mm | S3 (153 %/s) | through | /MatchGraphic |
| 29 | T4 | 43.4-44.6 | man studies them | inventor | /ArcOrbit + /ForegroundWipe | eye, eye | WS to MS | 24 mm | S1 (28 %/s) | through |  |
| 30 | T4 | 44.6-46.0 | he sweeps them away | inventor | /CraneUpLookDown + /HighThreeQuarter | high, overhead | MS to WS | 24 mm | S1 (33 %/s) | through |  |
| 31 | T4 | 46.0-47.6 | facepalm | inventor | /ReactionCreep | eye, eye | WS to MCU | 24 mm | S1 (30 %/s) | creep |  |

> duration 47.6 s | 31 phases | average 1.54 s | takes 4
> pushes 13 | pulls 13
> runtime by speed: S1 39%, S2 22%, S3 29%, S4 9%
