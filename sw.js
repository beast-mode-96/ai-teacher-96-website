"use strict";
const CACHE_NAME="ai-teacher96-v71";
const CACHE_FILES=["./","index.html","parent.html","lessons.html","scan.html","tests.html","library.html","welcome.html","login.html","signup.html","auth.js?v=71","auth96.js?v=71","msr96.js?v=71","theme.css?v=71","welcome-signin.js?v=71","source-line.js?v=71","books.js?v=71","parent-scan.js?v=71","parent-key.js?v=71","parent-drive.js?v=71","app.js?v=71","subjects.js?v=71","rag.js?v=71","teacher-video.js?v=71","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const STATIC=/\.(?:html|css|js|png|webmanifest)$/;
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(CACHE_FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x!==CACHE_NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  // Never cache personal/API/cross-origin responses: app shell only.
  const cacheable=url.origin===self.location.origin && (STATIC.test(url.pathname)||url.pathname.endsWith("/"));
  e.respondWith(fetch(e.request).then(r=>{
    if(cacheable&&r.ok){const c=r.clone();caches.open(CACHE_NAME).then(cache=>cache.put(e.request,c)).catch(()=>{})}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==="navigate"?caches.match("welcome.html"):Response.error()))));
});
