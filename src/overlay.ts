import { FACE_TRIS, type FaceData, type Pt } from './detector';
import { isOpen, openness, settings } from './settings';
import { composeTape, drawTape, hashSeed, type ComposedTape } from './tape';

export interface ImgResult {
  url: string;
  /** side-crop pass still to run (wide images only) */
  partial?: boolean;
  /** size of the analysed bitmap (same aspect as the image's natural size) */
  w: number;
  h: number;
  faces: FaceData[];
  ms: number;
  error?: string;
}

export interface ImgState {
  src: string;
  status: 'pending' | 'done' | 'error';
  result?: ImgResult;
}

const overlays = new WeakMap<HTMLImageElement, HTMLCanvasElement>();
/** Composed tape per face, valid for one overlay size. */
const tapes = new WeakMap<FaceData, { key: string; tape: ComposedTape | null }>();

export function clearOverlay(img: HTMLImageElement): void {
  overlays.get(img)?.remove();
  overlays.delete(img);
}

/** Maps analysed-bitmap pixels to the img element's box, honouring object-fit / object-position. */
function mapper(img: HTMLImageElement, w: number, h: number): (p: Pt) => Pt {
  const cs = getComputedStyle(img);
  const bw = img.clientWidth, bh = img.clientHeight;
  let sx = bw / w, sy = bh / h;
  switch (cs.objectFit) {
    case 'cover':
      sx = sy = Math.max(sx, sy);
      break;
    case 'contain':
      sx = sy = Math.min(sx, sy);
      break;
    case 'none':
      sx = sy = img.naturalWidth / w || 1;
      break;
    case 'scale-down':
      sx = sy = Math.min(img.naturalWidth / w || 1, sx, sy);
      break;
  }
  const [px, py] = cs.objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
  const ox = img.clientLeft + (bw - w * sx) * (px ?? 0.5);
  const oy = img.clientTop + (bh - h * sy) * (py ?? 0.5);
  return (p) => ({ x: ox + p.x * sx, y: oy + p.y * sy });
}

const OUTLINE = { taped: '#3f3', face: '#fd0', none: '#888', error: '#f33', pending: '#39f' };

/** One tape takes this long to roll on; several starting together each begin this much after the one to their left. */
const ROLL_MS = 200;
const STAGGER_MS = 70;
/** When each face's tape starts rolling on; faces without an entry are drawn finished. */
const rollAt = new WeakMap<FaceData, number>();

/** Schedules the roll-on for the tapes of `faces`, left to right. */
export function rollOn(faces: FaceData[], now: number): void {
  faces
    .filter(isOpen)
    .sort((a, b) => a.box.x0 - b.box.x0)
    .forEach((f, i) => rollAt.set(f, now + i * STAGGER_MS));
}

/** Draws the overlay as it should look at time `now`. Returns whether a roll-on still needs more frames. */
export function renderOverlay(img: HTMLImageElement, st: ImgState | undefined, now = performance.now()): boolean {
  const res = st?.result;
  const taped = !!res && res.faces.some(isOpen);
  const wanted =
    settings.enabled &&
    !!st &&
    (settings.debugOutline || (res?.faces.length && settings.debugOverlay) || (taped && !settings.hideTape));
  if (!wanted || !img.isConnected || !img.offsetParent || !img.parentNode) {
    clearOverlay(img);
    return false;
  }
  let rolling = false;

  let c = overlays.get(img);
  if (!c || c.previousSibling !== img) {
    c?.remove();
    c = document.createElement('canvas');
    c.className = 'shutit-overlay';
    c.style.position = 'absolute';
    c.style.pointerEvents = 'none';
    c.style.zIndex = '1';
    img.after(c);
    overlays.set(img, c);
  }
  const w = img.offsetWidth, h = img.offsetHeight;
  const dpr = devicePixelRatio || 1;
  c.style.left = img.offsetLeft + 'px';
  c.style.top = img.offsetTop + 'px';
  c.style.width = w + 'px';
  c.style.height = h + 'px';
  const cw = Math.round(w * dpr), ch = Math.round(h * dpr);
  if (c.width !== cw || c.height !== ch) (c.width = cw), (c.height = ch); // a resize reallocates the bitmap
  const ctx = c.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (res && !res.error) {
    const map = mapper(img, res.w, res.h);
    const o = map({ x: 0, y: 0 });
    const zScale = map({ x: 1, y: 0 }).x - o.x; // depth scales like x
    const seed = hashSeed(res.url);
    res.faces.forEach((f, i) => {
      const open = isOpen(f);
      const outer = f.outer.map(map);
      const top = f.top.map(map), bottom = f.bottom.map(map);
      if (open && !settings.hideTape) {
        // composing is the expensive part; redraws (slider drags, the roll-on animation) reuse it
        const key = `${cw}x${ch}@${dpr}:${seed + i}`;
        let made = tapes.get(f);
        if (made?.key !== key) {
          const mesh = new Float32Array(f.mesh.length);
          for (let k = 0; k < mesh.length; k += 3) {
            const p = map({ x: f.mesh[k], y: f.mesh[k + 1] });
            mesh[k] = p.x;
            mesh[k + 1] = p.y;
            mesh[k + 2] = f.mesh[k + 2] * zScale;
          }
          const face = { top, bottom, outer, inner: f.inner.map(map), mesh, tris: FACE_TRIS, light: f.light, tone: f.tone, cast: f.cast };
          made = { key, tape: composeTape(face, seed + i, dpr) };
          tapes.set(f, made);
        }
        const t0 = rollAt.get(f);
        const p = t0 === undefined ? 1 : Math.min(1, Math.max(0, (now - t0) / ROLL_MS));
        if (p < 1) rolling = true;
        else rollAt.delete(f);
        if (made.tape && p > 0) drawTape(ctx, made.tape, 1 - (1 - p) ** 2); // ease out
      }
      if (settings.debugOverlay) drawDebugFace(ctx, f, outer, f.inner.map(map), top.concat([...bottom].reverse()), map, open);
    });
  }

  if (settings.debugOutline) {
    const kind =
      st!.status === 'pending' ? 'pending' : st!.status === 'error' ? 'error' : taped ? 'taped' : res?.faces.length ? 'face' : 'none';
    ctx.lineWidth = 3;
    ctx.strokeStyle = OUTLINE[kind];
    ctx.setLineDash(kind === 'pending' ? [6, 4] : []);
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
    ctx.setLineDash([]);
    if (settings.debugOverlay && kind !== 'taped') {
      label(ctx, 4, 4, kind === 'error' ? `error: ${res?.error ?? '?'}` : kind === 'none' ? 'no face' : kind, OUTLINE[kind]);
    }
  }
  return rolling;
}

function polyline(ctx: CanvasRenderingContext2D, pts: Pt[], color: string) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.stroke();
}

function label(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, color: string) {
  ctx.font = '11px monospace';
  ctx.textBaseline = 'top';
  const tw = ctx.measureText(text).width;
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(x, y, tw + 6, 15);
  ctx.fillStyle = color;
  ctx.fillText(text, x + 3, y + 2);
}

function drawDebugFace(
  ctx: CanvasRenderingContext2D,
  f: FaceData,
  outer: Pt[],
  inner: Pt[],
  band: Pt[],
  map: (p: Pt) => Pt,
  open: boolean,
) {
  const a = map({ x: f.box.x0, y: f.box.y0 });
  const b = map({ x: f.box.x1, y: f.box.y1 });
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#0ff';
  ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
  ctx.lineWidth = 1;
  polyline(ctx, outer, open ? '#3f3' : '#f80');
  polyline(ctx, inner, '#f0f');
  polyline(ctx, band, '#ff0'); // the face-mesh band the tape is stretched over
  const fmt = (n: number) => n.toFixed(2).replace(/^0/, '');
  label(
    ctx,
    a.x,
    Math.max(0, a.y - 16),
    `open ${fmt(openness(f))} (jaw ${fmt(f.jaw)} smile ${fmt(f.smile)}) gap ${fmt(f.gap)} ${open ? 'TAPE' : 'shut'}`,
    open ? '#3f3' : '#fd0',
  );
}
