# Camera Z filter

A skill for Claude that rewrites only the camera part of a video script: shot codes, angles,
speeds, landings and transitions. It works on any script or workflow. This repository is the
master copy.

## What is here

| Folder | Holds |
| --- | --- |
| `camera-z-filter/` | The skill: `SKILL.md`, reference files, example tracks and the checker script. |
| `move-sheets/` | Three looping 9:16 videos that show all 29 shot codes. |
| `move-sheets/previews/` | Smaller moving previews, shown below. |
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

Compare a finished video's camera with a reference (needs `opencv-python` and `numpy`):

```bash
python3 camera-z-filter/scripts/zmeasure.py reference.mp4 render.mp4
```

Check the example tracks by hand:

```bash
for f in camera-z-filter/assets/*.json; do python3 camera-z-filter/scripts/ztrack.py check "$f"; done
```

## Move sheets

Moving previews of all 29 shot codes. Tap a preview or its link for the full-quality video.

### 1. Travel moves: 14 codes and the speed key

[![1. Travel moves: 14 codes and the speed key](move-sheets/previews/camera-z-sheet-1-travel-moves.gif)](move-sheets/camera-z-sheet-1-travel-moves.mp4)

[Full video (1080 x 1920)](move-sheets/camera-z-sheet-1-travel-moves.mp4)

### 2. Angles, focus and ending: 9 codes

[![2. Angles, focus and ending: 9 codes](move-sheets/previews/camera-z-sheet-2-angles-focus-ending.gif)](move-sheets/camera-z-sheet-2-angles-focus-ending.mp4)

[Full video (1080 x 1920)](move-sheets/camera-z-sheet-2-angles-focus-ending.mp4)

### 3. Transitions: 6 codes

[![3. Transitions: 6 codes](move-sheets/previews/camera-z-sheet-3-transitions.gif)](move-sheets/camera-z-sheet-3-transitions.mp4)

[Full video (1080 x 1920)](move-sheets/camera-z-sheet-3-transitions.mp4)

### Render them again

You need Node, ffmpeg, Google Chrome, the Inter fonts, and Python with
`playwright`, `opencv-python`, `numpy` and `pillow`. The Chrome and font paths are set inside
`render.py` and `compose.py`.

```bash
cd move-sheets/source
npm install
python3 -m http.server 8765 --bind 127.0.0.1 &
python3 render.py render all     # every frame, about 25 minutes on two CPU cores
python3 compose.py 1 2 3         # writes out/*.mp4
```
