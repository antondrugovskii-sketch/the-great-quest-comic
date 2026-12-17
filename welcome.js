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
  let bubbles;
  let timer;
  let turnTimer;
  let locale;
  let localVisit = false;
  let entering = false;
  let greetingIndex = 6;
  let nextBubble = 0;
  const isWelcomeRoute = () => /^#welcome(?:\/|$)/.test(location.hash);
  const library = () => '#library/' + locale;

  function shiftGreeting() {
    const visible = bubbles.filter(node => node.getClientRects().length);
    if (!visible.length || document.hidden) return;
    const bubble = visible[nextBubble++ % visible.length];
    let word;
    do {
      word = registry.welcomeOnly[greetingIndex++ % registry.welcomeOnly.length];
    } while (visible.some(node => node.textContent === word));
    bubble.textContent = word;
    bubble.animate?.([{opacity: .28}, {opacity: 1}], {duration: 320});
  }
  function greet() {
    clearInterval(timer);
    if (view && !view.hidden && !motion.matches) timer = setInterval(shiftGreeting, 3100);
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
    view.querySelector('#welcomeTagline').textContent = labels.tagline;
    view.querySelector('#welcomeOpen span').textContent = labels.openComics;
    const skip = view.querySelector('#welcomeSkip');
    skip.textContent = labels.skip;
    skip.href = library();
    view.querySelector('#welcomeOpen').href = library();
    view.querySelector('.welcome-art img').alt = labels.art;
    view.querySelectorAll('.welcome-brand img').forEach(image => {image.alt = labels.logo;});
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
    if (entering) return;
    localVisit = true;
    set('lumen:entered', '1');
    const open = () => {
      const destination = library();
      if (location.hash === destination) onRoute();
      else location.hash = destination;
      requestAnimationFrame(() => {
        document.getElementById('page')?.focus({preventScroll:true});
        scrollTo(0, 0);
      });
    };
    if (motion.matches || event.currentTarget.id === 'welcomeSkip') open();
    else {
      entering = true;
      view.dataset.turn = '';
      turnTimer = setTimeout(open, 420);
    }
  }
  function addArt() {
    const picture = view.querySelector('.welcome-art');
    const mobile = document.createElement('source');
    mobile.media = '(width < 520px), (width < 620px) and (height > 500px), (max-width: 1024px) and (orientation: portrait)';
    mobile.srcset = 'welcome/mobile-420.webp 420w, welcome/mobile-768.webp 768w, welcome/mobile-1122.webp 1122w';
    mobile.sizes = '(min-width: 620px) 36rem, (min-width: 455px) 27rem, calc(100vw - 24px)';
    const desktop = document.createElement('img');
    desktop.src = 'welcome/wide-1150.webp';
    desktop.srcset = 'welcome/wide-760.webp 760w, welcome/wide-1150.webp 1150w, welcome/wide.webp 1600w';
    desktop.sizes = 'min(96vw, 76rem, max(31rem, (100svh - 22.5rem) * 1.7778))';
    desktop.fetchPriority = 'high';
    desktop.decoding = 'async';
    picture.append(mobile, desktop);
  }
  function create() {
    view = template.content.firstElementChild.cloneNode(true);
    document.body.prepend(view);
    addArt();
    bubbles = registry.welcomeOnly.slice(0, 6).map((text, index) => {
      const span = document.createElement('span');
      span.className = 'welcome-bubble';
      span.style.setProperty('--greeting-order', index);
      span.dir = 'auto';
      span.textContent = text;
      return span;
    });
    view.querySelector('.welcome-greetings').append(...bubbles);
    view.querySelectorAll('#welcomeOpen, #welcomeSkip').forEach(anchor => anchor.addEventListener('click', go));
    view.querySelectorAll('[data-theme-choice]').forEach(button =>
      button.addEventListener('click', () => window.lumenTheme.choose(button.dataset.themeChoice)));
    new MutationObserver(stylesForTheme).observe(root, {attributes:true, attributeFilter:['data-theme']});
  }
  function onRoute() {
    clearTimeout(turnTimer);
    entering = false;
    if (view) delete view.dataset.turn;
    const show = isWelcomeRoute() || (!location.hash && !localVisit && !get('lumen:entered'));
    root.toggleAttribute('data-welcome-entry', show);
    oldUI.forEach(node => {node.inert = show;});
    if (!show) {
      if (view) view.hidden = true;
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
