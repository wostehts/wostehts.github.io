/* Seite immer frisch aus dem Netz, ohne Empfang (oder nach 4 Sekunden Warten) die zuletzt geladene. Datenbank und APK laufen hier nicht durch. */
const C='navi-web-1',FEST=/\.(woff2|png|webmanifest)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-semi-condensed-latin-600-normal.woff2", "barlow-semi-condensed-latin-700-normal.woff2"].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('navi-web-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){if(!/\/(index\.html)?$/.test(u.pathname))return;
    const netz=fetch('./',{cache:'no-cache'}).then(async a=>{if(a.ok)await(await caches.open(C)).put('./',a.clone());return a});
    const alt=()=>caches.match('./');e.waitUntil(netz.catch(()=>{}));
    e.respondWith((async()=>{const a=await Promise.race([netz.catch(()=>null),new Promise(r=>setTimeout(r,4000))]);return a?.ok?a:await alt()||netz})())}
  else if(FEST.test(u.pathname))e.respondWith(caches.match(q).then(a=>a||fetch(q)))});
