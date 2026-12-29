// Офлайн-кэш: приложение открывается без интернета после первого запуска.
const PREFIX='dnd-list-app-', V=PREFIX+'v80-ui002-s13-list2';
importScripts('portraits/map.js');
const FILES=['portraits/map.js',...self.portraitMap.files.map(n=>'portraits/'+n),'./','index.html','spells.json','spells-phb.json','creatures.json','levelup.js','rules.js','summons.js','edit.js','create.js','info.js','ref.js','prof.js','abil.js','icons.js','dsu.js','dsu.json','catalog.js','avatar.js','cat/items.json','cat/gear.json','cat/best.json','cat/spells.json','cat/r4.json','cat/phb.json','cat/subs_dsu.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==V).map(x=>caches.delete(x)))));self.clients.claim();});
// Сначала сеть (чтобы обновления приходили сразу), без сети — из кэша.
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok&&new URL(e.request.url).origin===location.origin){ const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); } return r; }).catch(()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})))); });
