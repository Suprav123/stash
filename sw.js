'use strict';
// Cache only public, static app assets. Never cache Supabase requests, tokens or records.
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'stash-shell:' + SCOPE.pathname + ':';
const VERSION = '2026-12-27-app-4';
const SHELL = PREFIX + VERSION;
const MODULES = 'stash-sdk:' + SCOPE.pathname + ':supabase-2.95.3';
const paths = ['./', './index.html', './manifest.webmanifest', './icons/icon-192-v4.png', './icons/icon-512-v4.png', './icons/maskable-512-v4.png', './icons/mark.png'];
const shellURLs = paths.map(p=>new URL(p,SCOPE).href);
const appURL = new URL('./index.html',SCOPE).href;
const startURL = new URL('./', SCOPE).href;
const staticURLs = new Set(shellURLs);
self.addEventListener('install', event=>{
  // Do not immediately replace an active worker. Allow current views to finish
  // their changes and close naturally before a new release takes over.
  event.waitUntil((async()=>{const cache=await caches.open(SHELL);await cache.addAll(shellURLs.map(url=>new Request(url,{cache:'reload'})));})());
});
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{for(const name of await caches.keys()){if(name.startsWith(PREFIX)&&name!==SHELL)await caches.delete(name);}await self.clients.claim();})());
});
self.addEventListener('fetch', event=>{
  const request = event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  // Navigation to the one-page app: shell is available offline (including index.html).
  if(request.mode==='navigate' && url.origin===SCOPE.origin && (url.pathname===SCOPE.pathname||url.pathname===new URL('index.html',SCOPE).pathname)){
    event.respondWith((async()=>{const c=await caches.open(SHELL);const cached=await c.match(appURL)||await c.match(startURL);if(cached)return cached;return fetch(request);})());
    return;
  }
  if(staticURLs.has(url.href)){
    event.respondWith((async()=>{const c=await caches.open(SHELL);const cached=await c.match(request);if(cached)return cached;const r=await fetch(request);if(r.ok)await c.put(request,r.clone());return r;})());
    return;
  }
  // ES module dependency requests. The main client loads a pinned SDK URL,
  // and its static transitive module imports use this CDN. Never intercept REST/auth.
  if(request.destination==='script'&&url.protocol==='https:'&&url.hostname==='cdn.jsdelivr.net'&&url.pathname.startsWith('/npm/')){
    event.respondWith((async()=>{const c=await caches.open(MODULES);const cached=await c.match(request);if(cached)return cached;const r=await fetch(request);if(r.ok){try{await c.put(request,r.clone());}catch{/* App still works online if storage is full. */}}return r;})());
  }
});
