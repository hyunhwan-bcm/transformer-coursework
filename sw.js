const VERSION = "9d5daf780bf2", CACHE = "coursework-" + VERSION, ENTRY = "assets/index-DWWJTIiL.js";
const FILES = ["./","./180x180.png","./192x192.png","./512x512.png","./Fonts-OFL.txt","./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","./assets/KaTeX_Main-Bold-Cx986IdX.woff2","./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","./assets/KaTeX_Main-Regular-B22Nviop.woff2","./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","./assets/KaTeX_Math-Italic-t53AETM-.woff2","./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","./assets/KaTeX_Script-Regular-D3wIWfF6.woff2","./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","./assets/core-CwxXejkd.js","./assets/gowun-batang-400-BSjTfpVK.woff2","./assets/gowun-batang-700-B1Z4gkAp.woff2","./assets/index-D6JPWrdF.css","./assets/index-DWWJTIiL.js","./assets/source-serif-4-extra-wght-italic-B3QqTPMK.woff2","./assets/source-serif-4-extra-wght-normal-l63WlZN2.woff2","./assets/source-serif-4-greek-wght-italic-dTKhmyrM.woff2","./assets/source-serif-4-greek-wght-normal-gSOnaAGF.woff2","./assets/source-serif-4-latin-ext-wght-normal-DHlyzmUY.woff2","./assets/source-serif-4-latin-wght-italic-fbO7a9nf.woff2","./assets/source-serif-4-latin-wght-normal-Bkqotg1l.woff2","./index.html","./manifest.webmanifest","./paradee/LICENSE-APACHE","./paradee/LICENSES.md","./paradee/NOTICE.md","./paradee/engine/pdn.mjs","./paradee/engine/pdn.wasm","./paradee/engine/pdn_r.wasm","./paradee/frontend/espeak_chain.mjs","./paradee/frontend/misaki.js","./paradee/frontend/misaki_lite.mjs","./paradee/frontend/plx2.mjs","./paradee/frontend/plx2_nn.wasm","./paradee/frontend/tokenizer.json","./paradee/frontend/tokenizer.mjs","./paradee/frontend/us.plx2","./paradee/models/v2g_v3.pdn","./paradee/paradee-worker.mjs","./paradee/paradee.mjs","./register-sw.js"];
// The version in the address gets past copies held by the host's network. A page from another version is refused, and the browser tries again later.
const save = async (cache, f) => {
  const r = await fetch(f + "?v=" + VERSION, { cache: "reload" });
  if (!r.ok || (/^\.\/(index\.html)?$/.test(f) && !(await r.clone().text()).includes(ENTRY))) throw new Error("Not ready: " + f);
  await cache.put(f, r);
};
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => save(c, f)))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const old = (await caches.keys()).filter((k) => k.startsWith("coursework-") && k !== CACHE);
  await Promise.all(old.map((k) => caches.delete(k)));
  await self.clients.claim();
  // Pages that are open show the old version until they load again. Not awaited: the page waits for this worker to finish starting.
  if (old.length) for (const page of await self.clients.matchAll({ type: "window" })) page.navigate(page.url).catch(() => {});
})()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
