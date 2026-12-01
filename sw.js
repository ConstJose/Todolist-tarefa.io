// Mude a versão sempre que alterar os arquivos, para atualizar o cache
const CACHE = 'todo-v1';
const ARQUIVOS = [
  './', './index.html', './style.css', './app.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(nomes => Promise.all(
      nomes.filter(n => n !== CACHE).map(n => caches.delete(n))
    ))
  );
  self.clients.claim();
});

// Tenta o cache primeiro; se não tiver, busca na rede
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
