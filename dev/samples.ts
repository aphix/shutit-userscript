/// <reference types="vite/client" />
// Shows whatever images are in samples/ (optional, not in the repo), so src/main.ts can run on them:
// open-* should get tape, control-* should not, anything else is just shown. ?width=720 shows them large.
const files = import.meta.glob<string>('../samples/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
const width = Number(new URLSearchParams(location.search).get('width')) || 360;

for (const path of Object.keys(files).sort()) {
  const name = path.split('/').pop()!;
  const img = document.createElement('img');
  img.src = files[path];
  img.style.width = width + 'px';
  const caption = document.createElement('figcaption');
  caption.textContent = name;
  const figure = document.createElement('figure');
  figure.append(img, caption);
  const group = name.startsWith('open-') ? 'open' : name.startsWith('control-') ? 'control' : 'other';
  document.getElementById(group)!.append(figure);
}
document.getElementById('empty')!.hidden = Object.keys(files).length > 0;
