const CACHE_NAME = "soletraai-v3";

// Arquivos locais essenciais
const LOCAL_ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.jsx",
  "/data.js",
  "/manifest.json",
  "/seletraai.png",
];

// Bibliotecas externas essenciais
const EXTERNAL_ASSETS = [
  "https://cdn.tailwindcss.com",
  "https://unpkg.com/react@18/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js",
  "https://unpkg.com/@babel/standalone/babel.min.js",
  "https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js",
];

// Instalação tolerante: baixa item a item para não quebrar se um CDN falhar
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Salva arquivos locais
      for (const url of LOCAL_ASSETS) {
        try {
          await cache.add(url);
        } catch (err) {
          console.warn(`[SW] Falha ao cachear recurso local: ${url}`, err);
        }
      }

      // Salva CDNs externos com requisição sem CORS para garantir o cache
      for (const url of EXTERNAL_ASSETS) {
        try {
          const req = new Request(url, { mode: "cors" });
          const res = await fetch(req);
          if (res.ok) {
            await cache.put(req, res);
          }
        } catch (err) {
          try {
            // Fallback sem cors se o CDN recusar
            const noCorsReq = new Request(url, { mode: "no-cors" });
            const noCorsRes = await fetch(noCorsReq);
            await cache.put(noCorsReq, noCorsRes);
          } catch (e) {
            console.warn(`[SW] Falha ao cachear CDN: ${url}`, e);
          }
        }
      }
    }),
  );
});

// Limpeza de caches antigos
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        }),
      ),
    ),
  );
  self.clients.claim();
});

// Estratégia: Cache First (Tenta carregar do disco, se não achar vai na rede)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches
      .match(event.request, { ignoreSearch: true })
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request)
          .then((networkResponse) => {
            // Salva dinamicamente qualquer recurso baixado na navegação
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache);
              });
            }
            return networkResponse;
          })
          .catch(() => {
            // Se falhar a conexão em navegação de página, retorna o index salvo
            if (event.request.mode === "navigate") {
              return caches.match("/index.html") || caches.match("/");
            }
          });
      }),
  );
});

// Remova o comentário do código a seguir para cancelar o registro do service worker e limpar os caches

// self.addEventListener("install", () => {
//   self.skipWaiting();
// });

// self.addEventListener("activate", (event) => {
//   event.waitUntil(
//     caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
//       .then(() => self.registration.unregister())
//       .then(() => self.clients.matchAll())
//       .then((clients) => {
//         clients.forEach((client) => client.navigate(client.url));
//       })
//   );
// });
