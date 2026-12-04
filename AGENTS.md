# AGENTS.md

A Tampermonkey userscript that duct-tapes yelling mouths in YouTube thumbnails. TypeScript, bundled by Vite into one file.

## Layout

| Path | What |
|---|---|
| `src/main.ts` | finds images near the viewport, queues them, caches results |
| `src/detector.ts` | MediaPipe Face Landmarker: loading, detection passes, per-face data |
| `src/settings.ts` | defaults and the tape decision (`openness`, `isOpen`) |
| `src/tape.ts`, `src/overlay.ts` | drawing the tape and the debug overlay |
| `src/panel.ts`, `src/env.ts` | settings panel; Tampermonkey wrappers with plain-browser fallbacks |
| `dist/shutit.user.js` | the built userscript. It is committed: this is the file people install |
| `dev/` | browser pages for trying changes |
| `samples/` | optional local test images. Not in the repo (gitignored) |

## Commands

```sh
npm install
npm run typecheck    # tsc --noEmit
npm run build        # -> dist/shutit.user.js
npm run dev          # harness at http://127.0.0.1:5173/dev/
```

After changing anything in `src/`: typecheck, build, and commit the rebuilt `dist/shutit.user.js` with the change.

## Trying a change

Detection needs a real browser (wasm + WebGL), so there is no Node test suite. Run `npm run dev` and open one of these in Chromium or Firefox; a headless browser works too.

### Contact sheet: `/dev/scan.html`

Shows every face of every thumbnail listed in `dev/scan.json`, without and with tape, next to its scores. Needs no local images; it fetches thumbnails by video id. Use it to judge a change to the decision in `src/settings.ts`.

```sh
# replace the list with the first ~30 videos of each page
npm run scan:list -- --reset https://www.youtube.com/@thejimmydoreshow/videos https://www.youtube.com/@vampirechicken/videos

# add single videos or image URLs to the group "extra"
npm run scan:list -- ms9tqotpnAM https://i.ytimg.com/vi/iNTMSZxjSec/hq720.jpg
```

The two inputs at the top of the page re-judge all faces at other settings. Every face's numbers are also in `window.scanRows` for the console.

### Your own images: `/dev/` and `samples/`

Create `samples/` and put screenshots or thumbnails in it. The page runs the real script on them:

```
samples/open-shouting-host.png     # open-*: should get tape
samples/control-news-anchor.jpg    # control-*: should not
samples/anything-else.png          # just shown
```

`/dev/?width=720` shows them large, for looking at the tape itself. Turn on the two Debug boxes in the panel (bottom right) to see landmarks, scores and which images were processed.

### The real thing

Paste `dist/shutit.user.js` into Tampermonkey, or into the page console on youtube.com (without Tampermonkey it falls back to `fetch` and `localStorage`). "Verbose console logging" in the panel prints every detection with a `[shutit]` prefix.

## Notes

- MediaPipe's wasm loader is bundled by the plugin in `vite.config.ts`; YouTube's Trusted Types block the usual `<script>` injection. The wasm URL is built from the installed package version, so the two cannot drift.
- Stored settings hold only the values a user changed. A new default reaches everyone who did not move that control.
- Tuning constants in `src/settings.ts` and `src/detector.ts` were measured, and their comments say on what. Re-measure with the contact sheet before changing one.
