/* OPEN CITY - service worker (PWA). Muda VERSAO a cada entrega para renovar o cache. */
const VERSAO='opencity-v6.28';
const ARQ=['./','index.html','manifest.json','img/logo.png','img/capa.jpg','img/icon-192.png','img/icon-512.png','img/icon-maskable-512.png','img/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>Promise.all(ARQ.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSAO).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const pag=r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('sw.js');
  if(pag){/* página: rede primeiro (pega atualização), cache se estiver offline */
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(VERSAO).then(h=>h.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else{/* imagens e resto: cache primeiro */
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(VERSAO).then(h=>h.put(r,c))}return x})));
  }
});
