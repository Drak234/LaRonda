// La Ronda · la app se guarda entera en el móvil: abre al momento y funciona sin cobertura.
// VERSION la pone scripts/version.mjs cada vez que cambia algo.
const VERSION = '980772cd2b';
const SHELL = 'ronda-app-' + VERSION, MEDIA = 'ronda-media-v1';
const CORE = ['./', 'css/app.css?v=' + VERSION, 'js/app.js?v=' + VERSION, 'js/ciudad.js?v=' + VERSION, 'config.js', 'vendor/firebase-app-compat.js', 'vendor/firebase-firestore-compat.js', 'manifest.webmanifest', 'icon-192.png'];
const FONTS = ['anton', 'bricolage', 'bagel', 'jet5', 'jet7', 'caveat', 'gloock', 'pop400', 'pop600', 'pop700', 'marker', 'anybody', 'instrument'].map(f => `fonts/${f}.woff2`).concat('snap/logo.webp', 'snap/ciudad.webp', 'portadas/bar.webp', 'portadas/disco.webp', 'portadas/resto.webp', 'portadas/bar-m.webp', 'portadas/disco-m.webp', ...['cerveza', 'copa', 'chupito', 'tinto', 'vino', 'otros'].map(k => `bebidas/${k}.webp`), ...['jarras', 'chupitin', 'tinta', 'cubata', 'resaca', 'limon', 'pulpo', 'cubito', 'botellin', 'muerto', 'domingo', 'tintin'].map(k => `caretos/${k}.webp`), ...[0, 1, 2, 3, 4, 5, 6, 7].map(n => `niveles/${n}.webp`), ...['agua', 'bar', 'disco', 'resto', 'casa', 'corona', 'luna', 'reloj'].map(k => `iconos/${k}.webp`));

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(SHELL);
  await c.addAll(CORE.map(u => new Request(u, {cache:'reload'})));       // o entra la versión completa, o ninguna
  const m = await caches.open(MEDIA);
  await Promise.all(FONTS.map(async u => { if (!(await m.match(u))) await m.add(u).catch(() => {}); }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== SHELL && k !== MEDIA) await caches.delete(k);
  await self.clients.claim();
})()));

const timeout = ms => new Promise((_, no) => setTimeout(() => no(new Error('lento')), ms));
async function keep(name, req, res){ if (res && res.ok && res.type !== 'opaque'){ const c = await caches.open(name); await c.put(req, res.clone()); } return res; }

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url), base = new URL('./', self.location).pathname;
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(base)) return;
  const path = url.pathname.slice(base.length);
  if (path.startsWith('amigo-invisible')) return;                         // otra página, no es la app
  // abrir la app: lo último de la red si responde rápido; si el bar es un búnker, lo guardado
  if (req.mode === 'navigate'){
    e.respondWith((async () => {
      const saved = await (await caches.open(SHELL)).match('./');
      try { return await (saved ? Promise.race([fetch(req, {cache:'no-cache'}), timeout(2500)]) : fetch(req)); }
      catch(err){ if (saved) return saved; throw err; }
    })()); return;
  }
  // sobres de cromos: siempre lo nuevo si hay red
  if (path === 'cartas/manifest.json'){
    e.respondWith(Promise.race([fetch(req, {cache:'no-cache'}), timeout(6000)]).then(r => keep(MEDIA, path, r)).catch(async () => (await caches.match(path)) || Response.error())); return;
  }
  // ilustraciones: al momento la guardada y, por detrás, se comprueba si han cambiado
  if (path.startsWith('cartas/')){
    e.respondWith((async () => { const hit = await caches.match(req); const net = fetch(req, {cache:'no-cache'}).then(r => keep(MEDIA, req, r)).catch(() => null); if (hit){ e.waitUntil(net); return hit; } return (await net) || Response.error(); })()); return;
  }
  // lo demás (código con versión, letras, librerías): de la caché
  e.respondWith((async () => (await caches.match(req)) || keep(/^(fonts|vendor|icon|slots|snap)/.test(path) ? MEDIA : SHELL, req, await fetch(req)))());
});
