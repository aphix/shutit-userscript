// Fills dev/scan.json with the video ids shown on YouTube pages, for the contact sheet at /dev/scan.html.
//   npm run scan:list -- https://www.youtube.com/@thejimmydoreshow/videos https://www.youtube.com/@vampirechicken/videos
// Each page becomes a group named after its path. Bare video ids or image URLs go into the group "extra".
// A page only lists its first ~30 videos (what YouTube puts in the initial HTML). Add --reset to start afresh.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../dev/scan.json', import.meta.url);
const args = process.argv.slice(2);
const reset = args.includes('--reset');
const lists = !reset && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};

for (const arg of args.filter((a) => a !== '--reset')) {
  if (!/^https?:\/\/(www\.)?youtube\.com\//.test(arg)) {
    (lists.extra ??= []).push(arg);
    continue;
  }
  const res = await fetch(arg, {
    headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36', 'accept-language': 'en-US' },
  });
  if (!res.ok) {
    console.error(`${arg}: HTTP ${res.status}`);
    continue;
  }
  const ids = [...new Set([...(await res.text()).matchAll(/"videoId":"([\w-]{11})"/g)].map((m) => m[1]))];
  const group = new URL(arg).pathname.replace(/^\/@?|\/videos$/g, '') || 'home';
  lists[group] = [...new Set([...(lists[group] ?? []), ...ids])];
  console.log(`${group}: ${ids.length} videos`);
}

writeFileSync(file, JSON.stringify(lists, null, 1) + '\n');
console.log(`wrote ${Object.values(lists).flat().length} thumbnails to dev/scan.json; run "npm run dev" and open /dev/scan.html`);
