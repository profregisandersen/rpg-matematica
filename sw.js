/* Lendas do Infinito · service worker
   Sempre busca a versão nova na internet (o jogo é online).
   Só guarda uma cópia da página para abrir mesmo se a conexão cair no meio. */
const CACHE = 'lendas-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.mode !== 'navigate') return;   // o resto (servidor, fontes) vai direto para a internet
  e.respondWith(
    fetch(r).then(resp => { const c = resp.clone(); caches.open(CACHE).then(k => k.put('./', c)); return resp; })
      .catch(() => caches.match('./'))
  );
});
