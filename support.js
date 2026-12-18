(() => {
  const registry = window.lumenLanguages;
  const root = document.documentElement;
  const contact = 'https://t.me/drugovskii';
  const taxLinks = [
    ['law','https://www.consultant.ru/document/cons_doc_LAW_28165/625f7f7ad302ab285fe87457521eb265c7dbee3c/'],
    ['taxLetter','https://base.garant.ru/411473805/'],
    ['taxAgency','https://www.nalog.gov.ru/rn92/news/activities_fts/16454725/']
  ];
  function get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function put(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function link(text, href, className) {
    const node = el('a', className, text);
    node.href = href;
    if (href.startsWith('https://')) node.rel = 'noopener noreferrer';
    return node;
  }
  const copy = lang => registry.entries[lang].support ?? registry.entries.en.support;
  const route = (lang, terms = false) =>
    'support/' + (terms ? 'terms/' : '') + 'index.html?lang=' + encodeURIComponent(lang);
  const area = document.getElementById('supportPage');
  if (!area) return;
  const lang = registry.choose(new URLSearchParams(location.search).get('lang'), get('great-quest:lang'));
  const labels = registry.entries[lang];
  const t = copy(lang);
  root.lang = lang;
  root.dir = labels.direction;
  put('great-quest:lang', lang);
  const isTerms = document.body.dataset.supportPage === 'terms';
  const payment = window.lumenSupportPayment;
  const approved = payment?.termsApproved === true;
  document.title = (isTerms ? t.terms : t.button) + ' · LUMEN';

  const header = el('header', 'support-header');
  const settings = el('div', 'welcome-preferences');
  const language = el('label', 'languages');
  const theme = el('button', 'theme-button');
  theme.type = 'button';
  theme.setAttribute('data-theme-toggle', '');
  const themeIcon = el('span', '', '☾');
  themeIcon.setAttribute('aria-hidden', 'true');
  theme.append(themeIcon);
  const select = el('select');
  select.setAttribute('aria-label', labels.language);
  for (const [code,value] of Object.entries(registry.entries)) {
    if (!value.support) continue;
    const option = new Option(value.label, code, false, code === lang);
    option.lang = code;
    select.append(option);
  }
  select.addEventListener('change', () => { location.href = route(select.value, isTerms); });
  const globe = el('span', 'language-globe');
  globe.setAttribute('aria-hidden', 'true');
  language.append(globe, select);
  settings.append(language, theme);
  header.append(link(t.backToComics, 'index.html#library/'+lang), settings);
  const intro = el('header', 'support-intro');
  const introHeading = el('h1','',isTerms?t.terms:t.title);
  intro.append(introHeading);
  if (!isTerms) intro.append(el('p','support-subtitle',t.subtitle), el('p','',t.description), el('p','',t.voluntary));
  intro.append(el('p','support-hint',t.freeAccess));
  area.append(header,intro);
  window.lumenTheme.localize(labels);
  if (!approved) area.append(el('p', 'support-preview-note', t.legalDraft));

  if (isTerms) {
    const terms = el('article', 'support-terms');
    for (const [index,[title,body]] of t.provisions.entries()) {
      const section = el('section');
      section.append(el('h2','',`${index+1}. ${title}`),el('p','',body));
      if (index === 4) section.append(link(t.contactAuthor,contact));
      if (index === 6) {
        const references = el('nav');
        references.setAttribute('aria-label',t.provisions[6][0]);
        references.append(...taxLinks.map(([key,href])=>link(t[key],href)));
        section.append(references);
      }
      terms.append(section);
    }
    terms.append(link(t.button,route(lang),'action secondary'));
    area.append(terms);
    return;
  }

  const layout = el('div', 'support-grid');
  const form = el('form', 'support-panel');
  const inputs = el('fieldset');
  const group = el('div','support-amounts');
  const formatter = new Intl.NumberFormat(lang,{style:'currency',currency:'RUB',maximumFractionDigits:0});
  const customBlock = el('div','support-custom');
  customBlock.hidden = true;
  const customLabel = el('label','',t.customAmount);
  customLabel.htmlFor = 'supportCustom';
  const custom = el('input');
  custom.id = customLabel.htmlFor;
  custom.inputMode = 'numeric';
  custom.autocomplete = 'off';
  custom.maxLength = 6;
  custom.setAttribute('aria-describedby','supportAmountHint supportAmountError');
  customBlock.append(customLabel,custom);
  const error = el('p','support-error',t.amountInvalid);
  error.id = 'supportAmountError';
  error.hidden = true;
  error.setAttribute('role','alert');
  const hint = el('p','support-hint',t.amountHint);
  hint.id = 'supportAmountHint';
  const toggle = el('button','action',t.reveal);
  toggle.type = 'submit';
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','supportTransferOptions');
  const transfer = el('section','support-panel');
  transfer.id = 'supportTransferOptions';
  transfer.hidden = true;
  for (const value of ['200','500','1000','3000','custom']) {
    const opt = el('div','support-amount');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'amount';
    radio.id = 'amount-'+value;
    radio.value = value;
    radio.checked = value === '500';
    const label = el('label','',value==='custom'?t.customAmount:formatter.format(Number(value)));
    label.htmlFor = radio.id;
    opt.append(radio,label);
    group.append(opt);
  }
  const resetChoices = () => {
    error.hidden = true;
    custom.removeAttribute('aria-invalid');
    transfer.hidden = true;
    toggle.textContent = t.reveal;
    toggle.setAttribute('aria-expanded','false');
  };
  group.addEventListener('change', event => {
    customBlock.hidden = event.target.value !== 'custom';
    resetChoices();
  });
  custom.addEventListener('input',resetChoices);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!transfer.hidden) {
      resetChoices();
      return;
    }
    if (!customBlock.hidden && (!/^\d{1,6}$/.test(custom.value) || Number(custom.value)<1)) {
      error.hidden = false;
      custom.setAttribute('aria-invalid','true');
      custom.focus();
      return;
    }
    transfer.hidden = false;
    toggle.textContent = t.hide;
    toggle.setAttribute('aria-expanded','true');
  });
  inputs.append(el('legend','',t.selectAmount),group,customBlock,hint,error,toggle);
  form.append(inputs);
  if (payment?.url && payment?.qr) {
    const bank = link(t.openBank,payment.url,'action');
    const qr = el('figure','support-qr');
    const image = el('img');
    image.alt = t.qrAlt;
    image.width = image.height = 800;
    image.src = payment.qr;
    qr.append(image);
    const heading = el('h2', '', t.transferHeading);
    const caption = el('figcaption', '', t.qrCaption);
    qr.append(caption);
    transfer.append(heading, el('p','',t.scanQR), bank, qr, el('p','',t.paymentNotice), link(t.terms,route(lang,true)));

  } else transfer.append(el('p','',t.draft));
  layout.append(form,transfer);
  const footer = el('div','support-hint');
  const legal = link(t.terms,route(lang,true));
  footer.append(el('p','',t.minor),legal,document.createTextNode(' · '),link(t.contactAuthor,contact));
  area.append(layout,footer);
})();
