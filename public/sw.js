const CACHE_NAME = 'molecula-v2'; 
const ASSETS = [
  '/favicon.svg',
  '/logo.svg'
  // Убрали '/' из статического кэша, чтобы страницы всегда обновлялись
];

// Установка — кешируем базовые ресурсы
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting(); // Активируемся сразу, не ждем закрытия вкладок
});

// Активация — удаляем старый кеш и забираем контроль над страницами
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    }).then(() => self.clients.claim()) // Сразу берем управление открытыми вкладками
  );
});

// Перехват запросов
self.addEventListener('fetch', (e) => {
  // 1. Если это переход на новую HTML-страницу (навигация) — СНАЧАЛА СЕТЬ
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((response) => {
          // Если сеть ответила, сохраняем свежую копию в кэш
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          return response;
        })
        .catch(() => {
          // Если интернета нет — отдаем из кэша, а если и там нет — корень сайта
          return caches.match(e.request).then((cached) => {
            return cached || caches.match('/');
          });
        })
    );
    return;
  }

  // 2. Для всех остальных файлов (картинки, css, js) — СНАЧАЛА КЭШ
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;

      // Если в кэше нет, идем в сеть и кэшируем результат
      return fetch(e.request).then((response) => {
        if (e.request.method === 'GET' && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return response;
      });
    })
  );
});