"use strict";
const CACHE_NAME="ai-teacher96-v106";
const CACHE_FILES=["./","index.html","parent.html","lessons.html","scan.html","tests.html","library.html","welcome.html","pilot.html","context-reader.html","login.html","signup.html","auth.js?v=105","auth96.js?v=102","msr96.js?v=102","theme.css?v=102","welcome-signin.js?v=105","source-line.js?v=102","books.js?v=102","parent-scan.js?v=102","parent-key.js?v=102","parent-drive.js?v=102","offline-books.js?v=102","app.js?v=102","pilot.js?v=102","context-reader.js?v=103","subjects.js?v=102","rag.js?v=102","teacher-video.js?v=102","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const assetUrls=new Set(CACHE_FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(CACHE_FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x.startsWith("ai-teacher96-")&&x!==CACHE_NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  // Never cache personal/API/cross-origin responses: app shell only.
  const cacheable=assetUrls.has(url.href)&&!e.request.headers.has("Authorization");
  if(!cacheable)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(cacheable&&r.ok&&!r.redirected){const c=r.clone();caches.open(CACHE_NAME).then(cache=>cache.put(e.request,c)).catch(()=>{})}
    return r;
  }).catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==="navigate"?caches.match("welcome.html"):Response.error()))));
});
