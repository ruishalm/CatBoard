'use strict';
/* CatBoard: offline depois da primeira visita servida por http(s).
   HTML/config/cat-voxels usam network-first pra refletir deploys imediatamente. */
const CACHE = 'catboard-v28';
const ARQUIVOS = [
  './',
  './index.html',
  './como-jogar/',
  './como-jogar/index.html',
  './how-to-play/',
  './how-to-play/index.html',
  './i18n.js',
  './cat-voxels.js',
  './manifest.webmanifest',
  './firebase-config.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(chaves => Promise.all(chaves.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/__/')) return;

  const ehDocumento = e.request.mode === 'navigate'
    || url.pathname.endsWith('/')
    || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('/cat-voxels.js')
    || url.pathname.endsWith('/i18n.js')
    || url.pathname.endsWith('/firebase-config.js');

  if (ehDocumento) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then(resposta => {
          if (resposta && resposta.ok) {
            const copia = resposta.clone();
            caches.open(CACHE).then(c => c.put(e.request, copia));
          }
          return resposta;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true })
          .then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(cached => cached || fetch(e.request)
      .then(resposta => {
        if (resposta && resposta.ok) {
          const copia = resposta.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
        }
        return resposta;
      })
      .catch(() => caches.match('./index.html')))
  );
});
