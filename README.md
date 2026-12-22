# Camera Z filter

A skill for Claude that rewrites only the camera part of a video script: shot codes, angles,
speeds, landings and transitions. It works on any script or workflow. This repository is the
master copy.

## What is here

| Folder | Holds |
| --- | --- |
| `camera-z-filter/` | The skill: `SKILL.md`, reference files, example tracks and the checker script. |
| `move-sheets/` | Three looping 9:16 videos that show all 29 shot codes. |
| `move-sheets/source/` | The code that renders the move sheets. |
| `CHANGELOG.md` | What changed in each version. |

## Use it

In a chat where Claude can reach this repository, say:

> Apply Camera Z filter from github.com/cloudSAGAR/CameraZFilter to this script.

If the skill is saved in the app, "apply Camera Z filter" is enough. It loads the newest version
from here.

## Change it

Ask Claude for the change, for example "in Camera Z filter, make the S3 landing softer, and update
the repo". Claude edits the files here, runs the checker, raises the version, adds a change log
entry and pushes.

Check the example tracks by hand:

```bash
for f in camera-z-filter/assets/*.json; do python3 camera-z-filter/scripts/ztrack.py check "$f"; done
```

## Move sheets

| Video | Shows |
| --- | --- |
| `camera-z-sheet-1-travel-moves.mp4` | 14 travel moves and the speed key |
| `camera-z-sheet-2-angles-focus-ending.mp4` | 6 angles, 2 focus shots and the ending shot |
| `camera-z-sheet-3-transitions.mp4` | 6 transitions |

To render them again you need Node, ffmpeg, Google Chrome, the Inter fonts, and Python with
`playwright`, `opencv-python`, `numpy` and `pillow`. The Chrome and font paths are set inside
`render.py` and `compose.py`.

```bash
cd move-sheets/source
npm install
python3 -m http.server 8765 --bind 127.0.0.1 &
python3 render.py render all     # every frame, about 25 minutes on two CPU cores
python3 compose.py 1 2 3         # writes out/*.mp4
```
