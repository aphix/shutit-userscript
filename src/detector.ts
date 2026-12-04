import { FaceLandmarker } from '@mediapipe/tasks-vision';
import moduleFactory from 'virtual:mp-loader';
import { cachedBytes, log } from './env';

const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${__MP_VERSION__}/wasm/vision_wasm_internal.wasm`;
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

// FaceMesh lip rings. OUTER[0] / OUTER[10] are the mouth corners (61 / 291), INNER[5] / INNER[15] the inner lip midpoints (14 / 13).
export const LIPS_OUTER = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185];
export const LIPS_INNER = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191];

/**
 * Two rows of face-mesh points across the lower face, cheek to cheek: one between nose and upper lip, one
 * below the lower lip (it rides the jaw when the mouth opens). Picked by measuring three closed-mouth
 * frontal sample faces. The tape is stretched between them, so it follows the face surface and pose.
 */
export const BAND_TOP = [207, 216, 165, 167, 164, 393, 391, 436, 427];
export const BAND_BOTTOM = [135, 210, 204, 182, 18, 406, 424, 430, 364];

/** Mesh triangles as landmark index triples: the tesselation lists each triangle as edges a→b, b→c, c→a. */
export const FACE_TRIS = Uint16Array.from(FaceLandmarker.FACE_LANDMARKS_TESSELATION, (e) => e.start);

export interface Pt {
  x: number;
  y: number;
}

/** Per-face data kept after detection. Points are in image pixels of the analysed bitmap. */
export interface FaceData {
  jaw: number; // jawOpen blendshape 0..1
  smile: number; // mean mouthSmileLeft/Right 0..1
  frown: number; // mean mouthFrownLeft/Right 0..1 (mouth corners pulled down: the crying "waah" mouth)
  blink: number; // mean eyeBlinkLeft/Right 0..1 (eyes shut)
  brows: number; // raised eyebrows 0..1 (mean of browInnerUp and browOuterUp)
  gap: number; // inner lip gap / inner mouth width (aspect ratio, ~0 closed, 0.5+ wide open)
  outer: Pt[];
  inner: Pt[];
  top: Pt[];
  bottom: Pt[];
  /** all 478 landmarks as x, y, z triples; z (depth, smaller = nearer) in the same pixel scale as x */
  mesh: Float32Array;
  /** which side the photo lights the face from, -1 left … 1 right (cheek brightness difference) */
  light: number;
  /** cheek brightness 0..1 */
  tone: number;
  /** mean colour of the image outside the faces, 0..255 per channel */
  cast: [number, number, number];
  box: { x0: number; y0: number; x1: number; y1: number };
}

export type Delegate = 'GPU' | 'CPU';

let pending: Promise<FaceLandmarker> | null = null;
let pendingDelegate: Delegate | null = null;
export let modelState: 'idle' | 'loading' | 'ready' | 'error' = 'idle';

async function create(delegate: Delegate): Promise<FaceLandmarker> {
  const [wasm, model] = await Promise.all([cachedBytes(WASM_URL), cachedBytes(MODEL_URL)]);
  // Compile up front so a CSP refusal surfaces as a real error instead of a hung Emscripten init.
  const wasmModule = await WebAssembly.compile(wasm as BufferSource);
  const make = (d: Delegate) => {
    // MediaPipe reads these off `self` (not globalThis, which can differ in a Firefox userscript sandbox);
    // an empty wasmLoaderPath makes it skip its <script> injection.
    const g = self as unknown as Record<string, unknown>;
    g.ModuleFactory = moduleFactory;
    // wasm chatter ("INFO: Created TensorFlow Lite XNNPACK delegate...") only shows with verbose logging
    const wasmLog = (text: string) => (/^(E\d|F\d|ERROR)/.test(text) ? log.warn : log.debug).call(log, '[wasm]', text);
    g.custom_dbg = wasmLog;
    // Emscripten's instantiateWasm hook has no failure path, so a failed instantiate would leave
    // createFromOptions pending forever; race it against the failure instead.
    const failed = Promise.withResolvers<never>();
    g.Module = {
      print: wasmLog,
      printErr: wasmLog,
      instantiateWasm(imports: WebAssembly.Imports, done: (i: WebAssembly.Instance) => void) {
        WebAssembly.instantiate(wasmModule, imports).then(done, failed.reject);
        return {};
      },
    };
    return Promise.race([
      FaceLandmarker.createFromOptions(
        { wasmLoaderPath: '', wasmBinaryPath: WASM_URL },
        {
          baseOptions: { modelAssetBuffer: model, delegate: d },
          runningMode: 'IMAGE',
          numFaces: 6,
          // MediaPipe's defaults. At 0.4 a small face in the full frame came back as a mesh rotated ~50°
          // (tape across an eye); at 0.5 it is rejected there and the side-crop pass finds it properly.
          minFaceDetectionConfidence: 0.5,
          minFacePresenceConfidence: 0.5,
          outputFaceBlendshapes: true,
        },
      ),
      failed.promise,
    ]);
  };
  try {
    return await make(delegate);
  } catch (e) {
    if (delegate === 'CPU') throw e;
    log.warn('GPU delegate failed, falling back to CPU', e);
    return make('CPU');
  }
}

/** Drops the current (possibly failed) landmarker so the next call reloads it. */
export function resetLandmarker(): void {
  pending?.then((l) => l.close(), () => {});
  pending = null;
  modelState = 'idle';
}

export function getLandmarker(delegate: Delegate): Promise<FaceLandmarker> {
  if (pending && pendingDelegate === delegate) return pending; // a failure stays sticky until resetLandmarker()
  resetLandmarker();
  pendingDelegate = delegate;
  modelState = 'loading';
  const t0 = performance.now();
  pending = create(delegate).then(
    (l) => {
      modelState = 'ready';
      log.info(`face landmarker ready (${delegate}) in ${Math.round(performance.now() - t0)} ms`);
      return l;
    },
    (e) => {
      modelState = 'error';
      log.error('face landmarker failed to load; use Rescan to retry', e);
      throw e;
    },
  );
  return pending;
}

/**
 * Thumbnails are wide, and the face detector sees the frame shrunk to a small square, so a turned or
 * edge-cut face at the side can be missed. Wide images therefore also get a left and a right crop, each
 * 60% of the width; their faces are merged with the full-frame ones.
 */
const CROP = 0.6;

/** Largest head roll accepted (35°). The misfits seen came out at 44-60°; the steepest real tilt in the samples is 20°. */
const MAX_ROLL = (35 * Math.PI) / 180;

/** Whether an image is wide enough for the side-crop pass (4:3 and wider). */
export const hasSides = (w: number, h: number): boolean => w > h * 1.2;

type RawFace = Omit<FaceData, 'cast'>;
type Box = FaceData['box'];

/**
 * Runs the landmarker on the part of `bmp` inside `crop` (the whole bitmap when omitted) and appends the faces
 * not already in `faces`. `fullBoxes` are the full-frame faces, for the crop sanity check.
 */
function scan(lm: FaceLandmarker, bmp: ImageBitmap, faces: RawFace[], fullBoxes: Box[] = [], crop?: Box): void {
  const { width: w, height: h } = bmp;
  const ox = crop?.x0 ?? 0, oy = crop?.y0 ?? 0;
  const cw = crop ? crop.x1 - crop.x0 : w, ch = crop ? crop.y1 - crop.y0 : h;
  let src: ImageBitmap | OffscreenCanvas = bmp;
  if (crop) {
    // Copy the pixels explicitly: in Firefox, a createImageBitmap(bmp, x, y, w, h) crop reached MediaPipe as the
    // whole frame squashed to the crop size, which mapped every face back as a narrow phantom mid-image.
    src = new OffscreenCanvas(cw, ch);
    src.getContext('2d')!.drawImage(bmp, ox, oy, cw, ch, 0, 0, cw, ch);
  }
  const res = lm.detect(src);
  res.faceLandmarks.forEach((pts, i) => {
    const px = (idx: number): Pt => ({ x: ox + pts[idx].x * cw, y: oy + pts[idx].y * ch });
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of pts) {
      x0 = Math.min(x0, ox + p.x * cw);
      y0 = Math.min(y0, oy + p.y * ch);
      x1 = Math.max(x1, ox + p.x * cw);
      y1 = Math.max(y1, oy + p.y * ch);
    }
    // a mesh rolled further than a head plausibly tilts in a thumbnail is a misfit; another pass may fit it properly
    const roll = Math.atan2((pts[263].y - pts[33].y) * ch, (pts[263].x - pts[33].x) * cw); // outer eye corners
    if (Math.abs(roll) > MAX_ROLL) return;
    const box = { x0, y0, x1, y1 };
    if (crop) {
      // an edge of the crop inside the image can cut a face in half; another pass sees that face whole
      const mx = cw * 0.02, my = ch * 0.02;
      if ((ox > 0 && x0 < ox + mx) || (ox + cw < w && x1 > ox + cw - mx)) return;
      if ((oy > 0 && y0 < oy + my) || (oy + ch < h && y1 > oy + ch - my)) return;
      // safety net: if a browser hands MediaPipe the whole frame squashed into the crop, a full-frame face
      // comes back shrunk and shifted; drop anything sitting on such a predicted copy
      const kx = cw / w, ky = ch / h;
      const copy = (b: Box) => ({ x0: ox + b.x0 * kx, y0: oy + b.y0 * ky, x1: ox + b.x1 * kx, y1: oy + b.y1 * ky });
      if (fullBoxes.some((b) => overlap(copy(b), box) > 0.6)) return;
    }
    if (faces.some((f) => overlap(f.box, box) > 0.3)) return;
    const cats = res.faceBlendshapes[i]?.categories ?? [];
    const score = (name: string) => cats.find((c) => c.categoryName === name)?.score ?? 0;
    const both = (name: string) => (score(name + 'Left') + score(name + 'Right')) / 2;
    const outer = LIPS_OUTER.map(px);
    const inner = LIPS_INNER.map(px);
    const gap = Math.hypot(inner[15].x - inner[5].x, inner[15].y - inner[5].y) /
      Math.max(1e-6, Math.hypot(inner[10].x - inner[0].x, inner[10].y - inner[0].y));
    const mesh = new Float32Array(pts.length * 3);
    pts.forEach((p, k) => mesh.set([ox + p.x * cw, oy + p.y * ch, p.z * cw], k * 3));
    faces.push({
      jaw: score('jawOpen'),
      smile: both('mouthSmile'),
      frown: both('mouthFrown'),
      blink: both('eyeBlink'),
      brows: (score('browInnerUp') + both('browOuterUp')) / 2,
      gap,
      outer,
      inner,
      top: BAND_TOP.map(px),
      bottom: BAND_BOTTOM.map(px),
      mesh,
      ...cheeks(bmp, box),
      box,
    });
  });
}

/** Quick pass: the faces the full frame shows. */
export async function detectFaces(bmp: ImageBitmap, delegate: Delegate): Promise<FaceData[]> {
  const lm = await getLandmarker(delegate);
  const faces: RawFace[] = [];
  scan(lm, bmp, faces);
  const cast = backdrop(bmp, faces.map((f) => f.box));
  return faces.map((f) => ({ ...f, cast }));
}

/** A face shorter than this (× image height) is small: where there is one, more may be hiding at that size. */
const SMALL_FACE = 0.22;
/** Side of the square tiles used to look for small faces (× image height). */
const TILE = 0.7;

/**
 * Slower second pass over a wide image: the two side crops, and, when some face is small (a panel or a crowd),
 * a row of overlapping square tiles at that height. Returns `known` itself when it finds nothing new, otherwise
 * `known` (same objects) followed by the extra faces.
 */
export async function detectSideFaces(bmp: ImageBitmap, delegate: Delegate, known: FaceData[]): Promise<FaceData[]> {
  const { width: w, height: h } = bmp;
  if (!hasSides(w, h)) return known;
  const lm = await getLandmarker(delegate);
  const faces: RawFace[] = [...known];
  const fullBoxes = known.map((f) => f.box);
  const cw = Math.round(w * CROP);
  for (const x0 of [0, w - cw]) scan(lm, bmp, faces, fullBoxes, { x0, y0: 0, x1: x0 + cw, y1: h });

  const small = faces.filter((f) => f.box.y1 - f.box.y0 < h * SMALL_FACE);
  if (small.length) {
    const side = Math.round(h * TILE);
    const mid = small.reduce((s, f) => s + (f.box.y0 + f.box.y1) / 2, 0) / small.length;
    const y0 = Math.round(Math.min(h - side, Math.max(0, mid - side / 2)));
    const steps = Math.ceil((w - side) / (side / 2));
    for (let i = 0; i <= steps; i++) {
      const x0 = Math.round(((w - side) * i) / steps);
      scan(lm, bmp, faces, fullBoxes, { x0, y0, x1: x0 + side, y1: y0 + side });
    }
  }
  if (faces.length === known.length) return known;
  const cast = known[0]?.cast ?? backdrop(bmp, faces.map((f) => f.box));
  return faces.map((f) => ('cast' in f ? (f as FaceData) : { ...f, cast }));
}

/** Intersection over the smaller box's area. */
function overlap(a: FaceData['box'], b: FaceData['box']): number {
  const ix = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0));
  const iy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  const area = (r: FaceData['box']) => (r.x1 - r.x0) * (r.y1 - r.y0);
  return (ix * iy) / Math.max(1e-6, Math.min(area(a), area(b)));
}

/** Cheek brightness 0..1, and the light's side from comparing the two cheeks: -1 left … 1 right. */
function cheeks(bmp: ImageBitmap, b: FaceData['box']): { light: number; tone: number } {
  const g = new OffscreenCanvas(12, 4).getContext('2d', { willReadFrequently: true })!;
  const bh = b.y1 - b.y0;
  g.drawImage(bmp, b.x0, b.y0 + bh * 0.45, b.x1 - b.x0, bh * 0.35, 0, 0, 12, 4);
  const d = g.getImageData(0, 0, 12, 4).data;
  let l = 0, r = 0;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const li = (y * 12 + x) * 4, ri = (y * 12 + 11 - x) * 4;
      l += d[li] * 0.3 + d[li + 1] * 0.59 + d[li + 2] * 0.11;
      r += d[ri] * 0.3 + d[ri + 1] * 0.59 + d[ri + 2] * 0.11;
    }
  }
  return { light: Math.max(-1, Math.min(1, ((r - l) / Math.max(1, r + l)) * 4)), tone: (l + r) / (32 * 255) };
}

/** Mean colour of the image outside the faces, so skin never tints the tape; mid grey if faces fill the frame. */
function backdrop(bmp: ImageBitmap, boxes: FaceData['box'][]): [number, number, number] {
  const W = 16, H = 9;
  const g = new OffscreenCanvas(W, H).getContext('2d', { willReadFrequently: true })!;
  g.drawImage(bmp, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data;
  const sum = [0, 0, 0];
  let n = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const px = ((x + 0.5) / W) * bmp.width, py = ((y + 0.5) / H) * bmp.height;
      if (boxes.some((b) => px > b.x0 && px < b.x1 && py > b.y0 && py < b.y1)) continue;
      const i = (y * W + x) * 4;
      for (let k = 0; k < 3; k++) sum[k] += d[i + k];
      n++;
    }
  }
  return n ? [sum[0] / n, sum[1] / n, sum[2] / n] : [128, 128, 128];
}
