const CACHE = 'tagrides-presentation-v3';
const CORE = [
  '/pitch',
  '/pitch-sw.js',
  '/pitch?audience=judge',
  '/pitch?audience=customer',
  '/pitch/print?audience=investor',
  '/pitch/print?audience=judge',
  '/pitch/print?audience=customer',
  '/research/corridor-method',
  '/about-us#research',
  '/blog/marginal-zero-economics',
  '/blog/everyday-mobility-rider-budget-and-choice',
  '/blog/shared-journeys-cities-climate-and-investment',
  '/support',
  '/assets/brand/lockup-horizontal.svg',
  '/assets/brand/mark.svg',
  '/assets/brand/lockup-reverse.svg',
  '/assets/video/lagos-traffic-hero-poster.jpg',
  '/assets/video/lagos-traffic-hero.mp4',
  '/assets/pitch/persona-fatima.jpg',
  '/assets/pitch/persona-emeka.jpg',
  '/assets/pitch/team-olaiya.jpg',
  '/assets/pitch/adviser-efemena.jpg',
  '/assets/pitch/adviser-wale.jpg',
  '/assets/pitch/context/lagos-local-bus.jpg',
  '/assets/pitch/screen-search.png',
  '/assets/pitch/screen-confirm.png',
  '/assets/pitch/screen-negotiate-real.png',
  '/assets/pitch/screen-track-real.png',
  '/assets/pitch/research/rider-priorities.png',
  '/assets/pitch/research/route-comparison.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(CORE);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith('tagrides-presentation-') && key !== CACHE).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

function presentationRequest(url) {
  if (url.origin !== self.location.origin) return false;
  return (
    url.pathname.startsWith('/_next/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname === '/pitch' ||
    url.pathname === '/pitch/print' ||
    url.pathname === '/research/corridor-method' ||
    url.pathname === '/about-us' ||
    url.pathname === '/support' ||
    url.pathname === '/blog/marginal-zero-economics' ||
    url.pathname === '/blog/everyday-mobility-rider-budget-and-choice' ||
    url.pathname === '/blog/shared-journeys-cities-climate-and-investment'
  );
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!presentationRequest(url)) return;

  // Navigations use the cached shell when offline and refresh it when online.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const response = await fetch(request);
          if (response.ok) await cache.put(request, response.clone());
          return response;
        } catch {
          const cached = (await cache.match(request)) || (await cache.match('/pitch'));
          if (cached) return cached;
          return new Response(
            '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline preparation incomplete — TagRides</title><body style="background:#0a0a0a;color:#e5e5e5;font-family:system-ui;padding:10vw"><h1>Offline preparation incomplete</h1><p>Reconnect once to finish preparing this presentation page.</p><p><a style="color:#bfe5e5" href="/pitch">Return to the pitch</a></p></body></html>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
          );
        }
      })(),
    );
    return;
  }

  // Static presentation assets are cache-first and refreshed in the background.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      const network = fetch(request)
        .then(async (response) => {
          if (response.ok) await cache.put(request, response.clone());
          return response;
        })
        .catch(() => undefined);
      return cached || (await network) || Response.error();
    })(),
  );
});
