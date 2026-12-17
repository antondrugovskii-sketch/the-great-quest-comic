(() => {
  const $ = (id) => document.getElementById(id);
  const locale = window.questLocales;
  const catalog = window.questCatalog;
  const frames = window.questFrames;
  const seriesById = new Map(catalog.map(series => [series.id, series]));
  const releases = new Map(catalog.flatMap(series =>
    series.episodes.map(release => [release.id, {...release, series}])
  ));
  const article = $('page');
  const dialog = $('menu');
  const save = (key, value) => {
    try { localStorage.setItem('great-quest:' + key, value); } catch {}
  };
  const saved = (key) => {
    try { return localStorage.getItem('great-quest:' + key); } catch { return null; }
  };
  const state = {id: null, seriesId: null, lang: 'ru', mode: 'flow', page: 1, part: 1};
  const scripts = new Map();
  const openSeriesPanels = new Map();
  let episode;
  let order = [];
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
  function artwork(src, alt, className) {
    const frame = el('figure', 'comic-frame ' + className);
    const format = frames[src];
    if (format?.contain) {
      frame.classList.add('comic-frame--contained');
      frame.style.setProperty('--frame-tone', format.tone);
      frame.style.setProperty('--frame-image', 'url("' + src + '")');
    } else if (format) frame.style.setProperty('--frame-focus', format.focus + '%');
    const img = el('img');
    img.src = src;
    img.alt = alt;
    img.decoding = 'async';
    frame.append(img);
    return frame;
  }
  function art(src, alt, repeated = false) {
    return artwork(asset(src), alt, repeated ? 'art scene-context' : 'art');
  }
  function load(id) {
    if (window.questEpisodes?.[id]) return Promise.resolve(window.questEpisodes[id]);
    if (!scripts.has(id)) {
      const script = el('script');
      script.src = 'episodes/' + id + '/episode.js?v=15';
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
  const episodePath = (id, file) => 'episodes/' + id + '/' + file;
  const route = (id, lang, page, mode = 'flow', part = 1) =>
    id ? '#' + [id, lang, page, mode === 'original' ? 'original' : 'read'].join('/') +
      (mode === 'flow' && part > 1 ? '/' + part : '') : '#library/' + lang;
  const seriesRoute = (id, lang) => '#series/' + id + '/' + lang;
  const cutsFor = (page) => (state.mode === 'flow' && episode?.readingCuts?.[page]) || [];
  const partCount = (page) => cutsFor(page).length + 1;
  function goLink(text, href, className) {
    const link = el('a', className, text);
    link.href = href;
    return link;
  }
  function download(release, text, className = 'download-link') {
    const file = release?.downloads?.[state.lang];
    if (!file) return null;
    const src = episodePath(release.id, file);
    const link = goLink(text, release.printRevision ? src + '?v=' + release.printRevision : src, className);
    link.download = file.split('/').pop();
    return link;
  }
  async function select(next, {write = true, moveFocus = false} = {}) {
    const request = ++selection;
    if (state.seriesId) openSeriesPanels.set(state.seriesId,
      [...article.querySelectorAll('details[data-series-panel][open]')].map(panel => panel.dataset.seriesPanel));
    if (next.id && (!episode || next.id !== episode.id)) article.setAttribute('aria-busy', 'true');
    try {
      const loaded = next.id ? await load(next.id) : null;
      if (request !== selection) return;
      const page = loaded ? Math.max(1, Math.min(loaded.pages.length, Number(next.page ?? loaded.firstStory) || 1)) : 1;
      const entryType = loaded?.pages[page - 1]?.blocks[0]?.type;
      const seriesRedirect = next.mode === 'flow' && loaded?.readingOrder &&
        !loaded.readingOrder.includes(page) && !['cover', 'opener'].includes(entryType);
      episode = seriesRedirect ? null : loaded;
      if (seriesRedirect) {
        const seriesId = releases.get(next.id).series.id;
        next = {...next, id:null, seriesId};
        if (entryType === 'imprint') openSeriesPanels.set(seriesId,
          [...(openSeriesPanels.get(seriesId) || []), 'about']);
      }
      const available = Object.keys(locale).filter(lang =>
        !episode || episode.pages.every(p => p.title[lang] && p.original[lang])
      );
      const lang = available.includes(next.lang) ? next.lang : available[0];
      Object.assign(state, next, {lang, page: episode ? page : 1});
      state.part = Math.max(1, Math.min(partCount(state.page), Number(next.part) || 1));
      order = state.mode === 'flow' ? episode?.readingOrder : undefined;
      order ??= episode?.pageOrder ?? episode?.pages.map((_, index) => index + 1) ?? [];
      renderShell(available);
      if (episode) render();
      else if (state.seriesId) renderSeries(seriesById.get(state.seriesId));
      else renderLibrary();
      article.setAttribute('aria-busy', 'false');
      if (write || seriesRedirect) {
        const hash = state.seriesId ? seriesRoute(state.seriesId, state.lang) : route(state.id, state.lang, state.page, state.mode, state.part);
        if (!moveFocus || seriesRedirect) history.replaceState(null, '', hash);
        else location.hash = hash;
      }
      save('lang', state.lang);
      if (episode) {
        save('mode', state.mode);
        const lastKey = 'last:' + state.id;
        if (order.indexOf(state.page) >= order.indexOf(episode.firstStory) &&
            (state.mode === 'flow' || Number(saved(lastKey)) !== state.page)) {
          save(lastKey, state.page);
          save('last-part:' + state.id, state.part);
        }
      }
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
    const part = patch.part ?? ('page' in patch ? 1 : state.part);
    return select({...state, ...patch, part}, opts);
  }
  function fromURL() {
    const [id, second, page, mode, part] = location.hash.slice(1).split('/');
    const seriesId = id === 'series' && seriesById.has(second) ? second : null;
    const lang = id === 'series' ? page : second;
    const storedLang = saved('lang');
    return {
      id: releases.has(id) ? id : null,
      seriesId,
      lang: locale[lang] ? lang : (locale[storedLang] ? storedLang : 'ru'),
      mode: mode === 'original' || (releases.has(id) && !mode && saved('mode') === 'original') ? 'original' : 'flow',
      page: /^\d+$/.test(page || '') ? Number(page) : 1,
      part: /^\d+$/.test(part || '') ? Number(part) : 1
    };
  }
  function renderShell(available) {
    const t = ui();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t.direction;
    $('brand').textContent = t.home;
    $('skip').textContent = t.skip;
    $('home').setAttribute('aria-label', t.home);
    $('languages').setAttribute('aria-label', t.language);
    $('languages').replaceChildren(...available.map(lang => {
      const option = el('option', '', locale[lang].label);
      option.value = lang;
      option.lang = lang;
      return option;
    }));
    $('languages').value = state.lang;
    $('readerTools').hidden = !episode;
    $('dock').hidden = !episode;
    document.body.classList.toggle('print-fit', !!episode && state.mode === 'original');
    article.classList.toggle('swipe-reader', !!episode && state.mode === 'flow');
    if (!episode) article.classList.remove('scene-reader');
    const back = $('seriesBack');
    back.hidden = !episode && !state.seriesId;
    if (episode || state.seriesId) {
      const backLabel = episode ? t.seriesEpisodes : t.allSeries;
      back.textContent = '← ' + backLabel;
      back.setAttribute('aria-label', backLabel);
    }
    article.classList.toggle('library', !episode);
  }
  function renderLibrary() {
    const t = ui();
    document.title = t.library;
    const list = el('div', 'library-grid');
    for (const series of catalog) {
      const section = el('section', 'library-series');
      if (series.cover) {
        section.append(artwork(series.cover.src, translated(series.cover.alt) || '', 'series-art'));
      }
      section.classList.toggle('library-series--upcoming', !series.episodes.length);
      const header = el('header', 'series-head');
      header.append(el('p', 'series-count', t.count(series.count)), el('h2', '', translated(series.title)));
      if (series.description) header.append(el('p', 'series-description', translated(series.description)));
      section.append(header);
      const controls = el('div', 'series-actions');
      const open = action(t.showEpisodes, () => current({id:null,seriesId:series.id,page:1,mode:'flow'}), 'action series-button');
      open.setAttribute('aria-label', t.showEpisodes + ' · ' + translated(series.title));
      controls.append(open);
      section.append(controls);
      list.append(section);
    }
    article.replaceChildren(el('h1', 'library-title', t.library), list);
  }
  function renderSeries(series) {
    const t = ui();
    const title = translated(series.title);
    document.title = title + ' · ' + t.episodes;
    const heading = el('header', 'series-detail');
    const text = el('div');
    text.append(el('p', 'eyebrow', t.count(series.count)), el('h1', '', title));
    if (series.description) text.append(el('p', 'series-description', translated(series.description)));
    if (series.cover) {
      heading.append(artwork(series.cover.src, translated(series.cover.alt) || '', 'series-thumbnail'));
    }
    heading.append(text);
    const entries = new Map(series.episodes.map(release => [release.number, release]));
    const planned = translated(series.planned) || [];
    const list = el('ol', 'series-episode-list');
    for (let number = 1; number <= series.count; number++) {
      const release = entries.get(number);
      const item = el('li', 'episode-entry');
      item.classList.toggle('episode-entry--available', !!release);
      const numeral = el('span', 'episode-number', String(number).padStart(2, '0'));
      numeral.setAttribute('aria-hidden', 'true');
      const name = release ? translated(release.title) : planned[number - 1];
      const body = el('div', 'episode-info');
      body.append(el('h2', '', name || t.untitledEpisode(number)));
      item.append(numeral, body);
      if (release) {
        const actions = el('div', 'release-actions');
        const last = Number(saved('last:' + release.id));
        const lastPart = Number(saved('last-part:' + release.id)) || 1;
        const enter = (page, part = 1) => current({id:release.id,seriesId:null,mode:'flow',page,part});
        actions.append(action(t.start, () => enter(null), 'action quest-button'));
        if (last) actions.append(action(t.resume, () => enter(last,lastPart), 'action secondary quest-button'));
        const pdf = download(release, t.download);
        if (pdf) actions.append(pdf);
        body.append(actions);
      } else item.append(el('span', 'series-coming', t.coming));
      list.append(item);
    }
    const panelState = openSeriesPanels.get(series.id) || [];
    const about = translated(series.about);
    const guide = translated(series.mentorGuide);
    article.replaceChildren(heading);
    if (about) {
      const details = el('details', 'series-about');
      details.dataset.seriesPanel = 'about';
      details.open = panelState.includes('about');
      const body = el('div', 'mentor-body');
      body.append(el('p', '', about.summary));
      if (about.credits?.length) {
        const credits = el('div', 'series-credits');
        credits.append(el('h2', '', t.editionCredits), ...about.credits.map(line => el('p', '', line)));
        body.append(credits);
      }
      details.append(el('summary', '', t.aboutSeries), body);
      article.append(details);
    }
    if (guide) {
      const details = el('details', 'mentor-guide');
      details.dataset.seriesPanel = 'mentor';
      details.open = panelState.includes('mentor');
      const body = el('div', 'mentor-body');
      const steps = el('ol', 'mentor-steps');
      for (const [title, text] of [[t.mentorRead, guide.read], [t.mentorDiscuss, guide.discuss], [t.mentorPractice, guide.practice]]) {
        const step = el('li');
        step.append(el('h2', '', title), el('p', '', text));
        steps.append(step);
      }
      body.append(el('p', '', guide.intro), steps);
      details.append(el('summary', '', t.mentors), body);
      article.append(details);
    }
    article.append(el('h2', 'series-list-title', t.episodes), list);
  }
  function render() {
    const t = ui();
    const page = episode.pages[state.page - 1];
    const position = order.indexOf(state.page) + 1;
    const release = releases.get(state.id);
    const epLabel = t.episode(release.number, release.series.count);
    const title = translated(page.title);
    const cuts = cutsFor(state.page);
    const screens = cuts.length + 1;
    const screenLabel = screens > 1 ? t.readingPart(state.part, screens) : '';
    const menuTitle = state.mode === 'original' ? t.contents : t.pages;
    const positionLabel = position ? position + ' / ' + order.length :
      page.blocks[0]?.type === 'cover' ? t.coverPage : t.openerPage;
    document.title = translated(episode.series) + ' — ' + title;
    for (const [id, text] of Object.entries({contents: menuTitle, flow: t.flow, original: t.original, prevText: t.prev, nextText: t.next,
      position: positionLabel, menuTitle})) $(id).textContent = text;
    for (const [id, text] of Object.entries({modes: t.mode, dock: t.pages,
      position: [position ? t.page + ' ' + positionLabel : positionLabel, screenLabel, menuTitle].filter(Boolean).join(' · '),
      close: t.close})) $(id).setAttribute('aria-label', text);
    for (const mode of ['flow','original']) $(mode).setAttribute('aria-pressed', mode === state.mode);
    $('prev').disabled = position <= 1 && state.part === 1;
    $('next').disabled = position === order.length && state.part === screens;
    const heading = el('header', 'chapter-head');
    const line = el('div', 'chapter-kicker');
    line.append(el('p', 'eyebrow', epLabel));
    if (screenLabel) line.append(el('p', 'screen-position', screenLabel));
    heading.append(line, el('h1', '', title));
    article.classList.toggle('scene-reader', screens > 1);
    $('original').title = t.originalHelp;
    if (state.mode === 'original') {
      const frame = el('div', 'print-scroll');
      const image = el('img', 'print-image');
      image.alt = t.page + ' ' + position + ' · ' + title;
      const printSrc = asset(translated(page.original));
      image.src = release.printRevision ? printSrc + '?v=' + release.printRevision : printSrc;
      const tools = el('div', 'print-controls');
      const zoom = action(t.zoom, () => {
        const active = frame.classList.toggle('zoomed');
        frame.tabIndex = active ? 0 : -1;
        zoom.textContent = active ? t.fit : t.zoom;
        zoom.setAttribute('aria-expanded', active);
        if (!active) frame.scrollTo(0, 0);
      }, '');
      zoom.setAttribute('aria-expanded', 'false');
      zoom.setAttribute('aria-controls', 'printPage');
      frame.id = 'printPage';
      frame.setAttribute('aria-label', image.alt);
      const explanation = el('details', 'print-explanation');
      explanation.append(el('summary', '', t.originalAbout), el('p', 'format-help', t.originalHelp));
      const pdf = download(release, t.download);
      if (pdf) {
        pdf.setAttribute('aria-label', t.downloadOriginal);
        tools.append(pdf);
      }
      tools.append(zoom, explanation);
      frame.append(image);
      article.replaceChildren(heading, tools, frame);
      return;
    }
    const first = page.blocks[0];
    if (first?.type === 'cover') {
      const cover = el('section', 'cover');
      const image = artwork(asset(first.src), '', 'cover-art');
      image.firstElementChild.fetchPriority = 'high';
      const headline = el('div', 'cover-copy');
      headline.append(el('p', 'eyebrow', epLabel), el('h1', '', title), el('p', '', translated(first.text)));
      const buttons = el('div', 'cover-actions');
      const last = Number(saved('last:' + state.id));
      const lastPart = Number(saved('last-part:' + state.id)) || 1;
      buttons.append(action(t.start, () => current({page: episode.firstStory})));
      if (last > 0 && last <= episode.pages.length && (last !== episode.firstStory || lastPart > 1)) {
        buttons.append(action(t.resume, () => current({page:last,part:lastPart}), 'action secondary'));
      }
      headline.append(buttons);
      cover.append(image, headline);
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
    const firstBlock = cuts[state.part - 2] ?? 0;
    const afterLast = cuts[state.part - 1] ?? page.blocks.length;
    const blocks = page.blocks.slice(firstBlock, afterLast);
    let content = body;
    let ownArt;
    let frameCaption;
    let dialogue;
    if (screens > 1) {
      ownArt = blocks.find(block => block.type === 'art');
      const visual = ownArt || page.blocks.slice(0, firstBlock).findLast(block => block.type === 'art') ||
        page.blocks.find(block => block.type === 'art');
      const lines = blocks.filter(block => block.type === 'speech');
      if (visual && lines.length) {
        dialogue = dialoguePanel(visual, lines, t);
        body.append(dialogue);
      } else if (visual) {
        const frame = art(visual.src, translated(visual.alt), !ownArt);
        if (frames[asset(visual.src)]?.withCaption) {
          frameCaption = blocks.find(block => block.type === 'example');
          if (frameCaption) {
            frame.classList.add('comic-frame--example');
            frame.prepend(el('p', 'block-label frame-label', translated(frameCaption.heading)));
            const caption = el('figcaption', 'frame-caption');
            caption.append(el('p', '', translated(frameCaption.text)));
            frame.append(caption);
          }
        }
        body.append(frame);
      }
      content = el('div', 'scene-copy');
    }
    for (const block of blocks) {
      if (block === ownArt || block === frameCaption || (dialogue && block.type === 'speech')) continue;
      const node = renderBlock(block, t);
      if (node) content.append(node);
    }
    if (content !== body && content.childElementCount) body.append(content);
    article.replaceChildren(heading, body);
  }
  function dialoguePanel(visual, lines, t) {
    const panel = el('div', 'dialogue-panel');
    panel.classList.toggle('dialogue-panel--solo', lines.length === 1);
    const frame = art(visual.src, translated(visual.alt));
    frame.classList.add('dialogue-art');
    const containedRatio = frames[asset(visual.src)]?.contain;
    const artFraction = containedRatio ? Math.min(1, containedRatio * .75) : 1;
    const leftmost = Math.min(...lines.map(line => line.anchor ?? .5));
    panel.append(frame);
    lines.forEach((line, index) => {
      const anchor = line.anchor ?? .5;
      const bubble = renderBlock(line, t);
      bubble.classList.add('speech-balloon');
      const position = (1 - artFraction) / 2 + anchor * artFraction;
      bubble.style.setProperty('--speaker-x', (position * 100).toFixed(2) + '%');
      bubble.dataset.edge = line.below || index > 0 ? 'below' : 'above';
      bubble.dataset.side = (lines.length === 1 ? anchor < .5 : anchor === leftmost) ? 'left' : 'right';
      if (bubble.dataset.edge === 'above') panel.insertBefore(bubble, frame);
      else panel.append(bubble);
    });
    return panel;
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
            const release = releases.get(state.id).series.episodes.find(e => e.number === index + 1);
            if (release) {
              const link = el('a', '', item);
              link.href = route(release.id, state.lang, release.id === state.id ? episode.firstStory - 1 : 1);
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
    menu.append(el('h3', '', t.pages));
    order.forEach((page, i) => {
      const item = episode.pages[page - 1];
      const jump = action('', () => {
        dialog.close();
        current({page});
      }, 'jump');
      jump.append(el('span', '', i + 1), document.createTextNode(translated(item.title)));
      if (state.page === page) jump.setAttribute('aria-current', 'page');
      menu.append(jump);
    });
    dialog.showModal();
    menu.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  }
  $('languages').addEventListener('change', event => current({lang:event.target.value}, {moveFocus:false}));
  $('skip').addEventListener('click', event => {
    event.preventDefault();
    article.focus();
    article.scrollIntoView();
  });
  $('home').addEventListener('click', () => current({id:null,seriesId:null,page:1,mode:'flow'}));
  $('seriesBack').addEventListener('click', () => current({
    id:null, seriesId:episode ? releases.get(state.id).series.id : null, page:1, mode:'flow'
  }));
  $('contents').addEventListener('click', openMenu);
  $('position').addEventListener('click', openMenu);
  $('close').addEventListener('click', () => dialog.close());
  $('flow').addEventListener('click', () => current({mode:'flow'}));
  $('original').addEventListener('click', () => current({mode:'original'}));
  function turn(offset) {
    const part = state.part + offset;
    if (part >= 1 && part <= partCount(state.page)) {
      current({part});
      return;
    }
    const page = order[order.indexOf(state.page) + offset];
    if (page) current({page, part:offset < 0 ? partCount(page) : 1});
  }
  $('prev').addEventListener('click', () => turn(-1));
  $('next').addEventListener('click', () => turn(1));
  let swipe;
  document.addEventListener('pointerdown', (event) => {
    swipe = null;
    if (!episode || state.mode !== 'flow' || dialog.open || !event.isPrimary || event.pointerType !== 'touch' ||
        event.target.closest('.masthead, #readerTools, #dock, a, button, textarea, input, select, [contenteditable]')) return;
    swipe = {id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  document.addEventListener('pointercancel', () => { swipe = null; });
  document.addEventListener('pointerup', (event) => {
    if (swipe?.id !== event.pointerId) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const forward = ui().direction === 'rtl' ? dx > 0 : dx < 0;
      turn(forward ? 1 : -1);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (!episode || dialog.open || event.altKey || event.metaKey || event.ctrlKey ||
        event.target.closest('textarea, input, select, [contenteditable], .print-scroll.zoomed')) return;
    if (event.key === 'ArrowLeft') turn(-1);
    if (event.key === 'ArrowRight') turn(1);
  });
  window.addEventListener('hashchange', () => {
    const next = fromURL();
    if (Object.keys(state).some(key => state[key] !== next[key])) select(next, {write:false,moveFocus:true});
  });
  select(fromURL(), {write:false});
})();
