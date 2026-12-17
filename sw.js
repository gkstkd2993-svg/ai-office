/* 한상 스튜디오 — 최소 서비스워커 (network-first: 항상 최신 화면 유지) */
const CACHE = "hansang-office-v3";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
