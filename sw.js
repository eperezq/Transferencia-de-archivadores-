
const CACHE_NAME = 'grj-archivadores-offline-v1';
const URLS_TO_CACHE = [
'./',
'./index.html',
'./manifest.json'
];
​// Instalación: guarda en caché los archivos principales
self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
return cache.addAll(URLS_TO_CACHE);
})
);
self.skipWaiting();
});
​// Activación: limpia cachés antiguos
self.addEventListener('activate', (event) => {
event.waitUntil(
caches.keys().then((cacheNames) => {
return Promise.all(
cacheNames.map((name) => {
if (name !== CACHE_NAME) {
return caches.delete(name);
}
})
);
})
);
self.clients.claim();
});
​// Estrategia: primero caché (funciona offline), si no está, va a internet y guarda copia
self.addEventListener('fetch', (event) => {
event.respondWith(
caches.match(event.request).then((cachedResponse) => {
if (cachedResponse) {
return cachedResponse;
}
return fetch(event.request)
.then((networkResponse) => {
if (!networkResponse || networkResponse.status !== 200 || networkResponse.type === 'opaque') {
return networkResponse;
}
const responseToCache = networkResponse.clone();
caches.open(CACHE_NAME).then((cache) => {
cache.put(event.request, responseToCache);
});
return networkResponse;
})
.catch(() => {
if (event.request.mode === 'navigate') {
return caches.match('./index.html');
}
});
})
);
});