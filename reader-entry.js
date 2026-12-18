(() => {
  const assets = ['episodes/catalog.js?v=20261218printcovers', 'episodes/framing.js?v=20261218printcovers',
    'dialogue-layout.js?v=20261218dialogue', 'reader.js?v=20261218printcovers', 'catalog-description.js?v=2'];

  function start() {
    if (document.documentElement.hasAttribute('data-welcome-entry')) return;
    window.removeEventListener('hashchange', start);
    for (const src of assets) {
      const script = document.createElement('script');
      script.async = false;
      script.src = src;
      document.head.append(script);
    }
  }

  window.addEventListener('hashchange', start);
  start();
})();
