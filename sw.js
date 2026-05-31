const CACHE_NAME = 'site-puro-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/icon.png'
];

// 1. Instalação: Salva os arquivos no cache do navegador
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Instalando: Guardando arquivos no cache');
      return cache.addAll(ASSETS);
    })
  );
});

// 2. Ativação: Limpa caches antigos se você atualizar a versão do app
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('Removendo cache antigo:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// 3. Interceptação: Serve os arquivos do cache quando estiver offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      // Retorna o cache se encontrar, senão faz a requisição na rede
      return cachedResponse || fetch(e.request);
    })
  );
});