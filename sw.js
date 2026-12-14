const C='mushaf120-shell-6',D='mushaf120-data-1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const DATA=['quran.pdf','verses2.json','texts.json','heads.json','memo.json','quran.ttf','pdf.min.mjs','pdf.worker.min.mjs'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C);await c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})));
  const d=await caches.open(D);
  for(const u of DATA){try{if(await d.match(u))continue;const r=await caches.match(u)||await fetch(u);if(r.status==200)await d.put(u,r)}catch{}}
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mushaf120')&&n!==C&&n!==D).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
  const data=DATA.some(u=>q.url.endsWith('/'+u));
  e.respondWith((async()=>{
    const c=await caches.open(data?D:C),hit=await c.match(q,{ignoreSearch:true});
    if(data&&hit)return hit;
    try{const r=await fetch(q,hit?{signal:AbortSignal.timeout(4000)}:undefined);if(r.status==200)await c.put(q,r.clone()).catch(()=>{});return r.ok||!hit?r:hit}
    catch(err){if(hit)return hit;throw err}
  })())});
