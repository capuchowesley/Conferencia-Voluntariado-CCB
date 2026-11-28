// Service worker do app "Conferência de Livros - CCB"
// Objetivo: abrir e funcionar sem internet depois da primeira visita com internet.
// IMPORTANTE: ao publicar uma nova versão do app, mude VERSION (ex.: ccb-v4) para renovar o cache.
const VERSION = 'ccb-v3';

// Arquivos do próprio app
const SHELL = [
  './', 'index.html', 'manifest.json',
  'icon-72x72.png', 'icon-96x96.png', 'icon-128x128.png', 'icon-144x144.png',
  'icon-152x152.png', 'icon-192x192.png', 'icon-384x384.png', 'icon-512x512.png',
  'favicon-16x16.png', 'favicon-32x32.png'
];

// Bibliotecas externas usadas pelo app (PDF, gráfico e fontes)
const EXTERNOS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.allSettled([
      ...SHELL.map(u => cache.add(u)),
      // no-cors devolve resposta "opaca"; cache.put aceita, cache.add não
      ...EXTERNOS.map(u => fetch(new Request(u, { mode: 'no-cors' })).then(r => cache.put(u, r)))
    ]);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter(n => n !== VERSION).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (url.origin === self.location.origin) {
    // Arquivos do app: tenta a rede primeiro (pega atualizações) e cai no cache se estiver offline
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        const guardado = await cache.match(req, { ignoreSearch: true });
        if (guardado) return guardado;
        if (req.mode === 'navigate') {
          const inicio = (await cache.match('index.html')) || (await cache.match('./'));
          if (inicio) return inicio;
        }
        throw e;
      }
    })());
    return;
  }

  // Bibliotecas e fontes externas: usa o que está guardado; se não houver, busca e guarda
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const guardado = await cache.match(req);
    if (guardado) return guardado;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
