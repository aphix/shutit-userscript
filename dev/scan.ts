// Contact sheet for sanity-checking the tape decision: every face of every listed thumbnail, without and with
// tape, next to its scores. Fill dev/scan.json with `npm run scan:list -- <channel url>...`, then open /dev/scan.html.
import { detectFaces, detectSideFaces, FACE_TRIS, type FaceData, type Pt } from '../src/detector';
import { fetchBytes } from '../src/env';
import { isOpen, openness, settings } from '../src/settings';
import { composeTape, drawTape, hashSeed } from '../src/tape';

const SIZE = 140; // px side of a face crop
const WIDTH = 720; // analyse at the width YouTube serves grid thumbnails

interface Row {
  group: string;
  id: string;
  face: FaceData;
  card: HTMLElement;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const sheet = $('sheet'), status = $('status');
const rows: Row[] = [];

/** A video id, or any image URL. */
const thumbUrl = (item: string) => (/^https?:/.test(item) ? item : `https://i.ytimg.com/vi/${item}/hq720.jpg`);

function canvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  return [c, c.getContext('2d')!];
}

function addFace(group: string, id: string, bmp: ImageBitmap, face: FaceData, index: number) {
  // a square around the face, 1.7× its larger side
  const { x0, y0, x1, y1 } = face.box;
  const side = Math.max(x1 - x0, y1 - y0) * 1.7;
  const sx = (x0 + x1) / 2 - side / 2, sy = (y0 + y1) / 2 - side / 2, k = SIZE / side;
  const map = (p: Pt): Pt => ({ x: (p.x - sx) * k, y: (p.y - sy) * k });

  const [plain, pc] = canvas();
  pc.drawImage(bmp, sx, sy, side, side, 0, 0, SIZE, SIZE);
  const [taped, tc] = canvas();
  tc.drawImage(plain, 0, 0);
  const mesh = new Float32Array(face.mesh.length);
  for (let i = 0; i < mesh.length; i += 3) {
    mesh[i] = (face.mesh[i] - sx) * k;
    mesh[i + 1] = (face.mesh[i + 1] - sy) * k;
    mesh[i + 2] = face.mesh[i + 2] * k;
  }
  const tape = composeTape(
    {
      top: face.top.map(map),
      bottom: face.bottom.map(map),
      outer: face.outer.map(map),
      inner: face.inner.map(map),
      mesh,
      tris: FACE_TRIS,
      light: face.light,
      tone: face.tone,
      cast: face.cast,
    },
    hashSeed(id) + index,
    1,
  );
  if (tape) drawTape(tc, tape);

  const card = document.createElement('div');
  card.className = 'card';
  const link = document.createElement('a');
  link.href = /^https?:/.test(id) ? id : `https://www.youtube.com/watch?v=${id}`;
  link.target = '_blank';
  link.textContent = `${group} · ${/^https?:/.test(id) ? 'image' : id}`;
  const scores = document.createElement('div');
  scores.className = 'scores';
  card.append(plain, taped, scores, link);
  sheet.append(card);
  rows.push({ group, id, face, card });
}

function refresh() {
  const near = ($('near') as HTMLInputElement).checked;
  let tapedCount = 0;
  for (const r of rows) {
    const o = openness(r.face), open = isOpen(r.face);
    if (open) tapedCount++;
    r.card.classList.toggle('tape', open);
    r.card.style.order = String(Math.round((1 - o) * 1000)); // most open first
    r.card.hidden = near && Math.abs(o - settings.threshold) > 0.1;
    const f = r.face;
    r.card.querySelector('.scores')!.textContent =
      `${open ? 'TAPE' : 'no'}  open ${o.toFixed(2)}\njaw ${f.jaw.toFixed(2)} gap ${f.gap.toFixed(2)} smile ${f.smile.toFixed(2)}\nfrown ${f.frown.toFixed(2)} brows ${f.brows.toFixed(2)} blink ${f.blink.toFixed(2)}`;
  }
  $('count').textContent = `${tapedCount} of ${rows.length} faces taped`;
}

for (const key of ['threshold', 'minGap'] as const) {
  const input = $(key) as HTMLInputElement;
  input.value = String(settings[key]);
  input.oninput = () => {
    settings[key] = Number(input.value); // this page only; nothing is saved
    refresh();
  };
}
$('near').onchange = refresh;

const lists: Record<string, string[]> = await (await fetch('./scan.json')).json();
const todo = Object.entries(lists).flatMap(([group, items]) => items.map((item) => [group, item] as const));
let done = 0, failed = 0;
for (const [group, item] of todo) {
  status.textContent = `${done}/${todo.length} thumbnails…`;
  try {
    let bmp = await createImageBitmap(new Blob([(await fetchBytes(thumbUrl(item))) as BlobPart]));
    if (bmp.width > WIDTH) {
      const big = bmp;
      bmp = await createImageBitmap(big, { resizeWidth: WIDTH, resizeQuality: 'high' });
      big.close();
    }
    const faces = await detectSideFaces(bmp, settings.delegate, await detectFaces(bmp, settings.delegate));
    faces.forEach((f, i) => addFace(group, item, bmp, f, i));
    bmp.close();
  } catch (e) {
    failed++;
    console.warn('scan: skipped', item, e);
  }
  done++;
  if (done % 5 === 0) refresh();
}
refresh();
status.textContent = `${done} thumbnails${failed ? `, ${failed} failed (see console)` : ''}`;
// for poking at the numbers from the console
Object.assign(window, {
  scanRows: rows.map(({ group, id, face: f }) => ({
    group,
    id,
    x: Math.round((f.box.x0 + f.box.x1) / 2),
    jaw: f.jaw,
    gap: f.gap,
    smile: f.smile,
    frown: f.frown,
    blink: f.blink,
    brows: f.brows,
    openness: openness(f),
  })),
});
