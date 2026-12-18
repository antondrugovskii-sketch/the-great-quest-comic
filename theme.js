(() => {
  const key = 'lumen:theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference = 'system';
  let labels;
  try {
    const value = localStorage.getItem(key);
    if (value === 'light' || value === 'dark') preference = value;
  } catch {}

  function paintLogo(image) {
    const url = window.lumenEntryAssets.logoURL(root.dataset.theme);
    if (image.getAttribute('src') !== url) image.src = url;
  }
  function apply() {
    const theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#040D1B' : '#FCF9F2';
    if (!root.hasAttribute('data-welcome-entry') &&
        (labels ? !document.body.classList.contains('reading') : !/^#\d{2}\//.test(location.hash))) {
      document.querySelectorAll('[data-lumen-logo]').forEach(paintLogo);
    }
    const choice = document.getElementById('themeChoice');
    if (labels) {
      const target = theme === 'dark' ? labels.themeLight : labels.themeDark;
      for (const button of document.querySelectorAll('[data-theme-toggle]')) {
        button.querySelector('span').textContent = theme === 'dark' ? '☀' : '☾';
        button.setAttribute('aria-label', target);
        button.title = target;
      }
      if (choice) choice.value = preference;
    }
  }
  function choose(value) {
    preference = value;
    try {
      if (value === 'system') localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {}
    apply();
  }
  window.lumenTheme = {
    choose,
    refresh: apply,
    get preference() { return preference; },
    localize(t) {
      labels = t;
      const label = document.getElementById('themeLabel');
      if (label) label.textContent = t.theme;
      document.getElementById('themeChoice')?.replaceChildren(
        new Option(t.themeSystem, 'system'), new Option(t.themeLight, 'light'), new Option(t.themeDark, 'dark')
      );
      apply();
    },
  };
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', event => {
      if (event.target.closest('[data-theme-toggle]')) choose(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('themeChoice')?.addEventListener('change', event => choose(event.target.value));
  });
})();
