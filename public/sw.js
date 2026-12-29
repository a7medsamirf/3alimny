/* service worker: بيخلي التطبيق يفتح من غير نت بعد أول زيارة */
const CACHE = '3alimny-v2';
const LIST = '/precache.json';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      let list = { core: ['/', '/index.html'], audio: [] };
      try {
        const res = await fetch(LIST, { cache: 'no-store' });
        if (res.ok) list = await res.json();
      } catch (e) {
        /* لو الليستة مش موجودة، بنكمل بالأساسيات */
      }
      const urls = [...(list.core || []), ...(list.audio || [])];
      await Promise.all(
        urls.map(async (url) => {
          try {
            await cache.add(new Request(url, { cache: 'reload' }));
          } catch (e) {
            /* ملف واحد مش موجود مايوقفش التركيب */
          }
        })
      );

      /* ملفات الـbuild (CSS/JS) أسماؤها بتتغير مع كل نسخة، فبنقراها من HTML */
      try {
        const res = await fetch('/index.html', { cache: 'reload' });
        if (res.ok) {
          const html = await res.text();
          const found = new Set();
          const re = /(?:href|src)="(\/_next\/[^"]+)"/g;
          let m = re.exec(html);
          while (m) {
            found.add(m[1]);
            m = re.exec(html);
          }
          await Promise.all(
            [...found].map(async (url) => {
              try {
                await cache.add(new Request(url, { cache: 'reload' }));
              } catch (e) {
                /* ignore */
              }
            })
          );
        }
      } catch (e) {
        /* ignore */
      }
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) {
        /* في الخلفية بنحدّث النسخة عشان التحديثات توصل */
        event.waitUntil(
          fetch(req)
            .then((res) => (res && res.ok ? cache.put(req, res.clone()) : null))
            .catch(() => null)
        );
        return hit;
      }
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (e) {
        if (req.mode === 'navigate') {
          const fallback = (await cache.match('/index.html')) || (await cache.match('/'));
          if (fallback) return fallback;
        }
        return new Response('', { status: 504, statusText: 'offline' });
      }
    })()
  );
});
