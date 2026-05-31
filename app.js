if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker ativo para o escopo:', reg.scope))
      .catch(err => console.error('Falha ao registrar o Service Worker:', err));
  });
}