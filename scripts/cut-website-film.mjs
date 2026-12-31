// Cuts the clips in docs/marketing/film-source into the still frames of the website's story, with Chrome and no other tool.
// After a change of clips or times, copy the printed counts and crops to labOS-web's film-parts.ts.
// Usage (repo root): node scripts/cut-website-film.mjs
import { createReadStream, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { openChrome } from './lib/headless-chrome.mjs';

const root = join(import.meta.dirname, '..');
const out = join(root, 'labOS-web/public/story');
const every = (from, to, perSecond) => { const n = Math.round((to - from) * perSecond); return Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n); };

// The clips are 3840 x 2160. Crops are x, y, width and height counted as if a clip were 1920 x 1080.
const PARTS = [
  { clip: '6290533', times: every(6.2, 14.4, 10), wide: [0, 0, 1920, 1080], tall: [380, 0, 1000, 1080] },
  { clip: '6290525', times: every(13.4, 22.8, 5), wide: [600, 200, 1220, 686], tall: [1040, 0, 720, 1080] },
  { clip: '6290542', times: [...every(5.7, 6.3, 8), ...every(6.34, 7.24, 25)], wide: [480, 0, 1380, 776], tall: [810, 0, 720, 1080] },
];
const SIZES = { wide: [1920, 1080, 0.8], tall: [960, 1296, 0.76] };

const server = createServer((request, response) => {
  const file = /^\/(\d+)\.mp4$/.exec(request.url);
  if (!file) return response.writeHead(200, { 'content-type': 'text/html' }).end('<!doctype html>');
  const path = join(root, 'docs/marketing/film-source', `${file[1]}.mp4`), { size } = statSync(path);
  const [, start = 0, end = size - 1] = /bytes=(\d+)-(\d+)?/.exec(request.headers.range ?? '') ?? [];
  response.writeHead(206, { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
  createReadStream(path, { start: +start, end: +end }).pipe(response);
}).listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const site = `http://127.0.0.1:${server.address().port}`;

const { send, run, until, close } = await openChrome();
await send('Page.navigate', { url: site });
await until(`location.origin === '${site}' && document.readyState === 'complete'`);

for (const size of Object.keys(SIZES)) { rmSync(join(out, size), { recursive: true, force: true }); mkdirSync(join(out, size), { recursive: true }); }
const save = (name, dataUrl) => writeFileSync(join(out, name), Buffer.from(dataUrl.split(',')[1], 'base64'));
const draw = ([width, height, quality], crop) => run(`(() => {
  const canvas = Object.assign(document.createElement('canvas'), { width: ${width}, height: ${height} }), context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high'; const times = video.videoWidth / 1920;
  context.drawImage(video, ...[${crop}].map((pixels) => pixels * times), 0, 0, ${width}, ${height});
  return canvas.toDataURL('image/webp', ${quality});
})()`);

let first = 0;
for (const { clip, times, ...crops } of PARTS) {
  await run(`(async () => { window.video = Object.assign(document.createElement('video'), { muted: true, src: '${site}/${clip}.mp4' }); await new Promise((resolve) => { video.onloadeddata = resolve; }); })()`);
  for (const [index, time] of times.entries()) {
    await run(`new Promise((resolve) => { video.onseeked = resolve; video.currentTime = ${time + 0.001}; }).then(() => null)`);
    // The first picture, in true proportions, stands on the page until the film has loaded.
    if (first + index === 0) { save('poster-wide.webp', await draw([1920, 1080, 0.88], crops.wide)); save('poster-tall.webp', await draw([1200, 1296, 0.88], crops.tall)); }
    for (const size in SIZES) save(`${size}/${String(first + index).padStart(3, '0')}.webp`, await draw(SIZES[size], crops[size]));
  }
  console.log({ first, last: first + times.length - 1, ...crops });
  first += times.length;
}
await close();
server.close();
