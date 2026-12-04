import { detectFaces, detectSideFaces, getLandmarker, hasSides, modelState, resetLandmarker, type FaceData } from './detector';
import { copyText, fetchBytes, log, menuCommand } from './env';
import { clearOverlay, renderOverlay, rollOn, type ImgResult, type ImgState } from './overlay';
import { createPanel } from './panel';
import { isOpen, openness, settings } from './settings';

const CACHE_MAX = 400; // url -> result, so recycled/duplicate thumbnails never re-run the model
const SAMPLES_MAX = 100;
const MAX_ANALYSE_WIDTH = 1280;

let states = new WeakMap<HTMLImageElement, ImgState>();
const watched = new WeakSet<HTMLImageElement>();
/** In or near the viewport (within the look-ahead margin). */
const near = new WeakSet<HTMLImageElement>();
const waitingLoad = new WeakSet<HTMLImageElement>();
/** Images waiting for their quick pass, and images whose result still needs its side-crop pass. */
const queue = new Set<HTMLImageElement>();
const refine = new Set<HTMLImageElement>();
const cache = new Map<string, ImgResult>();
const samples: ImgResult[] = [];
const stats = { analysed: 0, errors: 0 };

const srcOf = (img: HTMLImageElement) => {
  // img.src, not currentSrc: Firefox keeps reporting the old URL there until a replacement image has loaded.
  // YouTube's animated hover previews (/an_webp/) are skipped; the still thumbnail comes back afterwards.
  const s = img.src;
  return /^https?:/.test(s) && !s.includes('/an_webp/') ? s : '';
};

function updateStats() {
  let taped = 0;
  for (const r of cache.values()) if (r.faces.some(isOpen)) taped++;
  panel.setStats(`model ${modelState} · ${stats.analysed} imgs · ${taped} taped${stats.errors ? ` · ${stats.errors} err` : ''}`);
}

/** Bumped whenever settings change the drawing, so images scrolled back into view redraw once. */
let gen = 0;
const drawnGen = new WeakMap<HTMLImageElement, number>();
function draw(img: HTMLImageElement, st: ImgState) {
  drawnGen.set(img, gen);
  renderOverlay(img, st);
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** How far `img` is outside the viewport, in px (0 = on screen). */
function offscreen(img: HTMLImageElement): number {
  const r = img.getBoundingClientRect();
  return r.bottom < 0 ? -r.bottom : r.top > innerHeight ? r.top - innerHeight : 0;
}

/** Queues the side-crop pass for an image whose result is still quick-pass only. */
function needSides(img: HTMLImageElement) {
  if (!settings.enabled || !near.has(img) || !states.get(img)?.result?.partial) return;
  refine.add(img);
  void pump();
}

/** Stores and draws a result; tapes for `fresh` faces roll on if the image is on screen, instead of popping in. */
function show(img: HTMLImageElement, result: ImgResult, fresh: FaceData[] = []) {
  let st = states.get(img);
  if (st?.result !== result) {
    st = { src: result.url, status: result.error ? 'error' : 'done', result };
    states.set(img, st);
  }
  needSides(img);
  const shown = st;
  if (!fresh.some(isOpen) || reducedMotion.matches || offscreen(img) > 0) return draw(img, shown);
  rollOn(fresh, performance.now());
  const frame = () => {
    if (states.get(img) !== shown) return; // recycled or rescanned meanwhile
    drawnGen.set(img, gen);
    if (renderOverlay(img, shown)) requestAnimationFrame(frame);
  };
  frame();
}

/** Already analysed (or in flight) for this src; errored images stay eligible so they retry on their next appearance. */
function settled(img: HTMLImageElement, src: string) {
  const st = states.get(img);
  return st?.src === src && st.status !== 'error';
}

function consider(img: HTMLImageElement) {
  if (!settings.enabled || !near.has(img)) return;
  const src = srcOf(img);
  if (!src) return;
  if (settled(img, src)) return needSides(img); // back in range before its side pass ran
  if (!img.complete || !img.naturalWidth) {
    if (!waitingLoad.has(img)) {
      waitingLoad.add(img);
      img.addEventListener('load', () => (waitingLoad.delete(img), consider(img)), { once: true });
    }
    return;
  }
  if (img.offsetWidth < settings.minSize) return; // avatars/icons; ResizeObserver re-checks if it grows
  clearOverlay(img);
  const hit = cache.get(src);
  if (hit) return show(img, hit);
  queue.add(img);
  void pump();
}

function dropQueue() {
  queue.clear();
  refine.clear();
}

/**
 * Removes and returns the image in `pool` nearest the viewport (on-screen ones first). Images that scrolled out
 * of range or fail `wanted` are dropped; they are queued again when they come back.
 */
function takeNearest(pool: Set<HTMLImageElement>, wanted: (img: HTMLImageElement) => boolean) {
  let best: HTMLImageElement | undefined;
  let bestDist = Infinity;
  for (const img of pool) {
    if (!img.isConnected || !near.has(img) || !wanted(img)) {
      pool.delete(img);
      continue;
    }
    const d = offscreen(img);
    if (d < bestDist) (best = img), (bestDist = d);
  }
  if (best) pool.delete(best);
  return best;
}

let pumping = false;
async function pump() {
  if (pumping) return;
  pumping = true;
  getLandmarker(settings.delegate).catch(() => {}); // load the model while the first thumbnail downloads
  try {
    while (queue.size || refine.size) {
      // a failed model stays failed until Rescan; don't fetch and decode thumbnails just to fail on them
      if (modelState === 'error') return dropQueue();
      // every thumbnail in range gets its quick pass before any gets the slower side-crop pass
      const img = takeNearest(queue, () => true);
      if (img) {
        const src = srcOf(img);
        if (!settings.enabled || !src || settled(img, src)) continue;
        const hit = cache.get(src);
        if (hit) {
          show(img, hit);
          continue;
        }
        await analyse(img, src);
      } else {
        const next = takeNearest(refine, (i) => !!states.get(i)?.result?.partial);
        if (!next) continue;
        await sidePass(states.get(next)!.result!);
      }
      // a short breather so the page can paint and scroll between images
      const { promise, resolve } = Promise.withResolvers<void>();
      if (typeof requestIdleCallback === 'function') requestIdleCallback(() => resolve(), { timeout: 40 });
      else setTimeout(resolve, 0);
      await promise;
    }
  } finally {
    pumping = false;
  }
}

async function decode(bytes: Uint8Array): Promise<ImageBitmap> {
  const bmp = await createImageBitmap(new Blob([bytes as BlobPart]));
  if (bmp.width <= MAX_ANALYSE_WIDTH) return bmp;
  const small = await createImageBitmap(bmp, { resizeWidth: MAX_ANALYSE_WIDTH, resizeQuality: 'high' });
  bmp.close();
  return small;
}

const describe = (faces: FaceData[]) =>
  faces.map(
    (f) =>
      `open=${openness(f).toFixed(2)} jaw=${f.jaw.toFixed(2)} gap=${f.gap.toFixed(2)} smile=${f.smile.toFixed(2)} frown=${f.frown.toFixed(2)} brows=${f.brows.toFixed(2)} blink=${f.blink.toFixed(2)} tape=${isOpen(f)}`,
  );

/** Quick pass: the full frame only, so tape appears as soon as possible. */
async function analyse(img: HTMLImageElement, src: string) {
  const st: ImgState = { src, status: 'pending' };
  states.set(img, st);
  draw(img, st);
  updateStats();
  const t0 = performance.now();
  let result: ImgResult;
  try {
    const bmp = await decode(await fetchBytes(src));
    const { width: w, height: h } = bmp;
    try {
      result = { url: src, w, h, faces: await detectFaces(bmp, settings.delegate), ms: 0, partial: hasSides(w, h) };
    } finally {
      bmp.close();
    }
    result.ms = Math.round(performance.now() - t0);
    cache.set(src, result);
    if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value!);
    stats.analysed++;
    log.debug(`${result.faces.length} face(s) in ${result.ms} ms`, describe(result.faces), src);
  } catch (e) {
    // not cached: network/model errors are usually transient, so the image retries on its next appearance
    result = { url: src, w: 0, h: 0, faces: [], ms: Math.round(performance.now() - t0), error: String(e) };
    stats.errors++;
    log.error('analysis failed', src, e);
  }
  samples.push(result);
  if (samples.length > SAMPLES_MAX) samples.shift();
  updateStats();
  if (states.get(img) === st && srcOf(img) === src) show(img, result, result.faces);
}

/**
 * Second pass: side crops, for faces the full frame missed. Adds them to the result already on screen.
 * The thumbnail is fetched again (from the browser's cache) rather than held in memory since the quick pass.
 */
async function sidePass(result: ImgResult) {
  const t0 = performance.now();
  try {
    const bmp = await decode(await fetchBytes(result.url));
    let faces: FaceData[];
    try {
      faces = await detectSideFaces(bmp, settings.delegate, result.faces);
    } finally {
      bmp.close();
    }
    result.ms += Math.round(performance.now() - t0);
    if (faces === result.faces) return;
    const extra = faces.slice(result.faces.length);
    result.faces = faces;
    log.debug(`+${extra.length} face(s) from side crops`, describe(extra), result.url);
    updateStats();
    for (const img of document.images) if (states.get(img)?.result === result) show(img, result, extra);
  } catch (e) {
    log.error('side pass failed', result.url, e);
  } finally {
    result.partial = false; // also after a failure: no endless retries
  }
}

function track(img: HTMLImageElement) {
  if (watched.has(img)) return;
  watched.add(img);
  io.observe(img);
  ro.observe(img);
}

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const img = e.target as HTMLImageElement;
      if (e.isIntersecting) {
        near.add(img);
        const st = states.get(img);
        if (st && drawnGen.get(img) !== gen) draw(img, st); // settings changed while it was off screen
        consider(img);
      } else near.delete(img);
    }
  },
  // about one screen of look-ahead, so thumbnails are usually taped before they scroll into view
  { rootMargin: '100% 0px' },
);

const ro = new ResizeObserver((entries) => {
  for (const e of entries) {
    const img = e.target as HTMLImageElement;
    const st = states.get(img);
    if (st) draw(img, st);
    else consider(img);
  }
});

const dirty = new Set<HTMLImageElement>();
let flushQueued = false;
const addImgs = (n: Node) => {
  if (n.nodeName === 'IMG') dirty.add(n as HTMLImageElement);
  else if (n.nodeType === 1) (n as Element).querySelectorAll('img').forEach((i) => dirty.add(i));
};
const mo = new MutationObserver((records) => {
  for (const r of records) {
    // attributeFilter also reports <video>/<iframe>/<script> src swaps (hover previews); only images matter
    if (r.type === 'attributes') {
      if (r.target.nodeName === 'IMG') dirty.add(r.target as HTMLImageElement);
    } else {
      r.addedNodes.forEach(addImgs);
      r.removedNodes.forEach((n) => n.nodeName === 'IMG' && clearOverlay(n as HTMLImageElement));
    }
  }
  if (dirty.size && !flushQueued) {
    flushQueued = true;
    requestAnimationFrame(() => {
      flushQueued = false;
      for (const img of dirty) {
        track(img);
        const st = states.get(img);
        if (st && st.src !== srcOf(img)) {
          // element recycled for another video (YouTube does this constantly)
          states.delete(img);
          clearOverlay(img);
        }
        consider(img);
      }
      dirty.clear();
    });
  }
});

/** Redraws on-screen overlays once per frame however many settings events arrive (slider drags). */
let redrawQueued = false;
function redrawAll() {
  gen++;
  if (redrawQueued) return;
  redrawQueued = true;
  requestAnimationFrame(() => {
    redrawQueued = false;
    for (const img of document.images) {
      const st = states.get(img);
      if (st && near.has(img)) draw(img, st);
    }
  });
}

function rescan() {
  if (modelState === 'error') resetLandmarker();
  cache.clear();
  dropQueue();
  states = new WeakMap();
  stats.analysed = stats.errors = 0;
  for (const img of document.images) {
    clearOverlay(img);
    consider(img);
  }
  updateStats();
}

function sampleReport() {
  return samples.map((s) => ({
    url: s.url,
    ms: s.ms,
    size: `${s.w}x${s.h}`,
    error: s.error,
    faces: s.faces.map((f) => ({
      openness: +openness(f).toFixed(3),
      jaw: +f.jaw.toFixed(3),
      gap: +f.gap.toFixed(3),
      smile: +f.smile.toFixed(3),
      frown: +f.frown.toFixed(3),
      brows: +f.brows.toFixed(3),
      blink: +f.blink.toFixed(3),
      open: isOpen(f),
      box: [f.box.x0, f.box.y0, f.box.x1, f.box.y1].map(Math.round),
    })),
  }));
}

const panel = createPanel({
  onChange(key) {
    if (key === 'logging') return;
    if (key === 'delegate') return rescan();
    if (key === 'enabled' && !settings.enabled) {
      dropQueue();
      for (const img of document.images) clearOverlay(img);
      return;
    }
    if (key === 'enabled') for (const img of document.images) consider(img);
    redrawAll();
    updateStats();
  },
  rescan,
  copySamples() {
    const text = JSON.stringify({ settings, userAgent: navigator.userAgent, samples: sampleReport() }, null, 2);
    copyText(text).then(
      () => log.warn(`copied ${samples.length} samples to clipboard`),
      (e) => log.error('clipboard failed; samples follow', e, text),
    );
  },
  logSamples() {
    console.table(
      sampleReport().flatMap<Record<string, unknown>>((s) =>
        s.faces.length
          ? s.faces.map((f, i) => ({ url: s.url, face: i, ...f, box: f.box.join(','), ms: s.ms }))
          : [{ url: s.url, face: -1, ms: s.ms, error: s.error ?? 'no face' }],
      ),
    );
  },
});

menuCommand('Show shutit panel', () => panel.show());
menuCommand('Rescan thumbnails', rescan);

mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
for (const img of document.images) track(img);
updateStats();
log.info('started', { mediapipe: __MP_VERSION__, settings: { ...settings } });
