/* Offline működés: az app fájljai a telefonon is tárolódnak.
 * Ha van net, mindig a friss fájlokat tölti le (így a kezdőképernyős app is frissül),
 * net nélkül a tárolt példányt mutatja. Új kiadásnál érdemes a VERSION-t is növelni. */
const VERSION = 'nb1-kartya-0.9beta-21';
const TIMEOUT = 4000; // ennyi ideig vár a hálózatra, utána a tárolt példányból tölt
let slowUntil = 0;     // gyenge hálózat után 30 mp-ig rögtön a tárolt példányt adja
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/format.js',
  './js/catalog.js',
  './js/colors.js',
  './js/data.js',
  './js/teamdata.js',
  './js/playerdata.js',
  './js/team.js',
  './js/player.js',
  './js/app.js',
  './fonts/inter-latin-wght-normal.woff2',
  './fonts/inter-latin-ext-wght-normal.woff2',
  './logos/nb1.svg',
  './logos/debrecen.webp',
  './logos/ferencvaros-tc.webp',
  './logos/gyor.webp',
  './logos/kisvarda.webp',
  './logos/mtk-budapest.webp',
  './logos/nyiregyhaza-spartacus.webp',
  './logos/paksi.webp',
  './logos/puskas-akademia.webp',
  './logos/ujpest.webp',
  './logos/zte-zalaegerszeg.webp',
  './logos/vasas.webp',
  './logos/kispest-honved.webp',
  './icons/icon-32.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' – a böngésző saját gyorsítótárát is megkerüli, hogy tényleg a friss fájl kerüljön be
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// előbb a hálózat (friss), ha nincs net, a tárolt példány
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // gyenge térerőnél legfeljebb TIMEOUT ideig vár, utána a tárolt példányt adja
  const net = fetch(e.request, { cache: 'no-store' })
    .then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return res;
    });
  net.catch(() => {}); // a késői hálózati hibát elnyeljük
  const cached = () => caches.open(VERSION).then((c) => c.match(e.request, { ignoreSearch: true }));
  const offline = () => cached().then((hit) => hit || caches.match('./index.html'));
  const quick = Date.now() < slowUntil ? cached() : Promise.resolve(null);
  e.respondWith(
    quick.then((hit) => hit || Promise.race([net, new Promise((r) => setTimeout(r, TIMEOUT))])
      .then((res) => {
        if (res) return res;
        slowUntil = Date.now() + 30000;
        return cached().then((h) => h || net);
      }))
      .catch(offline)
  );
});
