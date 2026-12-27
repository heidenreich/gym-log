// Keeps a copy of the app so it opens at the gym with a weak signal or none.
const CACHE = 'gym-log-v3';
const WAIT = 2500; // how long to wait for the network before showing the saved copy, in ms

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['./', 'manifest.webmanifest', 'icon-192.png'])));
});

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))),
  ]));
});

// Fetch from the network and keep a copy of a good answer.
async function fromNetwork(request) {
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const fonts = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== self.location.origin && !fonts) return;

  const network = fromNetwork(request);
  event.waitUntil(network.catch(() => {})); // a slow answer still refreshes the saved copy after the page is shown

  event.respondWith((async () => {
    const saved = await caches.match(request, { ignoreSearch: !fonts });
    if (!saved) return network;            // nothing saved yet: only the network can answer
    if (fonts) return saved;               // fonts don't change: show the saved ones straight away
    // The app itself: the network wins if it answers in time, so a new version shows up on its own.
    // If it is slow or fails, show the saved copy instead of a blank screen.
    return Promise.race([
      network.catch(() => saved),
      new Promise(resolve => setTimeout(() => resolve(saved), WAIT)),
    ]);
  })());
});
