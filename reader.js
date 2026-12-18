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
  const settings = $('settings');
  const viewer = $('viewer');
  const controls = ['masthead', 'readerTools', 'dock'];
  let focusedReading = false;
  let size = 100;
  let prefetch;
  let stopSpeechLayout;
  let stopPrintLayout;
  const save = (key, value) => {
    try { localStorage.setItem('great-quest:' + key, value); } catch {}
  };
  const saved = (key) => {
    try { return localStorage.getItem('great-quest:' + key); } catch { return null; }
  };
  const state = {id: null, seriesId: null, seriesEpisode: null, lang: 'ru', mode: 'flow', page: 1, part: 1};
  const scripts = new Map();
  const openSeriesPanels = new Map();
  let episode;
  let order = [];
  let selection = 0;
  const ui = () => locale[state.lang];
  const translated = (value) => value?.[state.lang] ?? value?.ru ?? Object.values(value ?? {})[0];
  const asset = (src) => 'episodes/' + state.id + '/' + src;
  const spokenPhrases = {
    'E02-P10-02-line-1': {ru: 'к Отцу?', en: 'the Father?'},
    'E04-P04-01-line-1': {ru: 'сможешь прийти?', en: 'still make it?'},
    'E08-P02-02-line-1': {en: 'to immerse'},
  };
  const innerSpeech = new Set(['E04-P03-01-line-1', 'E10-P01-01-line-1', 'E11-P08-01-line-1', 'E07-P01-02-line-1']);
  const quietPrayer = new Set(['E03-P05-02-line-1', 'E10-P03-01-line-1', 'E11-P09-01-line-1', 'E07-P07-04-line-1']);
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function action(text, handler, className = 'action') {
    const button = el('button', className, text);
    button.type = 'button';
    button.addEventListener('click', handler);
    return button;
  }
  function imageElement(src, alt, format = {}, className = '') {
    const image = el('img', className);
    if (format.width && format.height) {
      image.width = format.width;
      image.height = format.height;
    }
    image.alt = alt;
    image.decoding = 'async';
    if (src) image.src = src;
    return image;
  }
  function useResponsiveArt(image, src, format = {}, sizes) {
    if (!format.widths?.length) return;
    const variants = format.widths.map(width => src.replace(/\.webp$/, '-' + width + 'w.webp') + ' ' + width + 'w');
    image.sizes = sizes || (format.layout === 'portrait' ? 'min(100vw, 528px)' : 'min(100vw, 1040px)');
    image.srcset = [...variants, src + ' ' + format.width + 'w'].join(', ');
  }
  function handleImageError(container, image) {
    const source = image.getAttribute('src');
    image.addEventListener('error', () => {
      const alternate = image.parentElement.querySelector('source');
      if (alternate && image.currentSrc === new URL(alternate.srcset, document.baseURI).href) {
        alternate.remove();
        return;
      }
      if (image.srcset) {
        image.removeAttribute('srcset');
        return;
      }
      image.hidden = true;
      const notice = el('div', 'image-error');
      notice.setAttribute('role', 'status');
      notice.append(el('p', '', ui().imageError), action(ui().retry, () => {
        notice.remove();
        image.hidden = false;
        image.src = source + (source.includes('?') ? '&' : '?') + 'retry=' + Date.now();
      }, 'action secondary'));
      container.append(notice);
    });
  }
  function openImage(image) {
    const t = ui();
    const alternate = image.parentElement.querySelector('source');
    const mobile = alternate && image.currentSrc === new URL(alternate.srcset, document.baseURI).href;
    const format = mobile ? alternate : image;
    const enlarged = imageElement(mobile ? image.currentSrc : image.src, image.alt, {
      width: Number(format.getAttribute('width')), height: Number(format.getAttribute('height'))
    });
    const visual = el('div', 'art-visual');
    const inset = image.closest('.art-visual')?.querySelector('.art-inset');
    visual.append(enlarged);
    if (inset) {
      visual.style.setProperty('--image-ratio', enlarged.width / enlarged.height);
      visual.style.setProperty('--image-width', enlarged.width + 'px');
      visual.append(inset.cloneNode(true));
    }
    $('viewerTitle').textContent = image.alt || t.fullImage;
    $('viewerZoom').setAttribute('aria-label', t.zoom);
    $('viewerImage').replaceChildren(visual);
    setViewerZoom(false);
    handleImageError(visual, enlarged);
    viewer.showModal();
  }
  function artwork(src, alt, className, inset, priority = false) {
    const format = frames[src] || {};
    const frame = el('figure', 'comic-frame ' + className);
    frame.dataset.layout = format.layout || 'landscape';
    if (format.width && format.height) frame.style.setProperty('--art-ratio', format.width / format.height);
    const img = imageElement(null, alt, format);
    if (priority) img.fetchPriority = 'high';
    else if (className === 'release-cover') img.loading = 'lazy';
    const thumbnailSizes = {
      'series-thumbnail': '84px',
      'release-cover': window.lumenEntryAssets.releaseCoverSizes,
      'cover-art': 'min(100vw, 384px)'
    };
    useResponsiveArt(img, src, format, thumbnailSizes[className]);
    const visual = el('div', 'art-visual');
    if (format.mobile) {
      const picture = el('picture');
      const alternate = el('source');
      alternate.media = '(max-width: 36rem), (width < 64rem) and (orientation: portrait)';
      alternate.srcset = format.mobile.src;
      alternate.width = format.mobile.width;
      alternate.height = format.mobile.height;
      picture.append(alternate, img);
      visual.append(picture);
    } else {
      visual.append(img);
    }
    img.src = src;
    handleImageError(visual, img);
    if (inset) {
      const panel = el('div', 'art-inset');
      const [left, top, width, height] = inset.bounds;
      panel.style.inset = [top, 100 - left - width, 100 - top - height, left].map(value => value + '%').join(' ');
      panel.setAttribute('aria-hidden', 'true');
      const items = el('ul');
      items.append(...translated(inset.items).map(item => el('li', '', item)));
      panel.append(el('p', 'art-inset-heading', translated(inset.heading)), items);
      visual.append(panel);
    }
    frame.append(visual);
    return frame;
  }
  function readerArtSource(src) {
    const source = asset(src);
    return frames[source]?.reader ?? source;
  }
  function setSceneBackdrop(panel, image) {
    const setBackdrop = () => {
      if (!image.naturalWidth) return;
      const root = new URL('.', document.baseURI);
      const picture = new URL(image.currentSrc);
      const path = picture.origin === root.origin && picture.pathname.startsWith(root.pathname)
        ? picture.pathname.slice(root.pathname.length) + picture.search : picture.href;
      panel.style.setProperty('--scene-art', `url(${JSON.stringify(path)})`);
    };
    image.addEventListener('load', setBackdrop);
    if (image.complete) setBackdrop();
  }
  function art(block, repeated = false) {
    return artwork(readerArtSource(block.src), translated(block.alt), repeated ? 'art scene-context' : 'art', block.inset);
  }
  function load(id) {
    if (window.questEpisodes?.[id]) return Promise.resolve(window.questEpisodes[id]);
    if (!scripts.has(id)) {
      const script = el('script');
      script.src = 'episodes/' + id + '/episode.js?v=20261218fullaudit';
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
      (part > 1 ? '/' + part : '') : '#library/' + lang;
  const seriesRoute = (id, lang, number) => '#series/' + id + '/' + lang + (number ? '/' + number : '');
  const readingStart = (data) => data.readingOrder?.[0] ?? data.firstStory ?? 1;
  const cutsFor = (page, data = episode) => data?.readingCuts?.[page] || [];
  const partCount = (page, data = episode) => cutsFor(page, data).length + 1;
  function blocksForPart(page, part) {
    const cuts = cutsFor(page);
    return episode.pages[page - 1].blocks.slice(cuts[part - 2] ?? 0, cuts[part - 1]);
  }
  function passageLink(page, blockId, label) {
    const index = episode.pages[page-1]?.blocks.findIndex(block => block.id === blockId);
    if (!(index >= 0)) return null;
    const part = cutsFor(page).filter(cut => cut <= index).length+1;
    const link = goLink(label, route(state.id, state.lang, page, 'flow', part), 'download-link');
    link.dataset.readingTarget = '';
    return link;
  }
  const scenesIn = (pages, data = episode) => pages.reduce((total, page) => total + partCount(page, data), 0);
  function adjacent(offset) {
    const part = state.part + offset;
    if (state.mode === 'flow' && part >= 1 && part <= partCount(state.page)) {
      return {page: state.page, part};
    }
    const index = order.indexOf(state.page);
    const page = order[index + offset];
    if (page) return {page, part: state.mode === 'flow' && offset < 0 ? partCount(page) : 1};
  }
  function prefetchNext() {
    const next = adjacent(1);
    if (!next) return;
    const page = episode.pages[next.page - 1];
    const cuts = cutsFor(next.page);
    const first = cuts[next.part - 2] ?? 0;
    const visuals = page.blocks.slice(first, cuts[next.part - 1]);
    const visual = visuals.find(block => block.src) ||
      page.blocks.slice(0, first).findLast(block => block.src) || page.blocks.find(block => block.src);
    const src = state.mode === 'original' ? printURL(page) : visual && readerArtSource(visual.src);
    if (src && prefetch?.getAttribute('src') !== src) {
      prefetch = new Image();
      prefetch.fetchPriority = 'low';
      if (state.mode === 'flow') useResponsiveArt(prefetch, src, frames[src]);
      prefetch.src = src;
    }
  }
  function printURL(page) {
    const revision = releases.get(state.id).printRevision;
    return asset(translated(page.original)) + (revision ? '?v=' + revision : '');
  }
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
      const page = loaded ? Math.max(1, Math.min(loaded.pages.length, next.page ?? readingStart(loaded))) : 1;
      const entryType = loaded?.pages[page - 1]?.blocks[0]?.type;
      const inSupplement = next.mode === 'flow' && loaded?.supplementOrder?.includes(page);
      const seriesRedirect = next.mode === 'flow' && loaded?.readingOrder &&
        !loaded.readingOrder.includes(page) && !inSupplement && !['cover', 'opener'].includes(entryType);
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
      order = state.mode === 'flow' ? (inSupplement ? episode.supplementOrder : episode?.readingOrder) : undefined;
      order ??= episode?.pageOrder ?? episode?.pages.map((_, index) => index + 1) ?? [];
      renderShell(available);
      stopSpeechLayout?.();
      stopSpeechLayout = undefined;
      stopPrintLayout?.();
      stopPrintLayout = undefined;
      if (episode) {
        render();
        requestAnimationFrame(prefetchNext);
      }
      else if (state.seriesId) renderSeries(seriesById.get(state.seriesId));
      else renderLibrary();
      article.setAttribute('aria-busy', 'false');
      if (write || seriesRedirect) {
        const hash = state.seriesId ? seriesRoute(state.seriesId, state.lang, state.seriesEpisode) :
          route(state.id, state.lang, state.page, state.mode, state.part);
        if (!moveFocus || seriesRedirect) history.replaceState(null, '', hash);
        else location.hash = hash;
      }
      save('lang', state.lang);
      if (episode) {
        save('mode', state.mode);
        const lastKey = 'last:' + state.id;
        const reading = episode.readingOrder || order;
        if (reading.includes(state.page) &&
            (state.mode === 'flow' || reading.indexOf(state.page) >= reading.indexOf(episode.firstStory))) {
          save(lastKey, state.page);
          save('last-part:' + state.id, state.part);
        }
      }
      const entry = state.seriesEpisode && $('episode-entry-' + state.seriesEpisode);
      if (entry) {
        entry.focus({preventScroll: true});
        entry.scrollIntoView({block: 'center'});
      } else if (moveFocus) {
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
    const seriesEpisode = 'seriesId' in patch ? patch.seriesEpisode ?? null : state.seriesEpisode;
    return select({...state, ...patch, part, seriesEpisode}, opts);
  }
  function fromURL() {
    const [id, second, page, mode, part] = location.hash.slice(1).split('/');
    const seriesId = id === 'series' && seriesById.has(second) ? second : null;
    const lang = id === 'series' ? page : second;
    const storedLang = saved('lang');
    return {
      id: releases.has(id) ? id : null,
      seriesId,
      seriesEpisode: seriesId && /^\d+$/.test(mode || '') ? Number(mode) : null,
      lang: window.lumenLanguages.choose(lang, storedLang),
      mode: mode === 'original' || (releases.has(id) && !mode && saved('mode') === 'original') ? 'original' : 'flow',
      page: /^\d+$/.test(page || '') ? Number(page) : 1,
      part: /^\d+$/.test(part || '') ? Number(part) : 1
    };
  }
  function renderShell(available) {
    const t = ui();
    if (!document.documentElement.hasAttribute('data-welcome-entry')) {
      document.documentElement.lang = state.lang;
      document.documentElement.dir = t.direction;
    }
    $('skip').textContent = t.skip;
    $('home').setAttribute('aria-label', 'LUMEN · ' + (!episode && !state.seriesId
      ? window.lumenLanguages.welcome(state.lang).home : t.home));
    document.body.classList.toggle('reading', !!episode);
    window.lumenTheme.localize(t);
    const support = $('supportNav');
    const supportLabel = window.lumenLanguages.welcome(state.lang).support;
    support.href = 'support/index.html?lang=' + state.lang;
    support.title = supportLabel;
    support.setAttribute('aria-label', supportLabel);
    support.lastElementChild.textContent = supportLabel;
    $('languages').setAttribute('aria-label', t.language);
    $('languages').replaceChildren(...available.map(lang => {
      const option = el('option', '', locale[lang].label);
      option.value = lang;
      option.lang = lang;
      return option;
    }));
    $('languages').value = state.lang;
    $('languages').classList.toggle('short-language', !!episode);
    if (episode) [...$('languages').options].forEach(option => {
      option.label = locale[option.value].short;
    });
    $('settingsOpen').setAttribute('aria-label', t.settings);
    $('settingsTitle').textContent = t.settings;
    $('textSizeLabel').textContent = t.textSize;
    $('showControls').textContent = t.showControls;
    $('focusToggle').textContent = t.hideControls;
    for (const id of ['settingsClose', 'viewerClose', 'releaseDescriptionClose']) $(id).setAttribute('aria-label', t.closeDialog);
    $('readerTitle').hidden = !episode;
    $('readerTitle').textContent = episode ? translated(episode.series) : '';
    if (!episode) focusedReading = false;
    applyFocusMode();
    $('readerTools').hidden = !episode;
    $('dock').hidden = !episode;
    document.body.classList.toggle('print-fit', !!episode && state.mode === 'original');
    article.classList.toggle('swipe-reader', !!episode && state.mode === 'flow');
    if (!episode) $('sceneStatus').textContent = '';
    const back = $('seriesBack');
    back.hidden = !episode && !state.seriesId;
    if (episode || state.seriesId) {
      const backLabel = episode ? t.seriesEpisodes : t.allSeries;
      back.textContent = episode ? '←' : '← ' + backLabel;
      back.title = backLabel;
      back.setAttribute('aria-label', backLabel);
    }
    article.classList.toggle('library', !episode);
  }
  function renderLibrary() {
    const t = ui();
    if (!document.documentElement.hasAttribute('data-welcome-entry')) {
      document.title = t.library + ' · LUMEN';
    }
    const list = el('div', 'library-grid');
    for (const series of catalog) {
      const title = translated(series.title);
      const section = el('section', 'library-series');
      section.dataset.collection = series.id;
      const href = 'index.html' + seriesRoute(series.id, state.lang);
      const stack = goLink('', href, 'collection-stack');
      stack.setAttribute('aria-label', t.showEpisodes + ' · ' + title);
      const collectionArt = (series.id === 'discipleship' ? 'foundations-' : 'house-') + state.lang;
      const photo = imageElement(null, '', {width: 900, height: 900}, 'collection-photo');
      const src = 'assets/collections/fan-' + collectionArt;
      photo.sizes = '(min-width: 42rem) 380px, (min-width: 30rem) 200px, 40vw';
      photo.srcset = src + '-480w.webp?v=series-titles 480w, ' + src + '.webp?v=series-titles 900w';
      photo.src = src + '.webp?v=series-titles';
      stack.append(photo);
      const header = el('header', 'series-head');
      header.append(el('p', 'series-count', t.count(series.count)), el('h2', '', title));
      if (series.subtitle) header.append(el('p', 'series-subtitle', translated(series.subtitle)));
      if (series.description) header.append(el('p', 'series-description', translated(series.description)));
      const controls = el('div', 'series-actions');
      controls.append(goLink(t.showEpisodes, href, 'action series-button'));
      const about = translated(series.about);
      if (about) {
        const info = el('button', 'action secondary series-trailer', t.aboutSeries);
        info.type = 'button';
        info.dataset.releaseDescription = about.summary;
        info.dataset.descriptionTitle = title;
        info.setAttribute('aria-haspopup', 'dialog');
        info.setAttribute('aria-controls', 'releaseDescription');
        controls.append(info);
      }
      section.append(stack, header, controls);
      list.append(section);
    }
    article.replaceChildren(el('h1', 'library-title', t.library), list);
  }
  function renderReadingGuide(series, open) {
    const t = ui();
    const guide = t.readingGuide;
    const details = el('details', 'mentor-guide');
    details.dataset.seriesPanel = 'mentor';
    details.open = open;

    const panels = el('ol', 'reading-guide-panels');
    const artworkNames = ['solo', 'family', 'group'];
    panels.tabIndex = 0;
    panels.setAttribute('aria-label', guide.title);
    guide.panels.forEach(([title, time, instructions, prompt], index) => {
      const panel = el('li', 'reading-guide-panel');
      const src = 'assets/reading-guide/' + artworkNames[index];
      const image = imageElement(null, '', {width: 576, height: 864}, 'reading-guide-art');
      image.loading = 'lazy';
      image.sizes = '(min-width: 64rem) 350px, (min-width: 40rem) 30vw, 85vw';
      image.srcset = src + '-384.webp 384w, ' + src + '.webp 576w';
      image.src = src + '.webp';
      const toggle = el('details', 'reading-guide-disclosure');
      const label = el('summary', 'reading-guide-label');
      const heading = el('span', 'reading-guide-heading');
      heading.append(el('span', 'reading-guide-time', time), el('span', 'reading-guide-title', title));
      label.append(image, heading);
      const body = el('div', 'reading-guide-panel-body');
      body.append(el('p', '', instructions), el('p', 'reading-guide-prompt', prompt));
      toggle.append(label, body);
      panel.append(toggle);
      panels.append(panel);
    });

    const first = series.episodes[0];
    const sample = first || releases.get('01');
    const explanation = el('div', 'reading-guide-note');
    explanation.append(el('h3', '', guide.example), el('p', '', translated(series.readingExample)), el('p', 'reading-guide-quick', guide.quick));
    const formats = el('div', 'reading-guide-note');
    const actions = el('div', 'reading-guide-actions');
    actions.append(goLink(first ? guide.browser : guide.sample, 'index.html' + route(sample.id, state.lang, 1), 'action secondary'));
    const pdf = download(sample, t.download);
    if (pdf) actions.append(pdf);
    formats.append(el('h3', '', guide.formats), el('p', '', first ? guide.formatHelp : guide.formatHelpUpcoming), actions);
    const notes = el('div', 'reading-guide-notes');
    notes.append(explanation, formats);
    const body = el('div', 'reading-guide');
    body.append(el('h2', '', guide.title), el('p', 'reading-guide-intro', guide.intro), panels, notes);
    details.append(el('summary', '', t.mentors), body);
    return details;
  }
  function renderSeries(series) {
    const t = ui();
    const title = translated(series.title);
    document.title = title + ' · ' + t.episodes;
    const heading = el('header', 'series-detail');
    const text = el('div');
    text.append(el('p', 'eyebrow', t.count(series.count)), el('h1', '', title));
    if (series.subtitle) text.append(el('p', 'series-subtitle', translated(series.subtitle)));
    if (series.description) text.append(el('p', 'series-description', translated(series.description)));
    const collectionPdf = series.collectionPdf?.[state.lang];
    if (collectionPdf) text.append(goLink(t.downloadCollection, collectionPdf, 'download-link series-download'));
    if (series.cover) {
      heading.append(artwork(series.cover.localizedSrc?.[state.lang] ?? series.cover.src, translated(series.cover.alt) || '', 'series-thumbnail'));
    }
    heading.append(text);
    const entries = new Map(series.episodes.map(release => [release.number, release]));
    const planned = translated(series.planned) || [];
    const list = el('ol', 'series-episode-list');
    for (let number = 1; number <= series.count; number++) {
      const release = entries.get(number);
      const preview = series.previews?.[number - 1];
      if (!release && !preview && !planned[number - 1]) continue;
      const item = el('li', 'episode-entry');
      item.id = 'episode-entry-' + number;
      if (number === state.seriesEpisode) item.tabIndex = -1;
      item.classList.toggle('episode-entry--available', !!release);
      item.classList.toggle('episode-entry--preview', !!preview);
      const numeral = el('span', 'episode-number', String(number).padStart(2, '0'));
      numeral.setAttribute('aria-hidden', 'true');
      const name = translated(release?.title ?? preview?.title) || planned[number - 1];
      const body = el('div', 'episode-info');
      const captionTitle = el('h2', '', name || t.untitledEpisode(number));
      if (release || preview) {
        const caption = el('div', 'release-heading');
        caption.append(numeral, captionTitle);
        body.append(caption);
        item.append(body);
      } else {
        body.append(captionTitle);
        item.append(numeral, body);
      }
      if (release) {
        const actions = el('div', 'release-actions');
        actions.translate = false;
        const last = Number(saved('last:' + release.id));
        const lastPart = Number(saved('last-part:' + release.id)) || 1;
        const enter = (page, part = 1) => current({id:release.id,seriesId:null,mode:'flow',page,part});
        const cover = release.tileCover ?? release.cover ?? release.catalogArt;
        if (cover) {
          const coverLink = goLink('', 'index.html' + route(release.id, state.lang, last || 1, 'flow', last ? lastPart : 1), 'release-cover-link');
          coverLink.setAttribute('aria-label', (last ? t.resume : t.start) + ' · ' + captionTitle.textContent);
          coverLink.append(artwork(cover.src, translated(cover.alt) || '', 'release-cover', undefined, number === 1));
          coverLink.addEventListener('click', event => {
            if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            enter(last || null, last ? lastPart : 1);
          });
          item.prepend(coverLink);
        }
        const description = translated(release.description || release.summary);
        if (description) {
          const preview = el('p', 'release-description', translated(release.summary) || description);
          const open = el('button', 'release-description-toggle', t.readDescription);
          open.type = 'button';
          open.dataset.releaseDescription = description;
          open.setAttribute('aria-haspopup', 'dialog');
          open.setAttribute('aria-controls', 'releaseDescription');
          body.append(preview, open);
        }
        const footer = el('div', 'release-footer');
        const meter = el('div', 'release-meter');
        if (last) {
          load(release.id).then(data => {
            const pages = data.readingOrder || data.pageOrder || data.pages.map((_, index) => index + 1);
            const index = pages.indexOf(last);
            if (index < 0 || !body.isConnected) return;
            const progress = el('progress', 'release-progress');
            progress.max = scenesIn(pages, data);
            progress.value = scenesIn(pages.slice(0, index), data) + Math.min(lastPart, partCount(last, data));
            progress.setAttribute('aria-label', t.readProgress);
            const status = el('span', '', Math.round(progress.value / progress.max * 100) + '%');
            status.setAttribute('aria-hidden', 'true');
            meter.append(progress, status);
          }).catch(() => {});
        }
        actions.append(action(last ? t.resume : t.start, () => enter(last || null, last ? lastPart : 1), 'action quest-button'));
        const pdf = download(release, t.download);
        if (last || pdf) {
          const more = el('details', 'release-more');
          more.name = 'release-actions';
          const summary = el('summary', 'release-more-toggle');
          summary.setAttribute('aria-label', t.moreActions + ' · ' + (name || t.untitledEpisode(number)));
          const icon = el('span', 'release-more-icon');
          icon.setAttribute('aria-hidden', 'true');
          icon.append(el('span'));
          summary.append(icon);
          const choices = el('div', 'release-more-options');
          const inline = el('div', 'release-inline-actions');
          if (last) {
            choices.append(action(t.restart, () => enter(null), 'release-option'));
            inline.append(action(t.restart, () => enter(null), 'release-option'));
          }
          if (pdf) {
            pdf.className = 'release-option';
            choices.append(pdf);
            inline.append(pdf.cloneNode(true));
          }
          more.append(summary, choices);
          more.addEventListener('focusout', event => {
            if (event.relatedTarget && !more.contains(event.relatedTarget)) more.open = false;
          });
          more.addEventListener('keydown', event => {
            if (event.key === 'Escape' && more.open) {
              event.preventDefault();
              more.open = false;
              summary.focus();
            }
          });
          actions.append(more, inline);
        }
        footer.append(meter, actions);
        body.append(footer);
      } else if (preview) {
        const art = preview.art
          ? artwork(series.cover.localizedSrc?.[state.lang] ?? series.cover.src, '', 'release-cover')
          : el('div', 'release-cover preview-art', String(number).padStart(2, '0'));
        art.setAttribute('aria-hidden', 'true');
        item.prepend(art);
        body.append(el('p', 'preview-teaser', translated(preview.teaser)), el('p', 'preview-status', t.readingGuide.previewStatus));
      } else {
        item.append(el('span', 'series-coming', t.coming));
      }
      list.append(item);
    }
    const panelState = openSeriesPanels.get(series.id) || [];
    const about = translated(series.about);
    article.replaceChildren(heading);
    if (about) {
      const details = el('details', 'series-about');
      details.dataset.seriesPanel = 'about';
      details.open = panelState.includes('about');
      const body = el('div', 'series-overview');
      body.append(el('p', 'series-overview-summary', about.summary));
      if (about.credits?.length) {
        const credits = el('div', 'series-credits');
        credits.append(el('h2', '', t.editionCredits), ...about.credits.map(line => el('p', '', line)));
        body.append(credits);
      }
      details.append(el('summary', '', t.aboutSeries), body);
      article.append(details);
    }
    article.append(renderReadingGuide(series, panelState.includes('mentor')));
    article.append(el('h2', 'series-list-title', t.episodes));
    if (!series.episodes.length) article.append(el('p', 'series-release-status', t.readingGuide.status));
    article.append(list);
  }
  function observePrintFit(frame, image, heading, tools) {
    const dock = $('dock');
    const viewport = window.visualViewport;
    const fit = () => {
      if (!image.naturalHeight || (viewport && viewport.scale !== 1)) return;
      const bottom = dock.offsetHeight ? dock.getBoundingClientRect().top : window.innerHeight;
      const room = Math.min(bottom, viewport?.height ?? bottom) - frame.getBoundingClientRect().top - scrollY - 8;
      const width = Math.floor(Math.max(128, room) * image.naturalWidth / image.naturalHeight);
      frame.style.setProperty('--measured-print-width', width + 'px');
    };
    const observer = new ResizeObserver(fit);
    for (const element of [heading, tools, dock, $('readerTools'), document.querySelector('.masthead')]) observer.observe(element);
    image.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    viewport?.addEventListener('resize', fit);
    fit();
    return () => {
      observer.disconnect();
      image.removeEventListener('load', fit);
      window.removeEventListener('resize', fit);
      viewport?.removeEventListener('resize', fit);
    };
  }
  function render() {
    const t = ui();
    const page = episode.pages[state.page - 1];
    const position = order.indexOf(state.page) + 1;
    const release = releases.get(state.id);
    const epLabel = t.episode(release.number, release.series.count);
    const title = translated(page.title);
    const cuts = state.mode === 'flow' ? cutsFor(state.page) : [];
    const screens = cuts.length + 1;
    const screenLabel = screens > 1 ? t.readingPart(state.part, screens) : '';
    const flow = state.mode === 'flow';
    const progress = flow ? scenesIn(order.slice(0, Math.max(0, position - 1))) + state.part : position;
    const total = flow ? scenesIn(order) : order.length;
    const menuTitle = t.contents;
    const positionLabel = position ? progress + ' / ' + total :
      page.blocks[0]?.type === 'cover' ? t.coverPage : t.openerPage;
    document.title = translated(episode.series) + ' — ' + title;
    for (const [id, text] of Object.entries({contents: menuTitle, flow: t.flow, original: t.original, prevText: t.prev, nextText: t.next,
      position: positionLabel, menuTitle})) $(id).textContent = text;
    for (const [id, text] of Object.entries({modes: t.mode, dock: t.pages,
      position: [position ? (flow ? t.scene : t.page) + ' ' + positionLabel : positionLabel, screenLabel, menuTitle].filter(Boolean).join(' · '),
      close: t.close})) $(id).setAttribute('aria-label', text);
    for (const mode of ['flow','original']) $(mode).setAttribute('aria-pressed', mode === state.mode);
    $('prev').disabled = !adjacent(-1);
    const lastScene = !adjacent(1);
    $('next').disabled = lastScene;
    $('next').hidden = flow && lastScene && page.blocks.some(block => block.type === 'notes');
    const heading = el('header', 'chapter-head');
    heading.append(el('h1', '', title));
    if (flow && episode.supplementOrder?.includes(state.page)) {
      const frame = blocksForPart(state.page, state.part).find(block => block.scriptureFrame)?.scriptureFrame;
      const origin = episode.pages.findIndex(item => item.blocks.some(block => block.id === frame)) + 1;
      const back = passageLink(origin, frame, t.returnToStory);
      if (back) heading.append(back);
    }
    $('sceneStatus').textContent = [title, screenLabel, positionLabel].filter(Boolean).join(' · ');
    $('original').title = t.originalHelp;
    if (!flow) {
      const frame = el('div', 'print-scroll');
      const [width, height] = release.printSize || [];
      const image = imageElement(printURL(page), t.page + ' ' + position + ' · ' + title,
        {width, height}, 'print-image');
      handleImageError(frame, image);
      frame.id = 'printPage';
      frame.setAttribute('role', 'region');
      frame.setAttribute('aria-label', image.alt);
      const tools = el('div', 'print-controls');
      let zoom = 0;
      const scales = [1, 1.35, 1.75, 2.25, 3];
      const adjust = (level) => {
        zoom = Math.max(0, Math.min(scales.length - 1, level));
        frame.classList.toggle('zoomed', zoom > 0);
        frame.style.setProperty('--print-zoom', scales[zoom]);
        frame.tabIndex = zoom ? 0 : -1;
        smaller.disabled = zoom === 0;
        larger.disabled = zoom === scales.length - 1;
        if (!zoom) frame.scrollTo(0, 0);
      };
      const smaller = action('−', () => adjust(zoom - 1), 'tool');
      const larger = action('+', () => adjust(zoom + 1), 'tool');
      const reset = action(t.fit, () => adjust(0), 'tool print-fit-button');
      const expand = action('↗', () => openImage(image), 'tool');
      for (const [button, label] of [[smaller, t.zoomOut], [larger, t.zoom], [expand, t.fullImage]]) {
        button.setAttribute('aria-label', label);
        button.title = label;
      }
      const explanation = el('details', 'print-explanation');
      explanation.append(el('summary', '', t.originalAbout), el('p', 'format-help', t.originalHelp));
      tools.append(smaller, larger, reset, expand, explanation);
      const pdf = download(release, t.download);
      if (pdf) {
        pdf.setAttribute('aria-label', t.downloadOriginal);
        tools.append(pdf);
      }
      frame.append(image);
      adjust(0);
      article.replaceChildren(heading, tools, frame);
      stopPrintLayout = observePrintFit(frame, image, heading, tools);
      return;
    }
    const first = page.blocks[0];
    const contextId = Array.isArray(page.contextArt) ? page.contextArt[state.part - 1] : page.contextArt;
    const pageContext = contextId && episode.pages.flatMap(item => item.blocks)
      .find(block => block.type === 'art' && (block.id === contextId || block.src === contextId));
    if (first?.type === 'cover') {
      const cover = el('section', 'cover');
      const image = artwork(asset(first.src), '', 'cover-art');
      image.querySelector('img').fetchPriority = 'high';
      const headline = el('div', 'cover-copy');
      headline.append(el('p', 'eyebrow', epLabel), el('h1', '', title), el('p', '', translated(first.text)));
      const buttons = el('div', 'cover-actions');
      const last = Number(saved('last:' + state.id));
      const lastPart = Number(saved('last-part:' + state.id)) || 1;
      const canResume = last > 0 && last <= episode.pages.length && (last !== readingStart(episode) || lastPart > 1);
      if (canResume) {
        buttons.append(action(t.resume, () => current({page:last,part:lastPart})));
      }
      buttons.append(action(t.start, () => current({page: readingStart(episode)}), canResume ? 'action secondary' : 'action'));
      headline.append(buttons);
      cover.append(image, headline);
      article.replaceChildren(cover);
      return;
    }
    if (first?.type === 'opener') {
      heading.className = 'opener';
      heading.append(action(t.start, () => current({page:readingStart(episode)})));
      if (pageContext) {
        const intro = el('section', 'episode-opener');
        intro.append(heading, art(pageContext));
        article.replaceChildren(intro);
      } else {
        article.replaceChildren(heading);
      }
      return;
    }
    const body = el('div', 'page-blocks');
    const lead = el('div', 'scene-lead');
    const firstBlock = cuts[state.part - 2] ?? 0;
    const blocks = blocksForPart(state.page, state.part);
    const artBlocks = blocks.filter(block => block.type === 'art');
    let content = body;
    let ownArt;
    let dialogue;
    let contextFrame;
    if (artBlocks.length <= 1 && (artBlocks.length === 1 || pageContext || screens > 1 || blocks.some(block => block.type === 'speech'))) {
      ownArt = artBlocks[0];
      const visual = ownArt || page.blocks.slice(0, firstBlock).findLast(block => block.type === 'art') ||
        page.blocks.find(block => block.type === 'art') || pageContext;
      const lines = blocks.filter(block => block.type === 'speech');
      if (visual && lines.length) {
        dialogue = dialoguePanel(visual, lines, t);
        body.append(dialogue);
      } else if (visual) {
        const frame = art(visual, !ownArt);
        if (ownArt) body.append(frame);
        else contextFrame = frame;
      }
      content = el('div', 'scene-copy');
    }
    const visualIndex = ownArt ? blocks.indexOf(ownArt) : -1;
    const isIntroduction = state.page === order[0] && state.page !== episode.firstStory;
    blocks.forEach((block, index) => {
      if (block === ownArt || (dialogue && block.type === 'speech')) return;
      const node = renderBlock(block, t);
      const beforeArt = (index < visualIndex && ['place', 'caption'].includes(block.type)) ||
        (ownArt && isIntroduction && state.id === '01' && block.type === 'caption');
      if (node) (beforeArt ? lead : content).append(node);
    });
    if (lead.childElementCount) body.prepend(lead);
    const readingPassage = contextFrame && (pageContext || blocks.some(block => block.type === 'scripture'));
    if (readingPassage) body.append(contextFrame);
    if (content !== body && content.childElementCount) body.append(content);
    if (contextFrame && !readingPassage) body.append(contextFrame);
    if (dialogue && content.childElementCount) {
      if (dialogue.dataset.sideLayout === 'left') dialogue.querySelector('.bubble-group').append(content);
      else body.dataset.dialogueCopy = '';
    }
    const sceneArt = body.querySelector(':scope > .art');
    if (sceneArt) {
      body.style.setProperty('--art-ratio', sceneArt.style.getPropertyValue('--art-ratio'));
      if (content !== body && content.childElementCount) {
        body.dataset.split = 'copy';
        const quote = content.querySelector('.verse blockquote');
        if (quote?.textContent.length > 360) {
          body.dataset.longQuote = '';
          if (readingPassage) body.dataset.passage = '';
        }
        const copyAspect = frames[sceneArt.querySelector('img').getAttribute('src')]?.copyAspect;
        if (copyAspect && content.querySelector('.verse')) {
          body.dataset.copyCrop = '';
          body.style.setProperty('--copy-aspect', copyAspect);
        }
      } else if (lead.childElementCount) body.dataset.split = 'lead';
      else if (ownArt) body.dataset.artOnly = '';
      if (ownArt && blocks.some(block => block.type === 'example')) {
        const vignette = el('div', 'scene-vignette');
        vignette.append(sceneArt, content);
        body.append(vignette);
        delete body.dataset.split;
      }
    }
    const image = body.querySelector('img');
    if (image) {
      const expand = action('', () => openImage(image), 'art-expand');
      expand.setAttribute('aria-label', t.fullImage);
      expand.setAttribute('aria-haspopup', 'dialog');
      expand.title = t.fullImage;
      const icon = el('span', 'zoom-icon');
      icon.setAttribute('aria-hidden', 'true');
      expand.append(icon);
      heading.append(expand);
      image.classList.add('zoomable-art');
      image.addEventListener('click', () => {
        if (swipeTurned) return;
        expand.focus({preventScroll: true});
        openImage(image);
      });
    }
    article.replaceChildren(heading, body);
    if (dialogue) stopSpeechLayout = window.observeDialoguePanel(dialogue);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      body.animate?.([{opacity: .7}, {opacity: 1}], {duration: 150});
    }
  }
  function dialoguePanel(visual, lines, t) {
    const panel = el('div', 'dialogue-panel');
    const frame = art(visual);
    frame.classList.add('dialogue-art');
    const framing = frames[asset(visual.src)];
    if (framing?.dialogueSpace) panel.dataset.clearTop = framing.dialogueSpace;
    if (framing?.dialogueSide) panel.dataset.sideLayout = framing.dialogueSide.edge || 'right';
    else if (!framing?.dialogueSpace && lines.every(line => !line.anchor)) panel.dataset.sideLayout = 'below';
    if (framing?.speakerAlignment) panel.dataset.speakerAlignment = framing.speakerAlignment;
    panel.style.setProperty('--art-ratio', frame.style.getPropertyValue('--art-ratio') || 1);
    if (lines.length === 1) {
      if (framing?.dialogueMobile) panel.dataset.mobileBalloon = framing.dialogueMobile.join(',');
      if (framing?.dialogueDesktop) panel.dataset.desktopBalloon = framing.dialogueDesktop.join(',');
    }
    setSceneBackdrop(panel, frame.querySelector('img'));
    if (lines.length === 2 && lines[0].anchor?.x > lines[1].anchor?.x) panel.dataset.sequence = 'cross';
    const group = el('div', 'bubble-group');
    const tails = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    tails.classList.add('dialogue-tails');
    tails.setAttribute('aria-hidden', 'true');
    for (const [index, line] of lines.entries()) {
      const bubble = renderBlock(line, t);
      bubble.classList.add('speech-balloon');
      const {x, y} = line.anchor || {};
      if (innerSpeech.has(line.id) || quietPrayer.has(line.id)) {
        group.append(bubble);
        continue;
      }
      if ([x, y].every(value => Number.isFinite(value) && value >= 0 && value <= 1)) {
        bubble.dataset.x = x;
        bubble.dataset.y = y;
        if (Number.isFinite(line.tailBendX) && line.tailBendX >= 0 && line.tailBendX <= 1) {
          bubble.dataset.tailBendX = line.tailBendX;
        }
      }
      const sideLayout = framing?.dialogueSide;
      const sideAnchor = sideLayout?.anchors?.[index] ??
        (sideLayout && index === (sideLayout.line ?? 0) ? sideLayout : undefined);
      if (sideAnchor) {
        bubble.dataset.sideEdge = sideAnchor.edge || 'right';
        if (Number.isFinite(sideAnchor.x) && Number.isFinite(sideAnchor.y)) {
          bubble.dataset.sideX = sideAnchor.x;
          bubble.dataset.sideY = sideAnchor.y;
          if (sideAnchor.safeEntry) bubble.dataset.safeEntry = '';
        }
      }
      const mobile = lines.length === 1 ? framing?.dialogueMobile : null;
      const reviewed = window.questSpeechAnchors?.[line.id];
      const point = reviewed ?? (mobile ? mobile.slice(4) :
        [sideAnchor?.x ?? x, sideAnchor?.y ?? y]);
      if (point.every(value => Number.isFinite(value) && value >= 0 && value <= 1)) {
        bubble.dataset.speakerX = point[0];
        bubble.dataset.speakerY = point[1];
      }
      group.append(bubble);
    }
    panel.append(group, frame, tails);
    return panel;
  }
  function renderBlock(block, t) {
    const text = translated(block.text);
    switch (block.type) {
      case 'art':
        return art(block);
      case 'title':
        return el('p', 'panel', text);
      case 'place':
        return el('p', 'place', text);
      case 'caption': {
        const target = block.readingTarget;
        if (!target) return el('p', 'panel caption', text);
        const panel = el('div', 'panel caption');
        panel.append(el('p', '', text));
        const page = episode.pages.findIndex(item => item.id === target.page)+1;
        const link = passageLink(page, target.block, t.openReading);
        if (link) panel.append(link);
        return panel;
      }
      case 'takeaway': {
        if (!block.reference) return el('p', 'panel takeaway', text);
        const panel = el('section', 'panel takeaway');
        panel.append(el('p', '', text), el('cite', 'takeaway-reference', translated(block.reference)));
        return panel;
      }
      case 'speech': {
        const box = el('blockquote', 'speech');
        const speaker = translated(block.speakerLabel) || t[block.speaker] || translated(block.speaker);
        const thought = innerSpeech.has(block.id);
        if (thought || quietPrayer.has(block.id)) box.dataset.delivery = thought ? 'thought' : 'prayer';
        const label = thought && block.id === 'E04-P03-01-line-1'
          ? speaker + ' · ' + t.innerVoice
          : speaker;
        if (label) box.append(el('span', 'block-label', label));
        const phrase = spokenPhrases[block.id]?.[state.lang];
        box.append(el('p', '', phrase ? text.replace(phrase, phrase.replaceAll(' ', '\u00a0')) : text));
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
        const label = el('label', 'visually-hidden', t.notesLabel);
        const help = el('p', 'notes-help', t.notes);
        help.id = 'notesHelp';
        const field = el('textarea');
        field.id = 'notes';
        field.placeholder = t.notesPrompt;
        field.setAttribute('aria-describedby', help.id);
        label.htmlFor = field.id;
        const key = 'notes:' + episode.id;
        field.value = saved(key) || '';
        field.addEventListener('input', () => save(key, field.value));
        panel.append(label, field, help);
        const release = releases.get(state.id);
        if (!adjacent(1) && episode.completion?.destination === 'series') {
          const followup = el('footer', 'episode-followup');
          followup.append(action(t.seriesEpisodes, () => current({
            id:null, seriesId:episode.completion.seriesId, mode:'flow', page:1,
          })));
          panel.append(followup);
        } else if (!adjacent(1) && release.number < release.series.count) {
          const nextNumber = release.number + 1;
          const nextRelease = release.series.episodes.find(item => item.number === nextNumber);
          const title = nextRelease ? translated(nextRelease.title) : translated(release.series.planned)?.[nextNumber - 1];
          const followup = el('footer', 'episode-followup');
          const caption = el('p', 'block-label', t.nextEpisode);
          if (!nextRelease) caption.append(document.createTextNode(' · ' + t.coming));
          followup.append(caption, el('p', 'episode-followup-title', title || t.untitledEpisode(nextNumber)));
          const open = nextRelease
            ? action(t.readNextEpisode, () => current({id:nextRelease.id,seriesId:null,mode:'flow',page:null}))
            : action(t.viewNextEpisode, () => current({id:null,seriesId:release.series.id,seriesEpisode:nextNumber,mode:'flow',page:1}));
          followup.append(open);
          panel.append(followup);
        }
        return panel;
      }
    }
  }
  function openMenu() {
    if (!episode) return;
    const t = ui();
    const menu = $('menuItems');
    menu.replaceChildren();

    const menuOrder = state.mode === 'flow' ? episode.readingOrder ?? order : order;
    menuOrder.forEach((page, i) => {
      const item = episode.pages[page - 1];
      const count = state.mode === 'flow' ? partCount(page) : 1;
      for (let part = 1; part <= count; part++) {
        const jump = action('', () => {
          dialog.close();
          current({page, part});
        }, 'jump');
        const index = state.mode === 'flow' ? scenesIn(menuOrder.slice(0, i)) + part : i + 1;
        const label = el('span', 'jump-label', translated(item.title));
        if (count > 1) {
          const blocks = blocksForPart(page, part);
          const titled = blocks.find(block => block.type === 'example' || block.type === 'question');
          const place = blocks.find(block => block.type === 'place');
          const detail = translated(titled?.heading) ||
            (blocks.some(block => block.type === 'scripture') ? t.verse : translated(place?.text));
          if (detail) label.append(el('small', '', detail));
        }
        jump.append(el('span', 'jump-number', index), label);
        if (state.page === page && (state.mode === 'original' || state.part === part)) {
          jump.setAttribute('aria-current', 'location');
        }
        menu.append(jump);
      }
    });
    dialog.showModal();
    const active = menu.querySelector('[aria-current]');
    if (active) {
      active.focus({preventScroll: true});
      active.scrollIntoView({block:'nearest'});
    }
  }
  $('languages').addEventListener('change', event => current({lang:event.target.value}, {moveFocus:false}));
  $('skip').addEventListener('click', event => {
    event.preventDefault();
    article.focus();
    article.scrollIntoView();
  });
  $('home').addEventListener('click', () => {
    if (!episode && !state.seriesId && window.lumenWelcome) window.lumenWelcome.open(state.lang);
    else current({id:null,seriesId:null,page:1,mode:'flow'});
  });
  $('seriesBack').addEventListener('click', () => current({
    id:null, seriesId:episode ? releases.get(state.id).series.id : null, page:1, mode:'flow'
  }));
  $('contents').addEventListener('click', openMenu);
  $('position').addEventListener('click', openMenu);
  $('close').addEventListener('click', () => dialog.close());
  $('flow').addEventListener('click', () => { if (state.mode !== 'flow') current({mode:'flow'}); });
  $('original').addEventListener('click', () => { if (state.mode !== 'original') current({mode:'original'}); });
  function turn(offset) {
    const target = adjacent(offset);
    if (target) current(target);
  }
  function applyFocusMode() {
    document.body.classList.toggle('focus-reading', focusedReading);
    for (const selector of controls) {
      const control = $(selector) || document.querySelector('.' + selector);
      control.inert = focusedReading;
    }
    $('settingsOpen').hidden = !episode;
    $('showControls').hidden = !focusedReading;
  }
  function showControls() {
    focusedReading = false;
    applyFocusMode();
    $('settingsOpen').focus();
  }
  function setTextSize(value) {
    size = value;
    document.documentElement.style.setProperty('--text-scale', value / 100);
    save('text-size', value);
    $('textSizes').querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', Number(button.dataset.size) === size);
    });
  }
  for (const value of [100, 112, 125, 150]) {
    const button = action(value + '%', () => setTextSize(value), 'tool');
    button.dataset.size = value;
    $('textSizes').append(button);
  }
  setTextSize([100, 112, 125, 150].includes(Number(saved('text-size'))) ? Number(saved('text-size')) : 100);
  $('settingsOpen').addEventListener('click', () => settings.showModal());
  $('settingsClose').addEventListener('click', () => settings.close());
  $('focusToggle').addEventListener('click', () => {
    settings.close();
    focusedReading = true;
    applyFocusMode();
    $('showControls').focus({preventScroll: true});
  });
  $('showControls').addEventListener('click', showControls);
  function setViewerZoom(zoomed) {
    const zoom = $('viewerZoom');
    const viewport = $('viewerImage');
    viewport.classList.toggle('viewer-zoomed', zoomed);
    viewport.tabIndex = zoomed ? 0 : -1;
    viewport.setAttribute('aria-label', ui().fullImage);
    zoom.setAttribute('aria-pressed', String(zoomed));
    zoom.title = zoomed ? ui().zoomOut : ui().zoom;
    zoom.textContent = zoomed ? '−' : '+';
    if (!zoomed) viewport.scrollTo(0, 0);
  }
  $('viewerZoom').addEventListener('click', () => setViewerZoom(!$('viewerImage').classList.contains('viewer-zoomed')));
  $('viewerClose').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    $('viewerImage').replaceChildren();
  });
  $('prev').addEventListener('click', () => turn(-1));
  $('next').addEventListener('click', () => turn(1));
  let swipe;
  let swipeTurned = false;
  document.addEventListener('pointerdown', (event) => {
    swipe = null;
    swipeTurned = false;
    if (!episode || document.querySelector('dialog[open]') || event.target.closest('.zoomed') || !event.isPrimary || event.pointerType !== 'touch' ||
        event.target.closest('.masthead, #readerTools, #dock, a, button, textarea, input, select, [contenteditable]')) return;
    swipe = {id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  document.addEventListener('pointercancel', () => { swipe = null; });
  document.addEventListener('pointerup', (event) => {
    if (swipe?.id !== event.pointerId) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (!getSelection()?.toString() && Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swipeTurned = true;
      const forward = ui().direction === 'rtl' ? dx > 0 : dx < 0;
      turn(forward ? 1 : -1);
    }
  });
  document.addEventListener('click', event => {
    const expanded = article.querySelector('.release-more[open]');
    if (expanded && !expanded.contains(event.target)) expanded.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (!episode || document.querySelector('dialog[open]') || event.altKey || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.target.closest('textarea, input, select, [contenteditable], .print-scroll.zoomed')) return;
    if (event.key === 'Escape' && focusedReading) showControls();
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      turn((event.key === 'ArrowRight') === (ui().direction !== 'rtl') ? 1 : -1);
    }
  });
  window.visualViewport?.addEventListener('resize', () => {
    const typing = document.activeElement?.tagName === 'TEXTAREA';
    document.body.classList.toggle('keyboard-open', typing && innerHeight - visualViewport.height > 100);
  });
  window.addEventListener('focusout', () => document.body.classList.remove('keyboard-open'));
  window.addEventListener('hashchange', () => {
    const next = fromURL();
    const hashIsLibrary = !location.hash || location.hash.startsWith('#library/');
    if (hashIsLibrary || Object.keys(state).some(key => state[key] !== next[key])) {
      select(next, {write:false,moveFocus:true});
    }
  });
  select(fromURL(), {write:false});
})();
