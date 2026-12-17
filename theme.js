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
    const systemDark = root.hasAttribute('data-welcome-entry') || system.matches;
    const theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#040D1B' : '#FCF9F2';
    if (!root.hasAttribute('data-welcome-entry') &&
        (labels ? !document.body.classList.contains('reading') : !/^#\d{2}\//.test(location.hash))) {
      document.querySelectorAll('[data-lumen-logo]').forEach(paintLogo);
    }
    const button = document.getElementById('themeToggle');
    const choice = document.getElementById('themeChoice');
    if (button && choice && labels) {
      const target = theme === 'dark' ? labels.themeLight : labels.themeDark;
      button.querySelector('span').textContent = theme === 'dark' ? '☀' : '☾';
      button.setAttribute('aria-label', target);
      button.title = target;
      choice.value = preference;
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
      document.getElementById('themeLabel').textContent = t.theme;
      document.getElementById('themeChoice').replaceChildren(
        new Option(t.themeSystem, 'system'), new Option(t.themeLight, 'light'), new Option(t.themeDark, 'dark')
      );
      apply();
    },
  };
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('themeToggle').addEventListener('click', () => choose(root.dataset.theme === 'dark' ? 'light' : 'dark'));
    document.getElementById('themeChoice').addEventListener('change', event => choose(event.target.value));
  });
})();
