# Z track format

The Z track is the neutral camera plan. It is written once, checked by `scripts/ztrack.py`, and
then translated into the workflow's format and the engine's wording. One neutral plan is what
makes the filter work the same for every workflow.

Contents: 1. File shape · 2. Top-level fields · 3. Phase fields · 4. Shot sizes ·
5. Splitting rules · 6. What the checker checks · 7. What it cannot check

## 1. File shape

```json
{
  "title": "How a zip works",
  "workflow": "none",
  "strength": "full",
  "engine": "code",
  "fps": 30,
  "duration": 30.0,
  "notes": [],
  "phases": [
    {
      "n": 1, "t0": 0.0, "t1": 1.1,
      "words": "Every zip hides",
      "take": "T1",
      "hero": "zip slider",
      "codes": ["LowHero", "CreepPush"],
      "dir": "in",
      "angle": "low", "height": "eye",
      "size_start": "MS", "size_end": "MCU",
      "lens_mm": 16,
      "speed": "S1", "peak": 25,
      "land": "through",
      "land_word": "",
      "highlight": false,
      "transition_in": null,
      "note": ""
    }
  ]
}
```

For `blend` or `light`, add the house block:

```json
"house": {"holds": true, "hold_max": 0.8, "hold_share_max": 0.25, "cuts": true}
```

## 2. Top-level fields

| Field | Meaning |
| --- | --- |
| `title` | Script title. |
| `workflow` | Workflow name, or `none`. |
| `strength` | `full`, `blend` or `light`. |
| `engine` | `ai_video` or `code`. Sets the density target (AI video: average phase 1.0-3.0 s; code: 0.8-2.2 s). |
| `fps` | Frame rate of the final video, for converting seconds to frames. |
| `duration` | Total length in seconds. The last phase must end here. |
| `notes` | List of text notes that belong to no single phase. Printed under the sheet. |
| `house` | The workflow's own allowances. When the bible gives no numbers, use `hold_max` 1.0 and `hold_share_max` 0.25 and say in the check report that they are assumptions. `holds`: the workflow holds the camera on purpose. `hold_max`: longest such hold in seconds. `hold_share_max`: how much of the runtime those holds may fill. `cuts`: the workflow cuts between shots. Ignored in `full`. |

## 3. Phase fields

| Field | Values | Meaning |
| --- | --- | --- |
| `n` | 1, 2, 3 ... | Phase number, in order. |
| `t0`, `t1` | seconds | Start and end. Phases must touch with no gap or overlap. |
| `words` | text | The narration phrase(s) this phase covers. A hold phase may have empty words when it sits under the end of the landing phrase. |
| `take` | `T1`, `T2` ... | The unbroken flight this phase belongs to. In `blend`, one take per written shot. |
| `hero` | text | The hero object on the centre line. Required. |
| `codes` | list | One or more shot codes without the slash. A travel move plus an angle is normal: `["DrivePush", "MacroLand"]`. A hold takes the framing code of the frame it holds. |
| `dir` | `in`, `out`, `side`, `none` | Does the frame close in (`in`), open up (`out`), or keep about the same size while the camera slides, arcs or follows (`side`, `none`). Judge by the hero's size on screen at the end against the start, whatever causes it (the camera moving or the subject coming to the lens). When the hero changes inside a take, judge by the new hero. Drives the breathing check; a `side` or `none` phase between two pushes breaks the run. |
| `angle` | `low`, `eye`, `high`, `top` | Where the lens points at the END of the phase: up at the subject, level, down at about 45 degrees, straight down. |
| `height` | `floor`, `eye`, `overhead` | Where the camera body is at the END of the phase, relative to the subject. `floor`: at the surface the subject stands or lies on, or below the subject when there is no floor (a cliff, the air, water). `eye`: level with the subject. `overhead`: clearly above it. At table-top scale "floor" is the paper or table surface. |
| `size_start`, `size_end` | `XWS`, `WS`, `MS`, `MCU`, `CU`, `MACRO` | Shot size when the phase starts and ends. `size_start` may be left out when it equals the previous end. |
| `lens_mm` | 12-35 | Full-frame equivalent look. 14-20 for close-ups, 24-28 for mid and wide. A realistic-look workflow keeps one lens per take. |
| `speed` | `S1`, `S2`, `S3`, `S4`, `HOLD` | Speed tier (speed-and-easing.md). |
| `peak` | number | Optional peak zoom rate in % per second. Must fit the tier. |
| `side_rate` | number | Optional sideways speed in % of frame width per second, for sways, rides and slides that have no zoom rate. |
| `land` | `through`, `creep`, `tail`, `hold`, `stop` | How the phase ends: flows straight into the next move; slows into an S1 creep; long soft tail then creep (macro arrivals); settles into a hold phase (planned or house); a dead stop (not Z grammar). |
| `land_word` | text | The word the move lands on, exactly as it appears in `words`. Expected on S3 pushes. Normally the noun; when the phrase has none, the word the move settles on (often the last). |
| `highlight` | true/false | A glow, arrow or label fires in this phase. Put it on a slow phase or a tail. |
| `transition_in` | code or null | The transition that carries the picture INTO this phase. Needed when `take` changes (unless `house_cut`). |
| `planned_hold` | true/false | Marks the single Z hold (up to 1.2 s). Use with `speed: "HOLD"`. |
| `house_hold` | true/false | A hold the workflow's own rules ask for. Needs `house.holds`. |
| `house_cut` | true/false | This phase starts with a cut the workflow's own rules ask for. Needs `house.cuts`. |
| `covered` | true/false | An overlay (map, title card, freeze) hides the footage in this phase; hold and length checks skip it. |
| `note` | text | Why a warning was kept, the true path of a move that has no exact code, or anything the next reader needs. Printed under the sheet. |

## 4. Shot sizes

Sizes are relative to the hero object, so the same ladder works for a mountain and for a 1 mm ball.

| Code | Frame |
| --- | --- |
| XWS | The place; the subject is small in it. |
| WS | The whole subject with its surroundings. |
| MS | About half the subject, or the object with the hands that hold it. |
| MCU | The subject's upper part, or the object across about half the frame width. |
| CU | A face, or the object filling most of the frame. |
| MACRO | A small part of the object fills the frame (a pin, a clip, a lock). |

For an unusually small or large subject, write the ladder in real units in the camera sheet key
(for example MACRO = 3 mm or less across the frame).

## 5. Splitting rules that keep the checker honest

- A fast move that eases for a long time is two phases: the S4 or S3 part, then an S2 or S1 phase
  for the ease.
- A size jump of more than about 4x in one move is a two-surge push or an S4 phase, not a single
  S3. Check with `ztrack.py peak RATIO DURATION`.
- A follow or ride that keeps the subject about the same size uses `dir: "none"` or `"side"`.
- A hold shorter than 0.4 s does not need its own phase; fold it into the landing before it.
- A longer hold (the one planned hold, or a house hold) is its own phase with `speed: "HOLD"`
  and `land: "hold"`. The move before it keeps its true landing (`tail` or `creep`): that is how
  it slows; the hold phase is where it stops.
- A cut written inside one row with no time goes on the key word of that row, or on the sentence
  break; say so as an assumption.
- An overlay that hides footage but has no time cannot be a `covered` phase; put it in `notes`.
- A transition is not a phase. It sits in `transition_in` of the phase it leads into. /XrayIris
  and /PropDropIn happen inside a phase, so they go in `codes`. A cutaway that stays open across
  several phases carries /XrayIris on the phase where it opens and the phase where it closes,
  with a note saying how long it stays open.

## 6. What the checker checks

`python3 scripts/ztrack.py check track.json`. Errors must be fixed. Warnings are fixed or kept
with a reason. "Z-only" rules are errors in `full` and warnings in `blend`; `light` checks only
the first four rows.

| Check | Level |
| --- | --- |
| Phases numbered in order, touching, from 0 to `duration` | error |
| Known codes; hero present; valid dir, angle, height, sizes, land, speed | error |
| `peak` fits its tier; lens inside 12-35 mm; `land_word` appears in `words`; S3 push has a `land_word` | warning |
| No `land: "stop"` | Z-only |
| Hold over 0.4 s; planned hold over 1.2 s; more than one planned hold; held over 5% of runtime (house holds excluded) | Z-only |
| House hold longer than `hold_max`; house holds over `hold_share_max` | warning |
| Phase shorter than 0.25 s | error |
| Phase over 4.5 s; S3 over 2.5 s | warning |
| S4 over 1.0 s (1.6 s for /DiveFollow) | Z-only |
| Highlight on a fast move that does not land | warning |
| First phase is a hold | error |
| Last phase is not S1 or a hold | Z-only |
| Three pushes in a row | warning |
| Four pushes in a row | Z-only |
| Four pulls in a row; push:pull outside 0.6-1.7 | warning |
| Over 3.5 s of S3/S4 phases that all flow `through` | warning |
| Same angle, height and size for over 4.5 s | warning |
| Average phase outside the engine's range (`full` only); S4 over 15%; S3 over 55%; S1 under 10% or over 60% | warning |
| New take with no transition (a hard cut), unless `house_cut` | Z-only |
| /FlipWipe or /MatchGraphic inside one take | warning |
| /XrayIris or /PropDropIn used as `transition_in` | error |
| A take of 4 s or more without both a close and an open size | warning |
| `size_start` differs from the previous `size_end` on the same hero | warning |

## 7. What the checker cannot check

It measures rhythm and vocabulary only. It cannot see whether a move shows what the narrator is
saying, whether the world stays consistent, whether the landing word is spoken at the right
moment, whether a tier label matches the picture you imagine, or whether the last shot is truly
the slowest. Those belong to step 7 of SKILL.md and to the owner's review.
