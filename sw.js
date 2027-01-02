/* Poche : fonctionne hors ligne. Changer VERSION à chaque mise à jour publiée. */
const VERSION='poche-v3.57.2';
const SHELL=['./','index.html','assets.js','sync.js','genres.js','manifest.webmanifest','js/mascotte.js','js/theorie.js','css/mascotte.css','css/theme-banque.css','icons/icon.svg','fonts/ibm-plex-sans-latin-400-normal.woff2','fonts/ibm-plex-sans-latin-600-normal.woff2','fonts/ibm-plex-sans-latin-700-normal.woff2','fonts/ibm-plex-mono-latin-400-normal.woff2','fonts/ibm-plex-mono-latin-600-normal.woff2','fonts/syne-latin-700-normal.woff2','icons/icon-192.png','icons/icon-512.png','img/op1/cluster.svg','img/op1/digital.svg','img/op1/string.svg','img/op1/pulse.svg','img/op1/fm.svg','img/op1/phase.svg','img/op1/drwave.svg','img/op1/dbox.svg','img/op1/dsynth.svg','img/op1/voltage.svg','img/op1/dna.svg','img/op1/dsamp.svg','img/op1/ssamp.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  /* page : réseau d'abord (mises à jour), cache si hors ligne. Le reste : cache d'abord. */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})));
});
