const C="nileactuary-v3";
const CDN="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
const FILES=["./","./index.html","./manifest.webmanifest","./logo.png","./mark.png","./mark-t.png","./ly-navy.png","./ly-blue.png","./ly-red.png","./ly-gold.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES).then(()=>fetch(CDN,{mode:"no-cors"}).then(r=>c.put(CDN,r)).catch(()=>{}))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.url===CDN){e.respondWith(caches.match(CDN).then(h=>h||fetch(e.request)));return}
  if(new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>hit);
    return hit||net;
  }));
});
