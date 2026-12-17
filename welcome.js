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
  let locale;
  let localVisit = false;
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
    writeGreeting(bubble, word);
    fitGreetings([bubble]);
    bubble.animate?.([{opacity: .28}, {opacity: 1}], {duration: 320});
  }
  function writeGreeting(bubble, word) {
    const label = bubble.firstElementChild;
    label.textContent = word;
    label.toggleAttribute('data-italic', /^[\p{Script=Latin}\p{Script=Cyrillic}]/u.test(word));
  }
  function fitGreetings(items) {
    for (const bubble of items) bubble.style.removeProperty('--greeting-scale');
    const sizes = items.map(bubble => {
      const width = bubble.getBoundingClientRect().width;
      const text = bubble.firstElementChild.getBoundingClientRect().width;
      return width && text ? Math.min(1, width / text) : 1;
    });
    items.forEach((bubble, index) => bubble.style.setProperty('--greeting-scale', sizes[index]));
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
    view.querySelector('.welcome-art img').alt = labels.logo + '. ' + labels.art;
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
      decoding: 'sync', fetchPriority: 'high'
    });
    picture.append(modern(portrait), mobile, modern(wide), desktop);
    desktop.src = 'welcome/poster-wide-1150.webp';
  }
  function create() {
    view = template.content.firstElementChild.cloneNode(true);
    addArt();
    document.body.prepend(view);
    bubbles = registry.welcomeOnly.slice(0, 6).map(text => {
      const span = document.createElement('span');
      span.className = 'welcome-bubble';
      span.append(document.createElement('bdi'));
      writeGreeting(span, text);
      return span;
    });
    view.querySelector('.welcome-greetings').append(...bubbles);
    new ResizeObserver(() => fitGreetings(bubbles)).observe(view.querySelector('.welcome-cover'));
    document.fonts.ready.then(() => fitGreetings(bubbles));
    view.querySelectorAll('#welcomeOpen, #welcomeSkip').forEach(anchor => anchor.addEventListener('click', go));
    view.querySelectorAll('[data-theme-choice]').forEach(button =>
      button.addEventListener('click', () => window.lumenTheme.choose(button.dataset.themeChoice)));
    new MutationObserver(stylesForTheme).observe(root, {attributes:true, attributeFilter:['data-theme']});
  }
  function onRoute() {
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
