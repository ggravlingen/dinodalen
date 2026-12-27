/* Dinodalen offline: sidan, ikonerna och alla Bippos röstfiler sparas i webbläsaren.
   Sidan och voice/manifest.json hämtas från nätet först (förbi webbläsarens cache), så att en ny version syns direkt när man är uppkopplad.
   Röstfiler, ikoner och typsnitt tas från cachen först.
   Spelar du in röstfiler igen under samma namn, höj CACHE-numret så att de gamla byts ut. */
const CACHE='dinodalen-11';
const CORE=['./','manifest.webmanifest','voice/manifest.json','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/icon-32.png','icons/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(
  fetch('voice/manifest.json').then(r=>r.json()).then(m=>[...new Set(Object.values(m))].map(f=>'voice/'+f))
   .then(voice=>caches.open(CACHE).then(c=>c.addAll([...CORE,...voice])))
   .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 const page=r.mode=='navigate'||(u.origin==location.origin&&/\/(index\.html)?$/.test(u.pathname));
 const man=u.origin==location.origin&&u.pathname.endsWith('/voice/manifest.json');
 if(page||man){
  // sidan och replikernas manifest: nätet först, cachen om man är offline
  const key=page?'./':'voice/manifest.json';
  // GitHubs servrar sparar ./ och index.html var för sig. Hämta alltid index.html, samma som versionskollen läser,
  // annars kan kollen se en ny version medan omladdningen ger den gamla.
  e.respondWith(fetch(page?'index.html':r.url,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(key,c))}return res}).catch(()=>u.searchParams.has('v')?new Response(null,{status:204}):caches.match(key)));return} // versionskollen (?v=) får ett tomt svar när nätet saknas, så att den inte tror att den sparade sidan är den senaste
 if(u.origin==location.origin||u.host=='fonts.googleapis.com'||u.host=='fonts.gstatic.com'){
  // allt annat: cachen först, annars nätet (och spara det)
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))}
});
