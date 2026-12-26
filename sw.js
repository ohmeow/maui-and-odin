/**
 * Keeps the whole game on the phone, so that it can be played without internet. The build (vite.config.ts) puts in the names of all files and a version.
 * One version is always used as a whole: the page and its scripts come from the same store. A new version is loaded beside it and takes over once the game was closed, never in the middle of a level.
 * What the player has reached is not in here (that is in localStorage) and is never touched.
 */
const STORE = 'maui-and-odin ', NAME = STORE + "8b612f4655d1", FILES = ["assets/cues-BTUMMrPS.js","assets/dsp-B8l5za7c.js","assets/ending-_TpA8Gsz.js","assets/ending-qWp73fjH.js","assets/index-C5nNeT0B.js","assets/index-DWCRvuqL.css","assets/labrador-rescuers-Bxt1mDQI.webp","assets/worker-B4dI9A9B.js","assets/worker-DIp5UP3b.js","ending.html","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","replays/level1.json","replays/level2.json","replays/level3.json","replays/level4.json","replays/level5.json","replays/park.json"];
const here = (f) => new URL(f, self.registration.scope).href;

self.addEventListener('install', (e) => e.waitUntil((async () => { const c = await caches.open(NAME); await c.addAll(FILES.map((f) => new Request(here(f), { cache: 'reload' }))); })()));
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(STORE) && k !== NAME) await caches.delete(k); })()));
self.addEventListener('fetch', (e) => {
  const { request: r } = e, u = new URL(r.url), root = new URL(self.registration.scope); if (r.method !== 'GET' || u.origin !== root.origin || !u.pathname.startsWith(root.pathname)) return;
  let f = u.pathname.slice(root.pathname.length); if (r.mode === 'navigate') { if (f === '') f = 'index.html'; else if (f === 'ending' || f === 'ending/') f = 'ending.html'; }
  if (!FILES.includes(f)) return;
  e.respondWith((async () => (await (await caches.open(NAME)).match(here(f))) ?? fetch(r))());
});
