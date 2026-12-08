/* TalcoStore — service worker : reseau d'abord, cache en secours. Ne supprime QUE ses propres caches (talcostore-*). */
const CACHE = "talcostore-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "css/00-tokens.css", "css/01-base.css", "css/02-aurora.css", "css/03-header.css", "css/04-hero.css", "css/05-search.css", "css/06-chips.css", "css/07-steps.css", "css/08-grid.css", "css/09-card.css", "css/10-buttons.css", "css/11-footer.css", "css/12-motion.css", "js/00-namespace.js", "js/01-apps-data.js", "js/02-dom.js", "js/03-icons.js", "js/04-render.js", "js/05-svg.js", "js/06-search.js", "js/07-pwa.js", "js/08-main.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("talcostore-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
});
