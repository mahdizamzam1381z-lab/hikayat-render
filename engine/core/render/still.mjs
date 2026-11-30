// Still renderer for دهاء التاريخ films (rewrite of the vendored lemo-opuscar still.mjs, same CLI).
// usage: node core/render/still.mjs <filmDir> [--size 1080x1920] [--out dir] [--prefix t_] [--pages N] <t1> <t2> ...
// Serves  /            -> <filmDir>/index.html
//         /core/...    -> engine/core/...
//         /@film/...   -> <filmDir>/...
// For each time t it calls window.render(t) and writes <out>/<prefix><t>.jpg (the canvas, JPEG q=0.95).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const film = path.resolve(args.shift());
let size = '1080x1920', out = path.join(film, 'stills'), prefix = 't_', pages = 1;
const times = [];
while (args.length) {
  const a = args.shift();
  if (a === '--size') size = args.shift();
  else if (a === '--out') out = path.resolve(args.shift());
  else if (a === '--prefix') prefix = args.shift();
  else if (a === '--pages') pages = Math.max(1, parseInt(args.shift(), 10));
  else times.push(a);
}
const [W, H] = size.split('x').map(Number);
fs.mkdirSync(out, { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f;
  if (u === '/' || u === '/index.html') f = path.join(film, 'index.html');
  else if (u.startsWith('/core/')) f = path.join(ENGINE, u);
  else if (u.startsWith('/@film/')) f = path.join(film, u.slice(7));
  else f = path.join(film, u);
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(d);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const exe = process.env.PLAYWRIGHT_CHROME || undefined;
const browser = await chromium.launch({ executablePath: exe, args: ['--disable-gpu', '--font-render-hinting=none'] });
async function worker(list) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('pageerror', e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  for (const t of list) {
    const b64 = await page.evaluate(tt => { window.render(tt); return document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1]; }, parseFloat(t));
    fs.writeFileSync(path.join(out, `${prefix}${t}.jpg`), Buffer.from(b64, 'base64'));
  }
  await page.close();
}
const chunks = Array.from({ length: pages }, (_, k) => times.filter((_, i) => i % pages === k));
await Promise.all(chunks.filter(c => c.length).map(worker));
await browser.close(); server.close();
console.log(`stills: ${times.length} -> ${out}`);
