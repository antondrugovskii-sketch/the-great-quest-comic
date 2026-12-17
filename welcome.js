(() => {
  const registry = window.lumenLanguages;
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const template = document.getElementById('welcomeTemplate');
  const oldUI = document.querySelectorAll('body > :is(.skip, .masthead, .reader, .dock)');
  const get = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const set = (key, value) => {
    try { localStorage.setItem(key, value); } catch {}
  };
  let view;
  let greeting;
  let timer;
  let locale;
  let localVisit = false;
  let greetingIndex = 0;
  const isWelcomeRoute = () => /^#welcome(?:\/|$)/.test(location.hash);
  const library = () => '#library/' + locale;

  function shiftGreeting() {
    if (document.hidden) return;
    greetingIndex = (greetingIndex + 1) % registry.welcomeOnly.length;
    greeting.textContent = registry.welcomeOnly[greetingIndex];
    greeting.animate?.([{opacity: .35}, {opacity: 1}], {duration: 260});
  }
  function greet() {
    clearInterval(timer);
    if (view && !view.hidden && !motion.matches) timer = setInterval(shiftGreeting, 4400);
  }
  function stylesForTheme() {
    if (!view || view.hidden) return;
    for (const button of view.querySelectorAll('[data-theme-choice]')) {
      button.setAttribute('aria-pressed', String(root.dataset.theme === button.dataset.themeChoice));
    }
  }
  function languageControls(text) {
    const group = view.querySelector('#welcomeLanguage');
    const codes = Object.keys(registry.entries).filter(code => registry.entries[code].welcome);
    group.setAttribute('aria-label', text.selectLanguage);
    if (codes.length > 2) {
      group.removeAttribute('role');
      const picker = document.createElement('select');
      picker.setAttribute('aria-label', text.selectLanguage);
      for (const code of codes) {
        const option = new Option(registry.entries[code].label, code, false, code === locale);
        option.lang = code;
        option.dir = registry.entries[code].direction;
        picker.append(option);
      }
      picker.addEventListener('change', () => changeLanguage(picker.value));
      group.replaceChildren(picker);
      return;
    }
    group.setAttribute('role', 'group');
    group.replaceChildren(...codes.map(code => {
      const button = document.createElement('button');
      const language = registry.entries[code];
      button.type = 'button';
      button.lang = code;
      button.dataset.language = code;
      button.textContent = language.short;
      button.setAttribute('aria-label', language.short + ' · ' + language.label);
      button.setAttribute('aria-pressed', String(code === locale));
      button.addEventListener('click', () => changeLanguage(code));
      return button;
    }));
  }
  function localize() {
    const t = registry.entries[locale];
    const labels = registry.welcome(locale);
    view.lang = locale;
    view.dir = t.direction;
    root.lang = locale;
    root.dir = t.direction;
    document.title = labels.title;
    view.querySelectorAll('#welcomeTagline span').forEach((line, index) => {
      line.textContent = labels.tagline[index];
    });
    view.querySelector('.welcome-description').textContent = labels.welcomeDescription;
    view.querySelector('#welcomeOpen span').textContent = labels.openComics;
    view.querySelector('#welcomeSupport span:last-child').textContent = labels.support;
    const support = view.querySelector('.welcome-support-dialog');
    support.querySelector('h2').textContent = labels.support;
    support.querySelector('p').textContent = labels.supportStatus;
    support.querySelector('button').textContent = t.closeDialog;
    const skip = view.querySelector('#welcomeSkip');
    skip.textContent = labels.skip;
    skip.href = library();
    view.querySelector('#welcomeOpen').href = library();
    view.querySelector('.welcome-logo').alt = labels.logo;
    view.querySelector('.welcome-art img').alt = labels.art;
    greetingIndex = locale === 'en' ? 1 : 0;
    greeting.textContent = registry.welcomeOnly[greetingIndex];
    view.querySelector('#welcomeTheme').setAttribute('aria-label', labels.toggleTheme);
    for (const [mode, label] of [['light', t.themeLight], ['dark', t.themeDark]]) {
      const button = view.querySelector('[data-theme-choice="'+mode+'"]');
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    languageControls(labels);
    stylesForTheme();
  }
  function changeLanguage(code) {
    locale = registry.choose(code);
    set('great-quest:lang', locale);
    if (isWelcomeRoute()) history.replaceState(null, '', '#welcome/' + locale);
    localize();
    const selection = view.querySelector('[data-language="'+locale+'"], #welcomeLanguage select');
    selection?.focus({preventScroll:true});
  }
  function go(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    localVisit = true;
    set('lumen:entered', '1');
    const destination = library();
    location.hash = destination;
    requestAnimationFrame(() => {
      document.getElementById('page')?.focus({preventScroll:true});
      scrollTo(0, 0);
    });
  }
  function addArt() {
    const picture = view.querySelector('.welcome-art');
    const {frames: {portrait, wide}, avif} = window.lumenEntryAssets;
    const modern = frame => Object.assign(document.createElement('source'), frame, {
      srcset: avif(frame), type: 'image/avif'
    });
    const mobile = Object.assign(document.createElement('source'), portrait, {type:'image/webp'});
    const desktop = Object.assign(document.createElement('img'), wide, {
      decoding: 'async', fetchPriority: 'high'
    });
    picture.append(modern(portrait), mobile, modern(wide), desktop);
    desktop.src = 'welcome/hero-wide-1150.webp';
  }
  function create() {
    view = template.content.firstElementChild.cloneNode(true);
    addArt();
    document.body.prepend(view);
    greeting = view.querySelector('.welcome-greeting bdi');
    view.querySelectorAll('#welcomeOpen, #welcomeSkip').forEach(anchor => anchor.addEventListener('click', go));
    view.querySelector('#welcomeSupport').addEventListener('click', () => {
      view.querySelector('.welcome-support-dialog').showModal();
    });
    view.querySelectorAll('[data-theme-choice]').forEach(button =>
      button.addEventListener('click', () => window.lumenTheme.choose(button.dataset.themeChoice)));
    new MutationObserver(stylesForTheme).observe(root, {attributes:true, attributeFilter:['data-theme']});
  }
  function onRoute() {
    const show = isWelcomeRoute() || (!location.hash && !localVisit && !get('lumen:entered'));
    root.toggleAttribute('data-welcome-entry', show);
    window.lumenTheme.refresh();
    oldUI.forEach(node => {node.inert = show;});
    if (!show) {
      if (view) {
        view.querySelector('.welcome-support-dialog').close();
        view.hidden = true;
      }
      greet();
      return;
    }
    if (!view) create();
    view.hidden = false;
    locale = registry.choose(isWelcomeRoute() ? location.hash.split('/')[1] : null, get('great-quest:lang'));
    localize();
    greet();
  }
  window.lumenWelcome = {
    open(code) {
      location.hash = '#welcome/' + registry.choose(code);
      requestAnimationFrame(() => {
        view?.querySelector('#welcomeTagline').focus({preventScroll:true});
        scrollTo(0, 0);
      });
    }
  };
  window.addEventListener('hashchange', onRoute);
  motion.addEventListener('change', greet);
  onRoute();
})();
