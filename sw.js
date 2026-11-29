// Instalace stahuje soubory s cache:'reload' (vždy čerstvé, ne z mezipaměti prohlížeče), jinak by se nová verze mohla zaseknout na staré.
const V='silovy-v7',F=["./", "index.html", "app.js", "sync.js", "tw.css", "style.css", "fonts.css", "react.production.min.js", "react-dom.production.min.js", "manifest.webmanifest", "icons/icon-maskable-512.png", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/icon-512.png", "fonts/barlow-condensed-latin-800-normal.woff2", "fonts/barlow-condensed-latin-ext-800-normal.woff2", "fonts/barlow-latin-ext-400-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-latin-ext-600-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-condensed-latin-ext-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;                       // dotazy na Google tabulku SW nezachytává
 if(u.pathname.endsWith('/config.js')||u.pathname.includes('/data/')){                 // konfigurace a data: vždy čerstvé, offline z cache
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
