/* Wandering Penguin offline service worker.
   The build step (scripts/precache.mjs) replaces the two placeholders below with the list of
   files in the static export and a version id, so every deploy installs a fresh cache. */
const VERSION = "478296f42273";
const PRECACHE = ["__next.__PAGE__.txt","__next._tree.txt","_next/static/chunks/01gx2hsq9f0nh.js","_next/static/chunks/08to2jvbiz5i_.js","_next/static/chunks/0cz1d0mv5g_q7.js","_next/static/chunks/0eveszfqdi03n.js","_next/static/chunks/0pyyn5zykpo6t.js","_next/static/chunks/0w3rlgnzptpg5.js","_next/static/chunks/12zzghlqdi8c5.js","_next/static/chunks/171uz7-wp_599.js","_next/static/chunks/1922xy6yx2lis.js","_next/static/chunks/1mq8txsg4uxer.css","_next/static/chunks/2m7z1zbibcxn9.js","_next/static/chunks/2xcx3-6k9dep3.js","_next/static/chunks/2xu4-qjeps-vr.js","_next/static/chunks/2ytpg4wb-s7w-.js","_next/static/chunks/2z0d7oz4api3i.js","_next/static/chunks/34uj27_zmv66t.js","_next/static/chunks/3f59deov-4q1z.js","_next/static/chunks/3so0000m-fabd.js","_next/static/chunks/40-ipbu4hzho4.js","_next/static/chunks/turbopack-2c0e7af7uzupq.js","_next/static/mICddbiJVaJXja5G9WTUA/_buildManifest.js","_next/static/mICddbiJVaJXja5G9WTUA/_clientMiddlewareManifest.js","_next/static/mICddbiJVaJXja5G9WTUA/_ssgManifest.js","_next/static/media/01a1b57b2e0cef27-s.1vcas2uk12q5a.woff2","_next/static/media/07c7676b89ed2778-s.p.2bn3s6zvc0dyp.woff2","_next/static/media/10e5db483fb7b6ef-s.2c8-7nzo1jf9r.woff2","_next/static/media/29e2a75af8e45044-s.p.2kjei9psvcorz.woff2","_next/static/media/2fb76073e23fd9e4-s.3lvt2whj97whp.woff2","_next/static/media/44c9372a001b48d5-s.0yczt4r3j28ff.woff2","_next/static/media/45462fd7b7c12654-s.0k62hbripvv8p.woff2","_next/static/media/46a9e2f250689b4a-s.0-dom-5bn10r2.woff2","_next/static/media/6131cbbf5549afa2-s.2uwcyprjm3xu3.woff2","_next/static/media/61715dc81dd9b4e8-s.p.0ez3bnoxb63ra.woff2","_next/static/media/648e19a466ec92f1-s.2demiz2t05dx4.woff2","_next/static/media/76b70a1dbe058eb5-s.1y4-pdgsjb-pw.woff2","_next/static/media/9ffc08a38813e78e-s.0y4xxz2y19qqs.woff2","_next/static/media/a26175ae00aab94b-s.3g419ihx2dxc-.woff2","_next/static/media/ab71ef6cb3cac5a2-s.p.3moulrn_0vbty.woff2","_next/static/media/ba63f6a0e436df8e-s.3-6t-g6q0vh0a.woff2","_next/static/media/c7104fc689f91cec-s.2oc8yur3f280s.woff2","_next/static/media/e27b85d01cb4b1af-s.1zkvd_innyig_.woff2","_not-found/__next._not-found.__PAGE__.txt","_not-found/__next._tree.txt","_not-found/","_not-found/index.txt","family/__next._tree.txt","family/__next.family.__PAGE__.txt","family/","family/index.txt","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","","index.txt","manifest.webmanifest","settings/__next._tree.txt","settings/__next.settings.__PAGE__.txt","settings/","settings/index.txt","stickers/a01.png","stickers/a02.png","stickers/a03.png","stickers/a04.png","stickers/a05.png","stickers/a06.png","stickers/a07.png","stickers/a08.png","stickers/a09.png","stickers/a10.png","stickers/a11.png","stickers/a12.png","stickers/a13.png","stickers/a14.png","stickers/a15.png","stickers/a16.png","stickers/a17.png","stickers/a18.png","stickers/a19.png","stickers/a20.png","stickers/a21.png","stickers/a22.png","stickers/a23.png","stickers/a24.png","stickers/b01.png","stickers/b02.png","stickers/b03.png","stickers/b04.png","stickers/b05.png","stickers/b06.png","stickers/b07.png","stickers/b08.png","stickers/b09.png","stickers/b10.png","stickers/b11.png","stickers/b12.png","stickers/b13.png","stickers/b14.png","stickers/b15.png","stickers/b16.png","stickers/b17.png","stickers/b18.png","stickers/b19.png","stickers/b20.png","stickers/logo.png","trip/__next._tree.txt","trip/__next.trip.__PAGE__.txt","trip/budget/__next._tree.txt","trip/budget/__next.trip.budget.__PAGE__.txt","trip/budget/","trip/budget/index.txt","trip/diary/__next._tree.txt","trip/diary/__next.trip.diary.__PAGE__.txt","trip/diary/","trip/diary/index.txt","trip/","trip/index.txt","trip/people/__next._tree.txt","trip/people/__next.trip.people.__PAGE__.txt","trip/people/","trip/people/index.txt","trips/__next._tree.txt","trips/__next.trips.__PAGE__.txt","trips/","trips/index.txt","trips/new/__next._tree.txt","trips/new/__next.trips.new.__PAGE__.txt","trips/new/","trips/new/index.txt"];
const CACHE = "wp-" + VERSION;
const BASE = new URL(self.registration.scope).pathname; // "/" or "/wandering-penguin/"

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Add one by one so a single missing file does not break the install.
      await Promise.all(PRECACHE.map((p) => cache.add(new Request(BASE + p, { cache: "reload" })).catch(() => {})));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith("wp-") && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // GitHub API calls go straight to the network

  if (req.mode === "navigate") {
    // Pages: try the network, fall back to the cached copy of the same page (ignoring ?id=...).
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          const cache = await caches.open(CACHE);
          cache.put(url.pathname, fresh.clone());
          return fresh;
        } catch {
          const cache = await caches.open(CACHE);
          const path = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
          return (
            (await cache.match(path)) ||
            (await cache.match(path + "index.html")) ||
            (await cache.match(BASE)) ||
            (await cache.match(BASE + "index.html")) ||
            new Response("Offline", { status: 503 })
          );
        }
      })(),
    );
    return;
  }

  // The sign-in list changes when the admin adds people: always try the network first.
  if (url.pathname.endsWith("/access.json")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const fresh = await fetch(req, { cache: "no-store" });
          if (fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch {
          return (await cache.match(req)) || new Response("{}", { status: 503 });
        }
      })(),
    );
    return;
  }

  // Everything else (scripts, styles, fonts, stickers, RSC payloads): cache first, then network.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreSearch: url.pathname.endsWith(".txt") });
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      } catch {
        return new Response("", { status: 504 });
      }
    })(),
  );
});
