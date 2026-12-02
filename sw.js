self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var path = url.pathname;
  var doc = req.mode === "navigate"
    || path.endsWith("/")
    || path.endsWith(".html")
    || path.endsWith(".json");
  if (!doc) return;
  event.respondWith(
    fetch(req, {cache: "reload"}).catch(function () {
      return fetch(req);
    })
  );
});
