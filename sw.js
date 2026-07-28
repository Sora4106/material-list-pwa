const VERSION = 'v0.1.4';
const CACHE = `material-list-${VERSION}`;
const ASSETS = ['./','./index.html','./styles.css','./app.js','./manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('material-list-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; const url = new URL(e.request.url); if (url.origin !== location.origin) return; e.respondWith(fetch(e.request).then(response => { const copy=response.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); return response; }).catch(() => caches.match(e.request))); });
