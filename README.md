# shutit-userscript

Tampermonkey userscript that finds faces yelling at you from YouTube thumbnails (MediaPipe Face Landmarker) and covers their mouths with duct tape.

![Three YouTube thumbnails before and after: the yelling and wailing mouths are covered with duct tape, the smiling and closed ones are left alone](docs/before-after.jpg)

## Install

With Tampermonkey installed, open [`dist/shutit.user.js`](https://github.com/aphix/shutit-userscript/raw/main/dist/shutit.user.js) and confirm the install. The same file is attached to each [release](https://github.com/aphix/shutit-userscript/releases).

On first run it downloads the MediaPipe wasm (~15 MB, jsDelivr) and the face model (~3.6 MB, Google storage) once and caches them in IndexedDB. Tampermonkey asks to allow those `@connect` hosts and `i.ytimg.com`. There is no auto-update; install a newer file over the old one.

To rebuild it:

```sh
npm install
npm run build        # -> dist/shutit.user.js
```

## How it decides

Each face gets an openness score from MediaPipe's blendshapes and lip landmarks:

```
openness = max(jawOpen, 0.6 × lipGap)
         + 0.2 × mouthFrown
         + 0.25 × mouthSmile × (browsUp − max(0, 1 − lipGap / 0.4))
```

`lipGap` is the distance between the middles of the two lips' inner edges, divided by the mouth's inner width.

- The gap term catches grimaces that bare apart teeth with little jaw drop.
- The frown term catches the crying "waah" mouth, corners pulled down.
- The smile term is a penalty that keeps ordinary grins out. It fades as the lips part, because a yell stretches the mouth corners and also reads as a smile. Under raised eyebrows it turns into a bonus: an open-mouthed grin with the brows up is the "YouTube face".

A face is taped when its openness reaches the threshold, its lip gap reaches the minimum, and its eyes are open. Eyes shut with the mouth open reads as crying or wailing rather than yelling at the viewer, so those are left alone.

## How it finds faces

Only images on or near the screen (about one screen of look-ahead) and at least 100 px wide are analysed, one at a time, nearest first. YouTube's animated hover previews are skipped. Results are cached per image URL. Image elements are tracked in WeakMaps, so when YouTube reuses one for another video it gets analysed again.

Each thumbnail first gets one quick pass over the full frame, and its tape goes on straight away. Once every thumbnail in range has had that, wide thumbnails get a slower second pass that finds faces the full frame misses, so their tape can arrive a moment later:

- two overlapping side crops, for turned or edge-cut faces;
- when some face is small (a panel or a crowd), a row of overlapping square tiles at that height.

A face whose mesh comes back rolled more than 35° is dropped as a misfit.

## The tape

The tape is fitted to two rows of face-mesh points across the lower face (between nose and upper lip, and below the lower lip): it bends with the face's curve and tilt, thins slightly toward the cheeks, and is shorter on the far side of a turned head. It is cut to the outline of the face mesh and shaded from the mesh (darker where the face turns away from the light, dimmer on a dimly lit face), so the lips and cheeks show through as relief, never as skin colour.

When a thumbnail that is already on screen gets its result, the tape rolls on in about a fifth of a second; several tapes in one thumbnail go on left to right, slightly staggered. With "reduce motion" set in the OS it just appears.

## Panel (bottom right; reopen via the Tampermonkey menu)

- **Openness threshold**: lower means more tape (default 0.20).
- **Min lip gap**: how far the lips must be parted (default 0.20).
- **Debug: landmarks + scores**: face box, lip rings, the tape band and the scores on each face.
- **Debug: outline processed images**: green = taped, yellow = face but no tape, grey = no face, red = error, dashed blue = pending.
- **Hide tape**: shows what is under the tape.
- **Verbose console logging**: logs every detection (`[shutit]` prefix). Warnings and errors are always logged.
- **Delegate**: GPU or CPU (GPU falls back to CPU by itself).
- **Copy samples / Log samples**: the last 100 detections with their scores, as JSON or `console.table`. Use these when a face is wrongly taped or missed.
- **Reset**: back to the defaults. Only settings you changed are stored, so new defaults reach you unless you moved that slider.

## Dev harness

```sh
npm run dev          # http://127.0.0.1:5173/dev/
```

- `/dev/` runs `src/main.ts` on whatever images are in `samples/` (`open-*` should be taped, `control-*` should not). That folder is not in the repo; create it and add your own screenshots. `/dev/?width=720` shows them large, for looking at the tape itself. Without Tampermonkey's GM_* API the script falls back to `fetch` and `localStorage`.
- `/dev/scan.html` is a contact sheet for tuning the decision: every face of every thumbnail listed in `dev/scan.json`, without and with tape, next to its scores, most open first. The two inputs at the top re-judge all faces at other settings without saving anything.

`dev/scan.json` maps a group name to video ids (or image URLs). To fill it from YouTube pages:

```sh
npm run scan:list -- https://www.youtube.com/@thejimmydoreshow/videos https://www.youtube.com/@vampirechicken/videos
```

That lists the first ~30 videos of each page (what YouTube puts in the initial HTML); add `--reset` to start the file afresh.

[AGENTS.md](AGENTS.md) has the short version for coding agents.

Built on [@mediapipe/tasks-vision](https://www.npmjs.com/package/@mediapipe/tasks-vision) (Apache-2.0), whose loader code is bundled into `dist/shutit.user.js`.
