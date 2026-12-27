// Tworzy sw.js (lista plików offline z sumą kontrolną) i dist/sesja.html (całość w jednym pliku).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const K = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), cz = p => fs.readFileSync(path.join(K, p));
const pliki = ['index.html', 'manifest.webmanifest', 'ikona.svg', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png', 'css/app.css', 'vendor/katex/katex.min.css', 'vendor/katex/katex.min.js',
  'vendor/lexend/lexend-latin-wght-normal.woff2', 'vendor/lexend/lexend-latin-ext-wght-normal.woff2',
  ...['js', 'data', 'vendor/katex/fonts'].flatMap(d => fs.readdirSync(path.join(K, d)).sort().map(f => `${d}/${f}`))];
const h = crypto.createHash('sha256'); pliki.forEach(p => h.update(p).update(cz(p)));
fs.writeFileSync(path.join(K, 'sw.js'), `// Plik generowany przez tools/buduj.mjs
const C = 'sesja-${h.digest('hex').slice(0, 12)}', P = ${JSON.stringify(['./', ...pliki])};
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(P)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sesja-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
`);
let html = cz('index.html').toString();
const css = p => cz(p).toString().replace(/url\(fonts\/([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${cz('vendor/katex/fonts/' + f).toString('base64')})`)
  .replace(/url\(\.\.\/(vendor\/lexend\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${cz(f).toString('base64')})`);
html = html.replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>\n/g, '').replace(/<link rel="icon"[^>]*>/, () => `<link rel="icon" href="data:image/svg+xml;base64,${cz('ikona.svg').toString('base64')}">`)
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, p) => `<style>${css(p)}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, p) => `<script>${cz(p).toString().replace(/<\/script/g, '<\\/script')}</script>`)
  .replace('<script>', () => '<script>window.JEDEN_PLIK=true</script>\n<script>');
fs.mkdirSync(path.join(K, 'dist'), { recursive: true }); fs.writeFileSync(path.join(K, 'dist/sesja.html'), html);
console.log(`sw.js: ${pliki.length} plików; dist/sesja.html: ${Math.round(html.length / 1024)} kB`);
