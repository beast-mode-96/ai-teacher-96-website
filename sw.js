"use strict";
const CACHE_NAME="ai-teacher96-v69";
const CACHE_FILES=["./","index.html","parent.html","lessons.html","scan.html","tests.html","library.html","welcome.html","login.html","signup.html","auth.js?v=69","auth96.js?v=69","msr96.js?v=69","theme.css?v=69","welcome-signin.js?v=69","source-line.js?v=69","books.js?v=69","parent-scan.js?v=69","parent-key.js?v=69","parent-drive.js?v=69","app.js?v=69","subjects.js?v=69","rag.js?v=69","teacher-video.js?v=69","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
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
