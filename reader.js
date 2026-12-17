(() => {
  const $ = (id) => document.getElementById(id);
  const locale = window.questLocales;
  const catalog = window.questCatalog;
  const article = $('page');
  const dialog = $('menu');
  const save = (key, value) => {
    try { localStorage.setItem('great-quest:' + key, value); } catch {}
  };
  const saved = (key) => {
    try { return localStorage.getItem('great-quest:' + key); } catch { return null; }
  };
  const state = {id: catalog[0].id, lang: 'ru', mode: 'flow', page: 1};
  const scripts = new Map();
  let episode;
  let selection = 0;
  const ui = () => locale[state.lang];
  const translated = (value) => value?.[state.lang] ?? value?.ru ?? Object.values(value ?? {})[0];
  const asset = (src) => 'episodes/' + state.id + '/' + src;
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function action(text, handler, className = 'action') {
    const button = el('button', className, text);
    button.addEventListener('click', handler);
    return button;
  }
  function art(src, alt) {
    const frame = el('figure', 'art');
    const img = el('img');
    img.src = asset(src);
    img.alt = alt;
    img.decoding = 'async';
    frame.append(img);
    return frame;
  }
  function load(id) {
    if (window.questEpisodes?.[id]) return Promise.resolve(window.questEpisodes[id]);
    if (!scripts.has(id)) {
      const script = el('script');
      script.src = 'episodes/' + id + '/episode.js';
      scripts.set(id, new Promise((resolve, reject) => {
        script.onload = () => window.questEpisodes?.[id] ? resolve(window.questEpisodes[id]) : reject();
        script.onerror = reject;
        document.head.append(script);
      }).catch((error) => {
        scripts.delete(id);
        script.remove();
        throw error;
      }));
    }
    return scripts.get(id);
  }
  async function select(next, {write = true, moveFocus = false} = {}) {
    const request = ++selection;
    if (!episode || next.id !== episode.id) article.setAttribute('aria-busy', 'true');
    try {
      const loaded = await load(next.id);
      if (request !== selection) return;
      episode = loaded;
      const available = Object.keys(locale).filter(lang => episode.pages.every(p => p.title[lang] && p.original[lang]));
      const lang = available.includes(next.lang) ? next.lang : available[0];
      Object.assign(state, next, {lang, page: Math.max(1, Math.min(episode.pages.length, Number(next.page) || 1))});
      render(available);
      article.setAttribute('aria-busy', 'false');
      if (write) {
        location.hash = [state.id, state.lang, state.page, state.mode === 'original' ? 'original' : 'read'].join('/');
      }
      save('lang', state.lang);
      save('mode', state.mode);
      if (state.page >= episode.firstStory) save('last:' + state.id, state.page);
      if (moveFocus) {
        article.focus({preventScroll: true});
        window.scrollTo(0, 0);
      }
    } catch {
      if (request !== selection) return;
      article.replaceChildren(el('p', 'panel', ui().loadError));
      article.setAttribute('aria-busy', 'false');
    }
  }
  function current(patch, opts = {moveFocus: true}) {
    return select({...state, ...patch}, opts);
  }
  function fromURL() {
    const [id, lang, page, mode] = location.hash.slice(1).split('/');
    return {
      id: catalog.some(entry => entry.id === id) ? id : catalog[0].id,
      lang: locale[lang] ? lang : (locale[saved('lang')] ? saved('lang') : 'ru'),
      mode: mode === 'original' || (!mode && saved('mode') === 'original') ? 'original' : 'flow',
      page: /^\d+$/.test(page || '') ? Number(page) : 1
    };
  }
  function render(available) {
    const t = ui();
    const page = episode.pages[state.page - 1];
    const epLabel = t.episode(episode.number, episode.total);
    const title = translated(page.title);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t.direction;
    document.title = translated(episode.series) + ' — ' + title;
    for (const [id, text] of Object.entries({brand: translated(episode.series), skip: t.skip,
      contents: t.contents, flow: t.flow, original: t.original, prevText: t.prev, nextText: t.next,
      position: state.page + ' / ' + episode.pages.length, menuTitle: t.contents})) $(id).textContent = text;
    for (const [id, text] of Object.entries({languages: t.language, modes: t.mode, dock: t.pages,
      position: t.page + ' ' + state.page + ' / ' + episode.pages.length + ' · ' + t.contents,
      close: t.close, home: t.home})) $(id).setAttribute('aria-label', text);
    $('languages').replaceChildren(...available.map(lang => {
      const option = el('option', '', locale[lang].label);
      option.value = lang;
      option.lang = lang;
      return option;
    }));
    $('languages').value = state.lang;
    for (const mode of ['flow','original']) $(mode).setAttribute('aria-pressed', mode === state.mode);
    $('prev').disabled = state.page === 1;
    $('next').disabled = state.page === episode.pages.length;
    const heading = el('header', 'chapter-head');
    heading.append(el('p', 'eyebrow', epLabel), el('h1', '', title));
    $('original').title = t.originalHelp;
    if (state.mode === 'original') {
      const frame = el('div', 'print-scroll');
      const image = el('img', 'print-image');
      image.alt = t.page + ' ' + state.page + ' · ' + title;
      image.src = asset(translated(page.original));
      const tools = el('div', 'print-controls');
      const zoom = action(t.zoom, () => {
        const active = frame.classList.toggle('zoomed');
        frame.tabIndex = active ? 0 : -1;
        zoom.textContent = active ? t.fit : t.zoom;
        zoom.setAttribute('aria-expanded', active);
        if (!active) frame.scrollLeft = 0;
      }, '');
      zoom.setAttribute('aria-expanded', 'false');
      zoom.setAttribute('aria-controls', 'printPage');
      frame.id = 'printPage';
      frame.setAttribute('aria-label', image.alt);
      tools.append(zoom);
      frame.append(image);
      article.replaceChildren(heading, el('p', 'format-help', t.originalHelp), tools, frame);
      return;
    }
    const first = page.blocks[0];
    if (first?.type === 'cover') {
      const cover = el('section', 'cover');
      const image = el('img');
      image.src = asset(first.src);
      image.alt = '';
      image.fetchPriority = 'high';
      const headline = el('div');
      headline.append(el('p', 'eyebrow', epLabel), el('h1', '', title), el('p', '', translated(first.text)));
      const buttons = el('div', 'cover-actions');
      const last = Number(saved('last:' + state.id));
      buttons.append(action(t.start, () => current({page: episode.firstStory})));
      if (last > episode.firstStory && last <= episode.pages.length) {
        buttons.append(action(t.resume, () => current({page:last}), 'action secondary'));
      }
      cover.append(image, headline, buttons);
      article.replaceChildren(cover);
      return;
    }
    if (first?.type === 'opener') {
      heading.className = 'opener';
      heading.append(action(t.start, () => current({page:episode.firstStory})));
      article.replaceChildren(heading);
      return;
    }
    const body = el('div', 'page-blocks');
    for (const block of page.blocks) {
      const node = renderBlock(block, t);
      if (node) body.append(node);
    }
    article.replaceChildren(heading, body);
  }
  function renderBlock(block, t) {
    const text = translated(block.text);
    switch (block.type) {
      case 'art':
        return art(block.src, translated(block.alt));
      case 'title':
        return el('p', 'panel', text);
      case 'place':
        return el('p', 'place', text);
      case 'caption':
      case 'takeaway':
        return el('p', 'panel ' + block.type, text);
      case 'speech': {
        const box = el('blockquote', 'speech');
        if (block.speaker) box.append(el('span', 'block-label', t[block.speaker] || translated(block.speaker)));
        box.append(el('p', '', text));
        return box;
      }
      case 'scripture': {
        const box = el('figure', 'verse');
        box.append(el('figcaption', 'block-label', t.verse),
          el('blockquote', '', text), el('cite', '', translated(block.reference)));
        return box;
      }
      case 'example':
      case 'question': {
        const panel = el('section', block.type + ' panel');
        panel.append(el('h2', 'block-label', translated(block.heading) || t.question), el('p', '', text));
        return panel;
      }
      case 'imprint': {
        const panel = el('div', 'panel');
        panel.append(...text.map(paragraph => el('p', '', paragraph)));
        return panel;
      }
      case 'series':
      case 'list':
      case 'numbered': {
        const panel = el('div', 'panel');
        const list = el(block.type === 'list' ? 'ul' : 'ol', block.type);
        text.forEach((item, index) => {
          const entry = el('li');
          if (block.type !== 'series') entry.textContent = item;
          else {
            const release = catalog.find(e => Number(e.id) === index + 1);
            if (release) {
              const link = el('a', '', item);
              link.href = '#' + release.id + '/' + state.lang + '/' + (release.id === state.id ? '6' : '1') + '/read';
              entry.append(link);
            } else entry.append(document.createTextNode(item), el('span', '', t.coming));
          }
          list.append(entry);
        });
        panel.append(list);
        return panel;
      }
      case 'notes': {
        const panel = el('div', 'panel notes');
        const label = el('label', '', t.notesLabel + ' · ' + t.notes);
        const field = el('textarea');
        field.id = 'notes';
        label.htmlFor = field.id;
        const key = 'notes:' + episode.id;
        field.value = saved(key) || '';
        field.addEventListener('input', () => save(key, field.value));
        panel.append(label, field);
        return panel;
      }
    }
  }
  function openMenu() {
    if (!episode) return;
    const t = ui();
    const menu = $('menuItems');
    menu.replaceChildren();
    if (catalog.length > 1) {
      menu.append(el('h3', '', t.episodes));
      for (const entry of catalog) {
        menu.append(action(translated(entry.title), () => {
          dialog.close();
          current({id:entry.id,page:1});
        }, 'jump'));
      }
    }
    menu.append(el('h3', '', t.pages));
    episode.pages.forEach((item, i) => {
      const jump = action('', () => {
        dialog.close();
        current({page: i + 1});
      }, 'jump');
      jump.append(el('span', '', i + 1), document.createTextNode(translated(item.title)));
      if (state.page === i + 1) jump.setAttribute('aria-current', 'page');
      menu.append(jump);
    });
    dialog.showModal();
    menu.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  }
  $('languages').addEventListener('change', event => current({lang:event.target.value}, {moveFocus:false}));
  $('home').addEventListener('click', () => current({page:1,mode:'flow'}));
  $('contents').addEventListener('click', openMenu);
  $('position').addEventListener('click', openMenu);
  $('close').addEventListener('click', () => dialog.close());
  $('flow').addEventListener('click', () => current({mode:'flow'}));
  $('original').addEventListener('click', () => current({mode:'original'}));
  $('prev').addEventListener('click', () => current({page:state.page - 1}));
  $('next').addEventListener('click', () => current({page:state.page + 1}));
  document.addEventListener('keydown', (event) => {
    if (!episode || dialog.open || event.altKey || event.metaKey || event.ctrlKey ||
        event.target.closest('textarea, input, [contenteditable], .print-scroll.zoomed')) return;
    if (event.key === 'ArrowLeft' && state.page > 1) current({page:state.page - 1});
    if (event.key === 'ArrowRight' && state.page < episode.pages.length) current({page:state.page + 1});
  });
  window.addEventListener('hashchange', () => {
    const next = fromURL();
    if (Object.keys(state).some(key => state[key] !== next[key])) select(next, {write:false,moveFocus:true});
  });
  select(fromURL(), {write:false});
})();
