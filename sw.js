// Service worker — PDJ & Hygiène AABD
// Changer CACHE à chaque publication pour forcer la mise à jour des fichiers.
// Le stockage de cache est partagé par TOUTE l'origine pdj-aabd.github.io, qui héberge
// aussi l'app Terrain (/terrain-aabd/). On ne supprime donc que NOS propres caches :
// un filtre aveugle effacerait le cache hors ligne de l'autre app.
const PREFIXE = 'aabd-pdj-';
const CACHE = PREFIXE + 'v1.12.1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './guide/index.html', './guide/contenu.js', './guide/media/liste.js', './guide/manifest.webmanifest', './guide/icone-192.png', './guide/icone-512.png'];
// Photos et vidéos du guide : rangées à part par le guide lui-même (20 Mo), gardées d'une version à l'autre.
const CACHE_MEDIA = 'pdj-guide-media';

self.addEventListener('install', e => {
  // cache:'reload' : on télécharge les fichiers neufs, pas ceux gardés en mémoire par le navigateur
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // les envois vers le relais Apps Script ne passent jamais par le cache
  const url = new URL(req.url);
  // Générateur de QR code (cdnjs) : gardé en cache après le 1er usage
  if (url.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (/\/guide\/media\/.+\.(jpg|mp4)$/.test(url.pathname)) {
    e.respondWith(caches.open(CACHE_MEDIA).then(c => c.match(req.url)).then(hit => hit || fetch(req)));
    return;
  }
  // Guide photo : la copie gardée sur l'appareil s'ouvre tout de suite, même avec un Wi-Fi faible.
  // Page, textes et liste des photos sont remplacés d'un bloc quand CACHE change (jamais un mélange de deux versions).
  if (req.mode === 'navigate' && /\/guide\/(index\.html)?$/.test(url.pathname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match('./guide/index.html')).then(hit => hit || fetch(req)));
    return;
  }
  if (req.mode === 'navigate') {
    const page = './index.html';
    // Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
    // cache:'no-cache' : on ignore la mémoire du navigateur (GitHub Pages la garde 10 min) pour voir la nouvelle version tout de suite.
    const reseau = fetch(req, { cache: 'no-cache' }).then(r => {
      // Seulement une vraie page : un fichier ouvert dans l'onglet ne doit jamais remplacer l'app gardée hors ligne
      if (r.ok && (r.headers.get('content-type') || '').includes('text/html')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(page, copy)).catch(() => {}); }
      return r;
    });
    const gardee = () => caches.match(page);
    e.respondWith(new Promise((ok, non) => {
      // Wi-Fi qui rame : après 4 secondes, on ouvre la page gardée sur l'appareil
      const attente = setTimeout(() => gardee().then(c => { if (c) ok(c); }), 4000);
      reseau.then(r => { clearTimeout(attente); return r.status >= 500 ? gardee().then(c => ok(c || r)) : ok(r); })
        .catch(err => { clearTimeout(attente); gardee().then(c => c ? ok(c) : non(err), non); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
