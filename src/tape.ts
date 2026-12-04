import type { Pt } from './detector';

/** A flat strip centred on the origin: `left`/`right` along +x, ±`half` across. */
interface Strip {
  left: number;
  right: number;
  half: number;
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Torn end, like the reference photos: many small irregular nicks rather than big teeth, and the
 * whole tear slightly slanted. Runs top→bottom when `down`, else bottom→top.
 */
function tornEnd(ctx: CanvasRenderingContext2D, x: number, half: number, down: boolean, slant: number, rnd: () => number) {
  const steps = Math.max(6, Math.round((2 * half) / Math.max(1.2, half * 0.09)));
  const depth = half * 0.11;
  for (let i = 1; i <= steps; i++) {
    const f = (down ? i : steps - i) / steps; // 0 at top, 1 at bottom
    const jag = i === steps ? 0 : (rnd() - 0.5) * 2 * depth * (rnd() < 0.15 ? 2 : 1);
    ctx.lineTo(x + slant * (f - 0.5) + jag, -half + 2 * half * f);
  }
}

/** Long edge with a faint wobble. */
function edge(ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number, half: number, rnd: () => number) {
  const n = 6;
  for (let i = 1; i <= n; i++) ctx.lineTo(x0 + ((x1 - x0) * i) / n, y + (i === n ? 0 : (rnd() - 0.5) * half * 0.04));
}

/** Draws the strip flat, centred on the origin, along +x. */
function drawFlat(ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, t: Strip, seed: number): void {
  const { left, right, half } = t;
  const rnd = mulberry32(seed);
  const slantL = (rnd() - 0.5) * half * 0.5;
  const slantR = (rnd() - 0.5) * half * 0.5;
  // one path for fill, clip and outline, so all three share the same torn edge
  const p = new Path2D();
  {
    const shim = p as unknown as CanvasRenderingContext2D;
    p.moveTo(-left - slantL / 2, -half);
    edge(shim, -left - slantL / 2, right - slantR / 2, -half, half, rnd);
    tornEnd(shim, right, half, true, slantR, rnd);
    edge(shim, right + slantR / 2, -left + slantL / 2, half, half, rnd);
    tornEnd(shim, -left, half, false, slantL, rnd);
    p.closePath();
  }

  ctx.save();

  // base: flat matte silver with a soft sheen band, plus a contact shadow
  const base = ctx.createLinearGradient(0, -half, 0, half);
  base.addColorStop(0, '#9c9fa2');
  base.addColorStop(0.3, '#c4c6c8');
  base.addColorStop(0.55, '#b4b6b9');
  base.addColorStop(1, '#8f9295');
  // pressed onto skin: only a tight contact shadow
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = half * 0.12;
  ctx.shadowOffsetY = half * 0.04;
  ctx.fillStyle = base;
  ctx.fill(p);
  ctx.shadowColor = 'transparent';

  ctx.save();
  ctx.clip(p);
  const x0 = -left - half, x1 = right + half;
  // fine cloth weave: dense threads along the tape, fainter cross threads
  const step = Math.max(1.1, half * 0.075);
  ctx.lineWidth = Math.max(0.4, step * 0.35);
  ctx.strokeStyle = 'rgba(60,62,66,0.16)';
  ctx.beginPath();
  for (let y = -half; y < half; y += step) {
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.beginPath();
  for (let x = x0; x < x1; x += step * 1.4) {
    ctx.moveTo(x, -half);
    ctx.lineTo(x, half);
  }
  ctx.stroke();
  // a few tension folds near the ends: from the top or bottom edge, leaning toward the end; light ridge + dark fold
  for (let i = 0; i < 3; i++) {
    const atRight = rnd() < 0.5, fromTop = rnd() < 0.5;
    const sx = atRight ? right - half * (0.3 + rnd() * 1.4) : -left + half * (0.3 + rnd() * 1.4);
    const sy = fromTop ? -half : half;
    const len = half * (0.6 + rnd() * 0.7), lean = 0.3 + rnd() * 0.6;
    const ex = sx + (atRight ? 1 : -1) * Math.sin(lean) * len, ey = sy + (fromTop ? 1 : -1) * Math.cos(lean) * len;
    const bx = (sx + ex) / 2 + (rnd() - 0.5) * half * 0.2, by = (sy + ey) / 2;
    ctx.lineWidth = Math.max(0.6, half * 0.05);
    for (const [style, off] of [['rgba(255,255,255,0.3)', 0], ['rgba(40,42,46,0.22)', ctx.lineWidth]] as const) {
      ctx.strokeStyle = style;
      ctx.beginPath();
      ctx.moveTo(sx + off, sy);
      ctx.quadraticCurveTo(bx + off, by, ex + off, ey);
      ctx.stroke();
    }
  }
  ctx.restore();

  // thin bright rim, like the slightly lifted edges in real tape
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = 'rgba(235,236,238,0.55)';
  ctx.stroke(p);
  ctx.restore();
}

/** Height margin over the band, so lips poking past the mesh rows stay covered. */
const GROW = 1.1;

/** A strip placed on the face: centred at (cx, cy), rotated by `angle`, ends lifted by `bow`, ends shrunk to `taperL`/`taperR`. */
interface Tape extends Strip {
  cx: number;
  cy: number;
  angle: number;
  bow: number;
  taperL: number;
  taperR: number;
}

/**
 * Reads the strip off the face-mesh band (top/bottom rows, cheek to cheek; index 4 is the centre column):
 * its ends and centre give the length on each side (shorter on the far side of a turned head), how far the
 * ends sit above the centre (the face's own curve and pitch), and how much the band thins toward the cheeks.
 */
function fitTape(top: Pt[], bottom: Pt[], outer: Pt[]): Tape {
  const mid = (i: number) => ({ x: (top[i].x + bottom[i].x) / 2, y: (top[i].y + bottom[i].y) / 2 });
  const height = (i: number) => Math.hypot(bottom[i].x - top[i].x, bottom[i].y - top[i].y);
  const last = top.length - 1;
  const l = mid(0), r = mid(last), c = mid(4);
  const angle = Math.atan2(r.y - l.y, r.x - l.x);
  const ux = Math.cos(angle), uy = Math.sin(angle);
  const along = (c.x - l.x) * ux + (c.y - l.y) * uy;
  const bow = (c.y - l.y) * ux - (c.x - l.x) * uy; // centre below the end-to-end chord => ends rise
  const hc = height(4);
  // never thinner than the outer lip ring needs, measured across the strip from its centre
  let lip = 0;
  for (const p of outer) lip = Math.max(lip, Math.abs((p.y - c.y) * ux - (p.x - c.x) * uy));
  const taper = (i: number) => Math.min(1, Math.max(0.8, height(i) / hc));
  return {
    cx: c.x,
    cy: c.y,
    angle,
    left: along,
    right: Math.hypot(r.x - l.x, r.y - l.y) - along,
    half: Math.max((hc / 2) * GROW, lip * 1.15),
    bow,
    taperL: taper(0),
    taperR: taper(last),
  };
}

/** A face to tape, in display pixels. `mesh` holds x, y, z per landmark (z: smaller = nearer). */
export interface TapeFace {
  top: Pt[];
  bottom: Pt[];
  outer: Pt[];
  inner: Pt[];
  mesh: Float32Array;
  tris: Uint16Array;
  light: number;
  /** cheek brightness 0..1, so tape on a dimly lit face is dimmer too */
  tone: number;
  /** mean colour of the image outside the faces, 0..255 per channel */
  cast: [number, number, number];
}

/** How dark a mesh triangle facing fully away from the light makes the tape (multiply). */
const SHADE = 0.6;
/** How much of that an open mouth darkens the tape stretched over it. */
const DIP = 0.3;
/** Margin around the strip (× half height) for its shadow and torn nicks. */
const PAD = 0.6;

/** How the strip bends at `x` along its axis: the ends lift by the measured bow and thin slightly. */
function bend(t: Tape, x: number) {
  const k = Math.min(1.3, Math.abs(x / (x < 0 ? t.left : t.right))) ** 2; // 0 centre → 1 at the ends
  return { lift: -t.bow * k, s: 1 - (1 - (x < 0 ? t.taperL : t.taperR)) * k };
}

/** An end of the tape closer than this (× half height) to the edge of the face is run on to the edge. */
const SLIVER = 0.35;

/** Convex hull (monotone chain) of the mesh's x, y points: the face's visible silhouette. */
function hull(mesh: Float32Array): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < mesh.length; i += 3) pts.push({ x: mesh[i], y: mesh[i + 1] });
  pts.sort((a, b) => a.x - b.x || a.y - b.y);
  const turn = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (list: Pt[]) => {
    const out: Pt[] = [];
    for (const p of list) {
      while (out.length > 1 && turn(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(pts), ...half(pts.reverse())];
}

/** Distance from (px, py) along the unit direction (dx, dy) to the polygon's boundary; Infinity if it misses. */
function rayHit(poly: Pt[], px: number, py: number, dx: number, dy: number): number {
  let best = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b.x - a.x, ey = b.y - a.y;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const along = ((a.x - px) * ey - (a.y - py) * ex) / den;
    const onEdge = ((a.x - px) * dy - (a.y - py) * dx) / den;
    if (along > 0 && onEdge >= 0 && onEdge <= 1) best = Math.min(best, along);
  }
  return best;
}

/** A finished tape: `layer` belongs at device pixel (x, y) of an overlay drawn at `scale` device px per css px. */
export interface ComposedTape {
  layer: OffscreenCanvas;
  x: number;
  y: number;
  scale: number;
  t: Tape;
}

/**
 * Builds the tape for one face, in a canvas just big enough to hold it:
 * 1. the strip, bent along the band and clipped to the face silhouette so it never sticks out flat past a cheek;
 * 2. a multiply pass from the face mesh itself: each triangle darkens the tape by how far its surface turns away
 *    from the light (photo-side light plus a little from above), blurred by rendering at low resolution, then the
 *    photo's brightness and backdrop colour. Only shading reaches the tape, never skin colour.
 */
export function composeTape(face: TapeFace, seed: number, scale: number): ComposedTape | null {
  const t = fitTape(face.top, face.bottom, face.outer);
  if (t.left < 1 || t.right < 1 || t.half < 1) return null;

  // Where only a sliver of skin would be left between an end of the tape and the edge of the face, run the tape
  // on past the edge; the silhouette mask below then cuts it off there, as if it wrapped round the cheek.
  // (The hull is only a distance estimate here; where it bridges a hollow, the mask still trims to the real edge.)
  const outline = hull(face.mesh);
  for (const side of [-1, 1]) {
    const len = side < 0 ? t.left : t.right;
    const edge = rayHit(outline, t.cx, t.cy, side * Math.cos(t.angle), side * Math.sin(t.angle));
    if (edge < len || edge - len > SLIVER * t.half) continue;
    if (side < 0) t.left = edge + t.half * 0.5;
    else t.right = edge + t.half * 0.5;
  }

  // device-pixel bounds of the bent, rotated strip
  const pad = t.half * PAD;
  const reach = t.half + pad + Math.abs(t.bow) * 1.7;
  const cos = Math.cos(t.angle), sin = Math.sin(t.angle);
  const xs: number[] = [], ys: number[] = [];
  for (const u of [-t.left - pad, t.right + pad]) {
    for (const v of [-reach, reach]) {
      xs.push(t.cx + u * cos - v * sin);
      ys.push(t.cy + u * sin + v * cos);
    }
  }
  const x = Math.floor(Math.min(...xs) * scale) - 2, y = Math.floor(Math.min(...ys) * scale) - 2;
  const W = Math.ceil(Math.max(...xs) * scale) + 2 - x, H = Math.ceil(Math.max(...ys) * scale) + 2 - y;
  /** css px → this canvas, optionally shrunk by k */
  const view = (c: OffscreenCanvasRenderingContext2D, k = 1) => c.setTransform(scale / k, 0, 0, scale / k, -x / k, -y / k);

  // 1. strip, cut to the face's silhouette so it never sticks out flat past a cheek. The silhouette is the union of
  // the mesh's own triangles: its "face oval" ring swings behind the far cheek on a turned head and falls short,
  // and a convex hull would bridge the hollow between nose, lips and chin and spill onto the background.
  const layer = new OffscreenCanvas(W, H);
  const lc = layer.getContext('2d')!;
  view(lc);
  paintStrip(lc, t, seed, scale);
  const m = face.mesh;
  const bx0 = x / scale, bx1 = (x + W) / scale, by0 = y / scale, by1 = (y + H) / scale;
  const mask = new OffscreenCanvas(W, H);
  const mc = mask.getContext('2d')!;
  view(mc);
  mc.lineWidth = 1 / scale; // closes the seams between triangles
  for (let i = 0; i < face.tris.length; i += 3) {
    const a = face.tris[i] * 3, b = face.tris[i + 1] * 3, c = face.tris[i + 2] * 3;
    if (Math.max(m[a], m[b], m[c]) < bx0 || Math.min(m[a], m[b], m[c]) > bx1) continue;
    if (Math.max(m[a + 1], m[b + 1], m[c + 1]) < by0 || Math.min(m[a + 1], m[b + 1], m[c + 1]) > by1) continue;
    // each triangle on its own: one combined path would punch holes where back-facing triangles overlap
    mc.beginPath();
    mc.moveTo(m[a], m[a + 1]);
    mc.lineTo(m[b], m[b + 1]);
    mc.lineTo(m[c], m[c + 1]);
    mc.closePath();
    mc.fill();
    mc.stroke();
  }
  // the mesh has no triangles across an open mouth, which is exactly what the tape has to cover
  mc.beginPath();
  face.outer.forEach((p, i) => mc[i ? 'lineTo' : 'moveTo'](p.x, p.y));
  mc.fill();
  lc.setTransform(1, 0, 0, 1, 0, 0);
  lc.globalCompositeOperation = 'destination-in';
  lc.drawImage(mask, 0, 0);

  // 2. mesh shading at low resolution (upscaling blurs the facets away), masked to the tape, multiplied in.
  // The lips shade the tape like the rest of the face, so their relief shows through it.
  const mouth = Math.hypot(m[291 * 3] - m[61 * 3], m[291 * 3 + 1] - m[61 * 3 + 1]) / 2 || 1; // half width, css px
  const k = Math.max(2, Math.round((mouth * scale) / 8)); // ~8 shading cells per half mouth at any size
  const lo = new OffscreenCanvas(Math.ceil(W / k), Math.ceil(H / k));
  const sc = lo.getContext('2d')!;
  sc.fillStyle = '#fff';
  sc.fillRect(0, 0, lo.width, lo.height);
  view(sc, k);
  sc.lineWidth = (k * 1.2) / scale; // ~1 low-res px, hides seams between triangles
  const len = Math.hypot(face.light * 0.8, 0.5, 1);
  const lx = (face.light * 0.8) / len, ly = -0.5 / len, lz = -1 / len; // toward the light: side, above, in front
  for (let i = 0; i < face.tris.length; i += 3) {
    const a = face.tris[i] * 3, b = face.tris[i + 1] * 3, c = face.tris[i + 2] * 3;
    const cx = (m[a] + m[b] + m[c]) / 3, cy = (m[a + 1] + m[b + 1] + m[c + 1]) / 3;
    if (cx < bx0 || cx > bx1 || cy < by0 || cy > by1) continue; // cannot be under the tape
    const ux = m[b] - m[a], uy = m[b + 1] - m[a + 1], uz = m[b + 2] - m[a + 2];
    const vx = m[c] - m[a], vy = m[c + 1] - m[a + 1], vz = m[c + 2] - m[a + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    if (nz > 0) (nx = -nx), (ny = -ny), (nz = -nz); // face the camera (-z)
    // diffuse relative to a surface facing the camera, so a frontal patch stays untouched
    const lit = Math.min(1, Math.max(0, (nx * lx + ny * ly + nz * lz) / nl) / -lz);
    const g = Math.round(255 * (1 - SHADE * (1 - lit)));
    sc.fillStyle = sc.strokeStyle = `rgb(${g},${g},${g})`;
    sc.beginPath();
    sc.moveTo(m[a], m[a + 1]);
    sc.lineTo(m[b], m[b + 1]);
    sc.lineTo(m[c], m[c + 1]);
    sc.closePath();
    sc.fill();
    sc.stroke();
  }
  // the mesh has no surface across an open mouth; shade the opening as a shallow dip rather than leave it bright
  const dip = Math.round(255 * (1 - SHADE * DIP));
  sc.fillStyle = `rgb(${dip},${dip},${dip})`;
  sc.beginPath();
  face.inner.forEach((p, i) => sc[i ? 'lineTo' : 'moveTo'](p.x, p.y));
  sc.fill();
  const shade = new OffscreenCanvas(W, H);
  const hc = shade.getContext('2d')!;
  hc.imageSmoothingQuality = 'high';
  hc.drawImage(lo, 0, 0, lo.width * k, lo.height * k); // exactly ×k, or the shading drifts off the face
  // blend into the photo: darker on a dimly lit face, and a faint pull toward the backdrop's colour
  const b = Math.min(1, Math.max(0.6, 0.55 + 0.6 * face.tone));
  const peak = Math.max(1, ...face.cast);
  const tint = face.cast.map((c) => Math.round(255 * b * (0.85 + (0.15 * c) / peak)));
  hc.globalCompositeOperation = 'multiply';
  hc.fillStyle = `rgb(${tint.join(',')})`;
  hc.fillRect(0, 0, W, H);
  hc.globalCompositeOperation = 'destination-in';
  hc.drawImage(layer, 0, 0);
  lc.setTransform(1, 0, 0, 1, 0, 0);
  lc.globalCompositeOperation = 'multiply';
  lc.drawImage(shade, 0, 0);
  return { layer, x, y, scale, t };
}

/**
 * Puts a composed tape on the overlay, a hair blurred so it is no crisper than the compressed thumbnail around it.
 * With `progress` < 1 only the first part is revealed, with the roll still being unwound at its leading edge.
 */
export function drawTape(ctx: CanvasRenderingContext2D, tape: ComposedTape, progress = 1): void {
  const { t, scale } = tape;
  const pad = t.half * PAD;
  const start = -t.left - pad;
  const end = start + progress * (t.left + t.right + 2 * pad);
  const axis = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.translate(t.cx, t.cy);
    ctx.rotate(t.angle);
  };
  ctx.save();
  if (progress < 1) {
    axis();
    ctx.beginPath();
    ctx.rect(start - 2, -1e4, end - start + 2, 2e4);
    ctx.clip();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.filter = 'blur(0.5px)';
  ctx.drawImage(tape.layer, tape.x, tape.y);
  ctx.restore();
  if (progress >= 1) return;

  // the roll: a short silver cylinder standing on the leading edge, fading out as it runs off the end
  const { lift, s } = bend(t, end);
  const rw = t.half * 0.45, rh = t.half * s * 1.15;
  ctx.save();
  axis();
  ctx.globalAlpha = Math.min(1, (1 - progress) * 5);
  const g = ctx.createLinearGradient(end - rw / 2, 0, end + rw / 2, 0);
  g.addColorStop(0, '#6f7276');
  g.addColorStop(0.45, '#d9dbdd');
  g.addColorStop(1, '#5d6064');
  ctx.fillStyle = g;
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = t.half * 0.2 * scale;
  ctx.beginPath();
  ctx.roundRect(end - rw / 2, lift - rh, rw, rh * 2, rw / 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders the strip flat offscreen, then copies it in thin vertical slices that follow the band's curve,
 * so tape, weave and creases bend together.
 */
function paintStrip(ctx: OffscreenCanvasRenderingContext2D, t: Tape, seed: number, scale: number): void {
  const { left, right, half } = t;
  const pad = half * PAD;
  const w = left + right + 2 * pad, h = 2 * half + 2 * pad;
  const flat = new OffscreenCanvas(Math.ceil(w * scale), Math.ceil(h * scale));
  const f = flat.getContext('2d')!;
  f.setTransform(scale, 0, 0, scale, (left + pad) * scale, (half + pad) * scale);
  drawFlat(f, t, seed);

  ctx.save();
  ctx.translate(t.cx, t.cy);
  ctx.rotate(t.angle);
  const step = 2 / scale; // 2 device px per slice
  for (let x = -left - pad; x < right + pad; x += step) {
    const { lift, s } = bend(t, x + step / 2);
    ctx.drawImage(flat, (x + left + pad) * scale, 0, step * scale, flat.height, x, lift - (h / 2) * s, step + 0.5 / scale, h * s);
  }
  ctx.restore();
}
