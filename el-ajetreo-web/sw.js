const CACHE = "ajetreo-v1";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/images/c88f39b2-1ab1-4d21-bfa3-85644663b3b8.png",
  "./assets/images/el-ajetreo-logo-512x512.png",
  "./assets/images/el-ajetreo-logo-192x192.png",
  "./assets/images/el_ajetreo_logo_circular.png",
  "./assets/emojis/baguette-svgrepo-com.svg",
  "./assets/emojis/barbecue.svg",
  "./assets/emojis/burger.svg",
  "./assets/emojis/coffee.svg",
  "./assets/emojis/coffee2.svg",
  "./assets/emojis/cola.svg",
  "./assets/emojis/croissant.svg",
  "./assets/emojis/cupcake-svgrepo-com.svg",
  "./assets/emojis/doughnut-svgrepo-com.svg",
  "./assets/emojis/hot-dog.svg",
  "./assets/emojis/lollipop.svg",
  "./assets/emojis/macaron-svgrepo-com.svg",
  "./assets/emojis/pudding-svgrepo-com.svg",
  "./assets/emojis/shopping.svg",
  "./assets/emojis/tiramisu-svgrepo-com.svg",
  "./assets/emojis/triangle.svg"

  // añade aquí cualquier otra imagen o SVG que uses
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return resp;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
  );
});