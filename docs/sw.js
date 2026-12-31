const version='chipprep-4'
const assets=['./','./index.html','./app.js','./chapters.js','./labs.js','./tracks.js','./practice.js','./workbench.js','./data.js','./career.js','./icons.js','./style.css','./chip.svg','./logo.svg','./manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('chipprep-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 u.search='';u.hash=''
 e.respondWith(caches.open(version).then(async c=>(await c.match(u.href))||fetch(e.request)))
})
