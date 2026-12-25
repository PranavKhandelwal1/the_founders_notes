/* The Founders Notes: extra features.
   Filters, story tools (listen, share, quote cards, badge, translations, video/audio), FAQ, nominations,
   packages, audit offer, testimonials, newsletter, analytics, link-preview tags.
   Loaded BEFORE app.js; app.js calls initFeatures() and enhanceStory(). Content lives in /data. */

const PAGE_LOADED = Date.now();
const slugOf = t => slugify(t);
const countryOf = s => String(s.location || '').split(',').pop().trim();
const discOf = s => (Array.isArray(s.tags) && s.tags[0]) || '';
/* Full web addresses (for sharing, link previews and search engines) */
const siteBase = () => isSet(CONFIG.siteUrl) ? CONFIG.siteUrl.replace(/\/+$/, '') : location.origin;
const absUrl = p => /^https?:/.test(p) ? p : siteBase() + (String(p).startsWith('/') ? p : '/' + p);
const storyUrl = s => siteBase() + storyPath(s);

/* ---------- Site-wide numbers for the hero ---------- */
function siteStats() {
  return {
    countries: new Set(STORIES.map(countryOf).filter(Boolean)).size,
    disciplines: new Set(STORIES.map(discOf).filter(Boolean)).size
  };
}

/* ---------- Browse by category and country: each choice is a real page ---------- */
function renderFilters() {
  const box = $('#filters');
  if (!box) return;
  const pages = placeNames();
  // every country is listed; a country with 2+ stories opens its own page, a country with one story opens that story
  const places = [...tally(countryOf)].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([k]) => k);
  const target = c => pages.includes(c) ? countryPath(c) : storyPath(STORIES.find(s => countryOf(s) === c));
  if (curPage === 'home' || (!CATS.length && !places.length)) { box.hidden = true; return; }   // the home page has its own category tiles
  box.hidden = false;
  const on = fCat || fTag || fCountry;
  const catChip = c => `<a class="chip${fCat && fCat.slug === c.slug ? ' on' : ''}" href="${categoryPath(c)}"${fCat && fCat.slug === c.slug ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`;
  box.innerHTML = `<nav class="chips" aria-label="Browse stories by category"><a class="chip${!on ? ' on' : ''}" href="/stories/">All</a>${shownCats().map(catChip).join('')}</nav>` +
    (places.length ? `<label class="sr-only" for="fCountry">Country</label><select id="fCountry" class="select"><option value="/stories/">All countries</option>${places.map(c =>
      `<option value="${target(c)}"${c === fCountry ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>` : '');
}

/* ---------- Search tags, link previews and structured data (one set per page) ---------- */
function setTag(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!value) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}
function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!url) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); }
  el.href = url;
}
function ldSet(id, data) {
  let el = document.getElementById(id);
  if (!data) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = id; document.head.appendChild(el); }
  el.textContent = JSON.stringify(data);
}
const clip = (t, n) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; };
function applyMeta(m) {
  document.title = m.title;
  setTag('name', 'description', m.description);
  setTag('property', 'og:type', m.type || 'website');
  setTag('property', 'og:site_name', CONFIG.brand);
  setTag('property', 'og:title', m.title);
  setTag('property', 'og:description', m.description);
  setTag('property', 'og:url', siteBase() + m.path);
  const img = absUrl(m.image || 'assets/og-image.jpg'), alt = m.imageAlt || CONFIG.brand;
  setTag('property', 'og:image', img);
  setTag('property', 'og:image:alt', alt);
  setTag('name', 'twitter:card', 'summary_large_image');
  setTag('name', 'twitter:title', m.title);
  setTag('name', 'twitter:description', m.description);
  setTag('name', 'twitter:image', img);
  setTag('name', 'twitter:image:alt', alt);
  setTag('property', 'article:published_time', m.published || '');
  setTag('property', 'article:modified_time', m.published || '');
  setTag('property', 'article:section', m.section || '');
  setTag('name', 'robots', m.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large');   // thin pages stay out of search results until they have 2+ stories
  setCanonical(siteBase() + m.path);
}
const crumbLd = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: siteBase() + it[1] })) });
const orgLd = () => ({
  '@type': 'Organization', '@id': siteBase() + '/#organization', name: CONFIG.brand, url: siteBase() + '/',
  logo: absUrl('assets/brand/monogram.png'), description: CONFIG.tagline, publishingPrinciples: siteBase() + '/editorial-policy/',
  contactPoint: { '@type': 'ContactPoint', contactType: 'editorial', email: CONFIG.email, url: siteBase() + '/contact/' },
  founder: { '@type': 'Person', name: CONFIG.owner, ...(isSet(CONFIG.linkedin) ? { sameAs: [CONFIG.linkedin] } : {}) },
  sameAs: [...(isSet(CONFIG.instagram) ? [instaUrl()] : []), ...(isSet(CONFIG.facebook) ? [CONFIG.facebook] : [])]
});
const itemListLd = list => ({ '@type': 'ItemList', itemListElement: list.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: storyUrl(s), name: s.headline })) });
const PAGE_NAMES = { stories: 'Stories', about: 'About', 'get-featured': 'Get featured', 'submit-story': 'Apply to be featured', services: 'Build With Us', contact: 'Contact', 'editorial-policy': 'Editorial policy', 'submission-guidelines': 'Submission guidelines', terms: 'Terms and conditions', 'sponsored-content': 'Sponsored content', 'website-terms': 'Website terms', 'refund-policy': 'Refund policy' };

/* Home, list and information pages */
function setPageMeta(r) {
  stopListen();
  const brand = CONFIG.brand, seo = (typeof SEO !== 'undefined' && SEO[r.page]) || {};
  const subset = STORIES.filter(s => (!r.tag || tagsOf(s).includes(r.tag)) && (!r.country || countryOf(s) === r.country) && (!r.category || s.category === r.category.name));
  let title = seo.title || BASE_TITLE, description = seo.description || '', crumbs = [['Home', '/']];
  if (r.category) {
    title = `${r.category.title} | ${brand}`;
    description = clip(r.category.description, 160);
    crumbs.push(['Stories', '/stories/'], [r.category.name, r.path]);
  } else if (r.tag) {
    const places = [...new Set(subset.map(countryOf).filter(Boolean))];
    title = `${r.tag} founders: ${subset.length} stories | ${brand}`;
    description = clip(`Read ${subset.length} stories about ${r.tag.toLowerCase()} founders and teachers${places.length ? ' from ' + places.slice(0, 3).join(', ') : ''}: how they started, what was hard and what a normal week looks like.`, 160);
    crumbs.push(['Stories', '/stories/'], [r.tag + ' founders', r.path]);
  } else if (r.country) {
    const topics = [...new Set(subset.flatMap(tagsOf))].slice(0, 3);
    title = `Founders in ${r.country}: ${subset.length} stories | ${brand}`;
    description = clip(`Read ${subset.length} stories from independent founders in ${r.country}${topics.length ? ', including ' + topics.join(', ').toLowerCase() : ''}: how they started and what a normal week looks like.`, 160);
    crumbs.push(['Stories', '/stories/'], ['Founders in ' + r.country, r.path]);
  } else if (r.page !== 'home') crumbs.push([PAGE_NAMES[r.page], r.path]);
  applyMeta({ title, description, path: r.path, noindex: !!((r.tag || r.category) && subset.length < 2) });
  const graph = [];
  if (r.page === 'home') graph.push(orgLd(), { '@type': 'WebSite', '@id': siteBase() + '/#website', name: brand, url: siteBase() + '/', publisher: { '@id': siteBase() + '/#organization' } });
  else graph.push(crumbLd(crumbs));
  if (r.page === 'stories') graph.push({ '@type': 'CollectionPage', name: title, description, url: siteBase() + r.path, mainEntity: itemListLd(subset) });
  if (r.page === 'about') graph.push({ '@type': 'AboutPage', name: title, description, url: siteBase() + r.path });
  if (typeof POLICIES !== 'undefined' && POLICIES[r.page]) graph.push({ '@type': 'WebPage', name: title, description, url: siteBase() + r.path, isPartOf: { '@id': siteBase() + '/#website' }, dateModified: POLICIES[r.page].updated });
  if (r.page === 'contact') graph.push({ '@type': 'ContactPage', name: title, description, url: siteBase() + r.path });
  if (r.page === 'services') graph.push({ '@type': 'Service', name: 'Website design for yoga and wellness studios', provider: { '@id': siteBase() + '/#organization' }, areaServed: 'Worldwide', description });
  if (r.page === 'get-featured') graph.push({ '@type': 'FAQPage', mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  ldSet('ld-page', { '@context': 'https://schema.org', '@graph': graph });
}

/* One story */
function setStoryMeta(sh) {
  const s = sh._orig || sh;
  const overlap = s.business.toLowerCase().includes(s.owner.toLowerCase().split(' ')[0]);   // "Queeny Cobelli Yoga" already holds the name
  const options = [overlap ? `${s.business}: founder story` : `${s.owner}, founder of ${s.business}`, `${s.owner}: founder story`].map(t => `${t} | ${CONFIG.brand}`);
  const title = options.find(t => t.length <= 62) || options[options.length - 1];
  const description = clip(sh.summary, 160), path = storyPath(s), img = s.image ? absUrl(asset(s.image)) : '';
  applyMeta({ title, description, path, type: 'article', image: s.image ? asset(s.image) : '', imageAlt: s.imageAlt || '', published: s.published || '', section: (s.section === 'founders' ? 'Founders' : s.category) || '' });
  const words = s.body.reduce((n, p) => n + String(typeof p === 'string' ? p : (p && (p.a || p.caption)) || '').split(/\s+/).filter(Boolean).length, 0);
  const article = {
    '@type': 'Article', headline: clip(sh.headline, 110), description: sh.summary, url: siteBase() + path,
    mainEntityOfPage: siteBase() + path, inLanguage: sh._lang || 'en',
    author: { '@type': 'Person', name: s.author || CONFIG.owner, url: siteBase() + '/about/' },
    publisher: { '@id': siteBase() + '/#organization' }, isAccessibleForFree: true, wordCount: words,
    ...(s.category ? { articleSection: s.category } : {}), ...(tagsOf(s).length ? { keywords: tagsOf(s).join(', ') } : {}),
    about: { '@type': 'Person', name: s.owner, ...(s.instagram ? { sameAs: [igHref(s.instagram)] } : {}) }
  };
  if (img) article.image = img;
  if (s.published) { article.datePublished = s.published; article.dateModified = s.published; }
  ldSet('ld-page', { '@context': 'https://schema.org', '@graph': [orgLd(), article, crumbLd(s.section === 'founders' ? [['Home', '/'], ['Founders', '/founders/'], ...(fCatOf(s) ? [[fCatOf(s).name, fCatPath(fCatOf(s))]] : []), [s.owner, path]] : [['Home', '/'], ['Stories', '/stories/'], ...(catOf(s) ? [[catOf(s).name, categoryPath(catOf(s))]] : []), [s.owner, path]])] });
}

/* ---------- Listen to a story (the browser's own text-to-speech) ---------- */
const LISTEN_LABEL = 'Listen to this story', STOP_LABEL = 'Stop listening';
const IC = {
  listen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  whatsapp: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.5l15 15M19.5 4.5l-15 15"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.01M12 17v-3.5a2.2 2.2 0 0 1 4.4 0V17M12 10.5V17"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5h2.2V4.6H13.6A3.6 3.6 0 0 0 10 8.2V10.6H7.8v3.9H10V21h4v-6.5h2.4l.5-3.9H14V8.9c0-.3.1-.4.4-.4z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const iconBtn = (act, icon, label, extra = '') => `<button type="button" class="icon-btn" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}"${extra}>${IC[icon]}</button>`;
function paintListen(b, on) {
  b.innerHTML = on ? IC.stop : IC.listen;
  b.setAttribute('aria-label', on ? STOP_LABEL : LISTEN_LABEL); b.title = on ? STOP_LABEL : LISTEN_LABEL;
  b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on);
}
function stopListen() {
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (_) { }
  $$('[data-act="listen"]').forEach(b => paintListen(b, false));
}
function toggleListen(btn) {
  if (!window.speechSynthesis) return;
  if (btn.getAttribute('aria-pressed') === 'true' || speechSynthesis.speaking || speechSynthesis.pending) { stopListen(); return; }
  const parts = $$('.article h3, .article p', $('#storyView')).map(e => e.textContent.trim()).filter(Boolean);
  const lang = ($('.article', $('#storyView')) || {}).lang || 'en';
  paintListen(btn, true);
  parts.forEach((t, i) => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lang;
    if (i === parts.length - 1) u.onend = () => stopListen();
    speechSynthesis.speak(u);
  });
}
window.addEventListener('pagehide', stopListen);

/* ---------- Quote cards (1080 x 1080 and 1080 x 1920) drawn in the browser ---------- */
function wrapLines(ctx, text, maxW) {
  const words = text.split(/\s+/), lines = []; let line = '';
  words.forEach(w => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}
const loadImg = src => new Promise(res => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
const toBlobP = c => new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/png'); } catch (e) { rej(e); } });
/* "center 25%" style focus point -> [0..1, 0..1] */
function focusOf(pos) {
  const named = { left: 0, top: 0, center: .5, right: 1, bottom: 1 };
  const [a = 'center', b = '25%'] = String(pos || 'center 25%').split(/\s+/);
  const v = t => t in named ? named[t] : parseFloat(t) / 100;
  const px = v(a), py = v(b);
  return [isFinite(px) ? px : .5, isFinite(py) ? py : .25];
}
/* style: 'photo' (founder photo on top, dark text panel below) or 'text' (plain light card). Falls back to text if the photo cannot be used. */
async function makeCard(sh, w, h, safeTop, safeBottom, style) {
  const s = sh._orig || sh;
  try { await document.fonts.load('italic 400 60px Newsreader'); await document.fonts.load('500 24px "IBM Plex Mono"'); } catch (_) { }
  const img = style === 'photo' && s.image ? await loadImg(asset(s.image)) : null;
  const draw = pic => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), pad = 96, mono = '500 26px "IBM Plex Mono", monospace';
    const T = pic ? { bg: '#0C0F14', ink: '#FFFFFF', muted: '#B7C0CC', accent: '#9FD0C0' } : { bg: '#F5F6F8', ink: '#0C0F14', muted: '#5F6775', accent: '#2F5D4E' };
    const ls = v => { if ('letterSpacing' in x) x.letterSpacing = v; };
    x.fillStyle = T.bg; x.fillRect(0, 0, w, h); x.textBaseline = 'alphabetic';
    const blockH = pic ? 190 : 230;
    const divider = h - safeBottom - blockH + (pic ? 0 : 16);
    let qTop;
    if (pic) {
      const photoH = Math.round(h * (h > w ? .5 : .46));
      const sc = Math.max(w / pic.naturalWidth, photoH / pic.naturalHeight), dw = pic.naturalWidth * sc, dh = pic.naturalHeight * sc;
      const [fx, fy] = focusOf(s.cardPos || s.imagePos);
      x.save(); x.beginPath(); x.rect(0, 0, w, photoH); x.clip();
      x.drawImage(pic, (w - dw) * fx, (photoH - dh) * fy, dw, dh); x.restore();
      const g = x.createLinearGradient(0, photoH - 140, 0, photoH + 6);
      g.addColorStop(0, 'rgba(12,15,20,0)'); g.addColorStop(1, 'rgba(12,15,20,1)');
      x.fillStyle = g; x.fillRect(0, photoH - 140, w, 146);
      x.font = '500 28px "IBM Plex Mono", monospace'; ls('3px');
      const tw = x.measureText(CONFIG.brand.toUpperCase()).width;
      x.fillStyle = 'rgba(12,15,20,.78)'; x.fillRect(pad - 24, safeTop - 12, tw + 48, 76);
      x.fillStyle = '#FFFFFF'; x.fillText(CONFIG.brand.toUpperCase(), pad, safeTop + 38); ls('0px');
      qTop = photoH + 36;
    } else {
      x.fillStyle = T.accent; x.fillRect(pad, safeTop, 72, 6);
      x.fillStyle = T.ink; x.font = '500 28px "IBM Plex Mono", monospace'; ls('3px');
      x.fillText(CONFIG.brand.toUpperCase(), pad, safeTop + 56); ls('0px');
      qTop = safeTop + 150;
    }
    const quote = '\u201C' + (sh.pullQuote || sh.headline) + '\u201D', maxW = w - pad * 2, avail = divider - qTop - (pic ? 36 : 40);
    let size = pic ? 66 : 88, lines;
    for (; size >= 32; size -= 2) {
      x.font = `italic 400 ${size}px Newsreader, Georgia, serif`;
      lines = wrapLines(x, quote, maxW);
      if (lines.length * size * 1.2 <= avail) break;
    }
    x.fillStyle = T.ink;
    lines.forEach((l, i) => x.fillText(l, pad, qTop + size + i * size * 1.2));
    x.fillStyle = pic ? 'rgba(255,255,255,.28)' : T.ink; x.fillRect(pad, divider, w - pad * 2, 2);
    const n = divider + (pic ? 62 : 70);
    x.fillStyle = T.ink; x.font = '400 46px Newsreader, Georgia, serif'; x.fillText(s.owner, pad, n);
    x.fillStyle = T.muted; x.font = mono; x.fillText([s.business, s.location].filter(Boolean).join('  \u00B7  ').slice(0, 60), pad, n + (pic ? 48 : 50));
    x.fillStyle = T.accent; x.fillText('Read the story' + (isSet(CONFIG.instagram) ? '  \u00B7  ' + CONFIG.instagram : ''), pad, n + (pic ? 94 : 100));
    return c;
  };
  if (img) { try { return await toBlobP(draw(img)); } catch (_) { /* photo blocked (for example when opened from a file): use the text card */ } }
  return toBlobP(draw(null));
}
let cardStyle = 'photo';
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

/* ---------- Story page extras ---------- */
let curStory = null;
const videoHtml = v => {
  const yt = String(v).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
  if (yt) return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(yt[1])}" title="Video" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  return `<video class="embed-video" controls preload="none" src="${esc(asset(v))}"></video>`;
};
function badgeCode(s) {
  const badge = absUrl('assets/badge/featured-badge.svg');
  return `<a href="${storyUrl(s)}" target="_blank" rel="noopener"><img src="${badge}" alt="Featured in ${CONFIG.brand}" width="180" height="60"></a>`;
}
function enhanceStory(sh) {
  const s = sh._orig || sh, root = $('#storyView');
  curStory = sh; stopListen();
  const grid = $('.story-grid', root), article = $('.article', root), head = $('.story-head', root), side = $('.side', root);
  if (!grid || !article) return;
  if (sh._lang) article.lang = sh._lang;

  const offers = String(s.offers || '').split(',').map(t => t.trim()).filter(Boolean);
  const SLUG = storySlug(s);

  /* tools: language, listen, copy link */
  const langs = s.translations ? Object.entries(s.translations) : [];
  const langBar = langs.length ? `<div class="langs" role="group" aria-label="Language">
    <button type="button" class="chip${sh._lang ? '' : ' on'}" data-act="lang" data-lang="">English</button>
    ${langs.map(([code, t]) => `<button type="button" class="chip${sh._lang === code ? ' on' : ''}" data-act="lang" data-lang="${esc(code)}" lang="${esc(code)}">${esc(t.label || code)}</button>`).join('')}</div>` : '';
  const tr = m => ` data-track="article_share" data-method="${m}" data-story="${SLUG}"`;
  head.insertAdjacentHTML('beforeend', `${langBar}<div class="tools" aria-label="Story tools">
    ${window.speechSynthesis ? iconBtn('listen', 'listen', LISTEN_LABEL, ' aria-pressed="false"') : ''}
    ${iconBtn('copylink', 'link', 'Copy link', tr('copy_link'))}
    <span class="sr-only" id="toolNote" role="status" aria-live="polite"></span></div>`);

  /* founder's own audio / video */
  const mediaBits = (s.video ? videoHtml(s.video) : '') + (s.audio ? `<audio class="embed-audio" controls preload="none" src="${esc(asset(s.audio))}"></audio>` : '');
  if (mediaBits) article.insertAdjacentHTML('afterbegin', `<div class="founder-media">${mediaBits}</div>`);

  /* the founder's website and Instagram; a booking page only when they have neither */
  const links = founderLinks(s).map(([k, url, , ev]) => [k === 'Website' ? 'Visit website' : 'Follow on Instagram', url, ev]);
  if (!links.length && s.booking) links.push(['Book with ' + s.owner.split(' ')[0], s.booking, 'founder_booking_click']);
  const corr = $('.correction', article);
  if (links.length) {
    const visitHtml = `<aside class="visit" aria-label="Visit ${esc(s.business)}"><h2>Visit ${esc(s.business)}</h2><p class="visit-links">${links.map(([text, url, ev]) => `<a class="svc-link" data-track="${ev}" data-loc="story_visit" data-story="${SLUG}" href="${esc(url)}" target="_blank" rel="noopener">${ev === 'instagram_click' ? linkIcon('insta') : ev === 'founder_website_click' ? linkIcon('globe') : ''}<span>${text}</span></a>`).join('')}</p></aside>`;
    if (corr) corr.insertAdjacentHTML('beforebegin', visitHtml); else article.insertAdjacentHTML('beforeend', visitHtml);
  }

  /* founder kit */
  if (side) {
    side.insertAdjacentHTML('beforeend', `<details class="box kit"><summary>Your founder kit</summary>
      <p>Featured here? Share your story with these.</p>
      ${s.image ? `<div class="card-style" role="group" aria-label="Quote card style"><button type="button" class="chip${cardStyle === 'photo' ? ' on' : ''}" data-act="cardstyle" data-style="photo" aria-pressed="${cardStyle === 'photo'}">With photo</button><button type="button" class="chip${cardStyle === 'text' ? ' on' : ''}" data-act="cardstyle" data-style="text" aria-pressed="${cardStyle === 'text'}">Text only</button></div>` : ''}
      <div class="kit-btns">
        <button type="button" class="btn btn-line btn-sm" data-act="card-square">Quote card (square)</button>
        <button type="button" class="btn btn-line btn-sm" data-act="card-story">Quote card (Instagram story)</button>
        <button type="button" class="btn btn-line btn-sm" data-act="badge">Copy badge code</button>
        <button type="button" class="btn btn-line btn-sm" data-act="caption">Copy caption</button>
      </div>
      <p class="kit-badge"><img src="/assets/badge/featured-badge.svg" alt="Featured in ${esc(CONFIG.brand)} badge" width="150" height="50"></p></details>`);
  }
}

/* ---------- Click handling for the buttons above ---------- */
const flash = (btn, text) => {
  clearTimeout(btn._t);
  if (btn.classList.contains('icon-btn')) {   /* icon buttons show a tick, and say what happened for screen readers */
    if (!btn.dataset.html) { btn.dataset.html = btn.innerHTML; btn.dataset.label = btn.getAttribute('aria-label'); }
    btn.innerHTML = IC.check; btn.classList.add('done'); btn.title = text;
    const n = $('#toolNote'); if (n) n.textContent = text;
    btn._t = setTimeout(() => { btn.innerHTML = btn.dataset.html; btn.classList.remove('done'); btn.title = btn.dataset.label; delete btn.dataset.html; if (n) n.textContent = ''; }, 1800);
    return;
  }
  const old = btn.dataset.old || btn.textContent; btn.dataset.old = old; btn.textContent = text;
  btn._t = setTimeout(() => { btn.textContent = old; }, 1800);
};
document.addEventListener('click', async e => {
  const pre = e.target.closest('[data-prefill]');
  if (pre) {
    e.preventDefault();
    const m = $('#mMsg');
    const ts = $('#mType'); if (ts && pre.dataset.type) ts.value = pre.dataset.type;
    if (m) { m.value = pre.dataset.prefill; m.focus(); const g = $('#get-in-touch'); if (g) g.scrollIntoView({ behavior: 'smooth' }); }
    else location.href = '/contact/?prefill=' + encodeURIComponent(pre.dataset.prefill) + (pre.dataset.type ? '&type=' + encodeURIComponent(pre.dataset.type) : '');
    return;
  }
  const b = e.target.closest('[data-act]');
  if (!b || !curStory) return;
  const sh = curStory, s = sh._orig || sh, act = b.dataset.act;
  if (act === 'listen') toggleListen(b);
  else if (act === 'copylink') { await copyText(storyUrl(s)); flash(b, 'Link copied'); }
  else if (act === 'badge') { await copyText(badgeCode(s)); flash(b, 'Code copied'); }
  else if (act === 'caption') { await copyText(`I'm featured in ${CONFIG.brand}! Read my story: ${storyUrl(s)}`); flash(b, 'Caption copied'); }
  else if (act === 'card-square' || act === 'card-story') {
    const story = act === 'card-story';
    flash(b, 'Making…');
    const blob = await makeCard(sh, 1080, story ? 1920 : 1080, story ? 250 : 96, story ? 340 : 96, s.image && cardStyle === 'photo' ? 'photo' : 'text');
    if (blob) download(blob, slugOf(s.business) + (story ? '-story-card.png' : '-quote-card.png'));
    flash(b, 'Downloaded');
  }
  else if (act === 'cardstyle') {
    cardStyle = b.dataset.style;
    $$('[data-act="cardstyle"]').forEach(x => { const on = x.dataset.style === cardStyle; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  }
  else if (act === 'lang') {
    const code = b.dataset.lang, t = code && s.translations[code];
    showStory(t ? Object.assign({}, s, t, { _orig: s, _lang: code }) : s);
  }
});

/* ---------- Inline form errors, linked to their field so screen readers read them ---------- */
const fieldProblem = el => {
  if (el.type === 'checkbox') return el.required && !el.checked ? 'Please tick this box to continue.' : '';
  if (el.type === 'file') return el.validationMessage;
  const x = el.value.trim();
  if (el.required && !x) return 'Please fill in this field.';
  if (el.type === 'email' && x && !el.checkValidity()) return 'Please enter an email address like name@example.com.';
  if (x && el.minLength > 0 && x.length < el.minLength) return 'Please write at least ' + el.minLength + ' characters.';
  return '';
};
function setError(el, text) {
  const id = el.id + '-err';
  const ids = (el.getAttribute('aria-describedby') || '').split(' ').filter(x => x && x !== id);
  let box = document.getElementById(id);
  if (text) {
    if (!box) { box = document.createElement('small'); box.id = id; box.className = 'field-err'; el.closest('label').after(box); }
    box.textContent = text; ids.push(id); el.setAttribute('aria-invalid', 'true');
  } else { if (box) box.remove(); el.removeAttribute('aria-invalid'); }
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
  return !text;
}
const showError = el => setError(el, fieldProblem(el)), clearError = el => setError(el, '');
function inlineErrors(form, say) {
  const note = $('.note', form), idle = note.innerHTML, idleClass = note.className;
  const fields = () => $$('input, textarea', form).filter(el => el.id && el.name !== '_hp' && !el.closest('.fn-captcha'));
  let shown = 0;   // how many problems the summary line is currently reporting
  const summary = n => {
    if (n === shown) return;
    shown = n;
    if (n) say('err', n === 1 ? 'Please fix the field marked above.' : 'Please fix the ' + n + ' fields marked above.');
    else { note.className = idleClass; note.innerHTML = idle; }
  };
  const update = e => {
    if (e.target.getAttribute('aria-invalid') !== 'true') return;
    showError(e.target); if (shown) summary($$('[aria-invalid="true"]', form).length);
  };
  form.addEventListener('input', update); form.addEventListener('change', update);
  form.addEventListener('reset', () => {
    fields().forEach(el => { if (el.getAttribute('aria-invalid')) clearError(el); });
    if (shown) summary(0);
  });
  return () => {
    const bad = fields().filter(el => !showError(el));
    summary(bad.length);
    if (bad.length) bad[0].focus();
    return !bad.length;
  };
}

/* ---------- Form helper (nominations, newsletter) ---------- */
function wireForm(form, build) {
  const note = $('.note', form), btn = $('button[type="submit"]', form);
  const say = (kind, html) => { note.className = 'note' + (kind ? ' ' + kind : ''); note.innerHTML = html; };
  const valid = form.id === 'nominateForm' ? inlineErrors(form, say) : () => form.checkValidity() || (form.reportValidity(), false);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!valid()) return;
    if ($('[name="_hp"]', form).value || Date.now() - PAGE_LOADED < 3000) { form.reset(); return; }
    const { subject, fields, body, replyTo, endpoint } = build();
    if (location.protocol === 'file:') {
      openMail(subject, body);
      say('', 'Your email app should open with the message ready. If it did not: ' + fallbackLinks(subject, body));
      return;
    }
    const human = captcha.require(form, say); if (!human) return;
    const lab = btn.querySelector('.cb-label') || btn, label = lab.textContent; btn.disabled = true; lab.textContent = 'Sending…'; say('', 'Sending…');
    try {
      await postForm(fields, subject, replyTo, { endpoint, captcha: human });
      track(form.id === 'newsletterForm' ? 'newsletter_signup' : 'nomination_submit');
      say('ok', form.dataset.thanks || 'Thank you, that has been sent.');
      form.reset();
    } catch (err) {
      console.warn('Form was not delivered:', err && err.message);
      openMail(subject, body);
      say('err', 'That did not send directly, so your email app should open with the message ready. If it did not: ' + fallbackLinks(subject, body) + reasonNote(err));
    } finally { captcha.reset(form); btn.disabled = false; lab.textContent = label; }
  });
}

/* ---------- Founder photographs (question 14): 2 to 4 images, drag and drop, live previews ---------- */
const PHOTO_MIN = 2, PHOTO_COUNT_MAX = 4, PHOTO_TYPE = /^image\/(jpeg|png|webp)$/, PHOTO_EXT = /\.(jpe?g|png|webp)$/i;
function wirePhotos(form, onChange) {
  const input = $('#sPhoto', form), zone = $('#phZone', form), grid = $('#phGrid', form), count = $('#phCount', form),
    msg = $('#phMsg', form), maxNote = $('#phMax', form), gate = $('#phGate', form), submit = $('button[type="submit"]', form);
  let items = [], busy = false;
  const PU = (typeof CONFIG !== 'undefined' && CONFIG.photoUpload) || {}, cloud = !!(PU.cloudName && PU.uploadPreset);
  const done = () => items.filter(i => i.st === 'done');
  const key = f => [f.name, f.size, f.lastModified].join('|');
  const size = b => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const okType = f => PHOTO_TYPE.test(f.type) || (!f.type && PHOTO_EXT.test(f.name));
  const sync = () => { try { const dt = new DataTransfer(); items.forEach(i => dt.items.add(i.file)); input.files = dt.files; } catch (_) { } };
  const X = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg>';

  function upload(it) {
    if (!cloud) { it.st = 'done'; return; }
    it.st = 'up'; it.pct = 0; it.err = '';
    const fd = new FormData(); fd.append('file', it.file); fd.append('upload_preset', PU.uploadPreset);
    const x = new XMLHttpRequest(); it.xhr = x;
    const paint = () => { const el = grid.querySelector('[data-u="' + it.key.replace(/"/g, '') + '"] .ph-bar i'); if (el) el.style.width = it.pct + '%'; };
    x.open('POST', 'https://api.cloudinary.com/v1_1/' + encodeURIComponent(PU.cloudName) + '/image/upload');
    x.upload.onprogress = e => { if (e.lengthComputable) { it.pct = Math.round(e.loaded / e.total * 100); paint(); } };
    const fail = m => { if (it.gone) return; it.st = 'err'; it.err = m; render(); };
    x.onload = () => {
      if (it.gone) return;
      let r = null; try { r = JSON.parse(x.responseText); } catch (_) { }
      if (x.status >= 200 && x.status < 300 && r && r.secure_url) { it.st = 'done'; it.href = r.secure_url; it.del = r.delete_token || ''; render(); say([]); }
      else fail((r && r.error && r.error.message) || 'Upload failed');
    };
    x.onerror = () => fail('Network problem'); x.ontimeout = () => fail('Timed out'); x.timeout = 120000;
    x.send(fd);
  }
  function render() {
    const n = done().length, full = items.length >= PHOTO_COUNT_MAX;
    grid.innerHTML = Array.from({ length: PHOTO_COUNT_MAX }, (_, i) => {
      const it = items[i];
      if (it) return `<li class="ph-slot is-filled is-${it.st}" data-u="${esc(it.key)}"><img src="${it.url}" alt="Preview of photo ${i + 1}: ${esc(it.file.name)}"><button type="button" class="ph-x" data-remove="${i}" aria-label="Remove photo ${i + 1}: ${esc(it.file.name)}">${X}</button><span class="ph-name"><b>${esc(it.file.name)}</b><i>${size(it.file.size)}</i></span>${it.st === 'up' ? `<span class="ph-bar" role="progressbar" aria-label="Uploading photo ${i + 1}" aria-valuemin="0" aria-valuemax="100"><i style="width:${it.pct || 0}%"></i></span>` : ''}${it.st === 'err' ? `<span class="ph-fail"><b>Upload failed</b><small>${esc((it.err || '').slice(0, 90))}</small><button type="button" class="ph-retry" data-retry="${i}">Retry</button></span>` : ''}</li>`;
      if (full) return '';
      const req = i < PHOTO_MIN;
      return `<li class="ph-slot is-empty ${req ? 'is-req' : 'is-opt'}"><button type="button" class="ph-empty" data-add aria-label="Add photo ${i + 1} (${req ? 'required' : 'optional'})"><span class="ph-n">0${i + 1}</span><span class="ph-tag">${req ? 'Required' : 'Optional'}</span></button></li>`;
    }).join('');
    count.textContent = n + ' / ' + PHOTO_COUNT_MAX + ' images uploaded' + (n < PHOTO_MIN ? ' · Minimum ' + PHOTO_MIN + ' required' : '');
    count.classList.toggle('is-ok', n >= PHOTO_MIN);
    zone.disabled = full; zone.classList.toggle('is-full', full); maxNote.hidden = !full;
    zone.setAttribute('aria-label', full ? 'Maximum of 4 photographs reached' : '');
    if (!full) zone.removeAttribute('aria-label');
    const up = items.some(i => i.st === 'up'), bad = items.some(i => i.st === 'err');
    gate.hidden = n >= PHOTO_MIN && !up && !bad;
    gate.textContent = bad ? 'Retry or remove the photo that failed to upload.' : up ? 'Uploading your photographs…' : 'Add at least 2 photographs to send your application.';
    updateGate();
    onChange && onChange();
  }
  function updateGate() { if (submit) submit.disabled = busy || done().length < PHOTO_MIN || items.some(i => i.st !== 'done'); }
  function say(list) { msg.innerHTML = list.length ? list.map(t => '<span>' + esc(t) + '</span>').join('') : ''; msg.classList.toggle('on', !!list.length); }

  function add(list) {
    const errs = [], added = []; let dropped = 0;
    for (const f of Array.from(list)) {
      if (!okType(f)) { errs.push(f.name + ' is not a supported format. Please use a JPG, PNG or WebP image.'); continue; }
      if (f.size > PHOTO_MAX) { errs.push(f.name + ' is ' + size(f.size) + ', which is over the 5 MB limit. Please choose a smaller image.'); continue; }
      if (!f.size) { errs.push(f.name + ' looks empty. Please choose another image.'); continue; }
      if (items.some(i => i.key === key(f))) { errs.push(f.name + ' has already been added.'); continue; }
      if (items.length >= PHOTO_COUNT_MAX) { dropped++; continue; }
      const it = { file: f, key: key(f), url: URL.createObjectURL(f), st: 'done' }; items.push(it); added.push(it);
    }
    if (dropped) errs.push('Only ' + PHOTO_COUNT_MAX + ' photographs can be added, so ' + dropped + (dropped === 1 ? ' image was' : ' images were') + ' left out.');
    sync(); added.forEach(upload); render(); say(errs);
  }
  const drop = it => { it.gone = true; try { it.xhr && it.xhr.abort(); } catch (_) { } if (cloud && it.del) { try { const d = new FormData(); d.append('token', it.del); fetch('https://api.cloudinary.com/v1_1/' + encodeURIComponent(PU.cloudName) + '/delete_by_token', { method: 'POST', body: d, keepalive: true }).catch(() => { }); } catch (_) { } } };
  const remove = i => { const it = items[i]; if (!it) return; drop(it); URL.revokeObjectURL(it.url); items.splice(i, 1); sync(); render(); say([]); };

  zone.addEventListener('click', () => { if (items.length < PHOTO_COUNT_MAX) input.click(); });
  grid.addEventListener('click', e => {
    const rt = e.target.closest('[data-retry]'); if (rt) { const it = items[+rt.dataset.retry]; if (it) { upload(it); render(); say([]); } return; }
    const rm = e.target.closest('[data-remove]'); if (rm) { remove(+rm.dataset.remove); zone.disabled ? $('.ph-x', grid) && $('.ph-x', grid).focus() : zone.focus(); return; }
    if (e.target.closest('[data-add]') && items.length < PHOTO_COUNT_MAX) input.click();
  });
  input.addEventListener('change', () => { const picked = Array.from(input.files); add(picked.filter(f => !items.some(i => i.file === f))); });
  ['dragenter', 'dragover'].forEach(t => zone.addEventListener(t, e => { e.preventDefault(); if (items.length < PHOTO_COUNT_MAX) zone.classList.add('is-drag'); if (e.dataTransfer) e.dataTransfer.dropEffect = items.length < PHOTO_COUNT_MAX ? 'copy' : 'none'; }));
  ['dragleave', 'dragend'].forEach(t => zone.addEventListener(t, e => { if (!zone.contains(e.relatedTarget)) zone.classList.remove('is-drag'); }));
  zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('is-drag'); if (items.length >= PHOTO_COUNT_MAX) { say(['You’ve reached the maximum of 4 photographs.']); return; } add(e.dataTransfer ? e.dataTransfer.files : []); });
  form.addEventListener('reset', () => { items.forEach(i => { i.gone = true; try { i.xhr && i.xhr.abort(); } catch (_) { } URL.revokeObjectURL(i.url); }); items = []; render(); say([]); });
  render();
  return { files: () => done().map(i => i.file), urls: () => cloud ? done().map(i => i.href) : [], cloud, count: () => done().length, setBusy: b => { busy = b; updateGate(); }, refresh: updateGate };
}

/* ---------- Apply to be featured: 15 required questions and 2 to 4 photos, saved draft, progress, confirmation ---------- */
const PHOTO_MAX = 5 * 1024 * 1024, DRAFT_KEY = 'fn-apply-draft-v1';
function wireStoryForm() {
  const form = $('#storyForm'); if (!form) return;
  $$('[data-reply-time]').forEach(e => e.textContent = CONFIG.replyTime || 'within a few days');
  const note = $('.note', form), btn = $('button[type="submit"]', form), photo = $('#sPhoto', form);
  let photos = null;
  const say = (kind, html) => { note.className = 'note' + (kind ? ' ' + kind : ''); note.innerHTML = html; };
  const v = id => $(id, form).value.trim();
  const fields = $$('input[type="text"],input[type="email"],textarea', form).filter(el => el.name && el.name !== '_hp');
  const checks = $$('input[type="checkbox"]', form);
  const required = [...fields.filter(el => el.required), ...checks.filter(el => el.required), photo];

  /* progress */
  const fill = $('#progFill'), ptxt = $('#progText'), bar = $('.progress-bar', form);
  const isDone = el => el === photo ? !!photos && photos.count() >= PHOTO_MIN : el.type === 'checkbox' ? el.checked : (el.value.trim().length >= (el.minLength > 0 ? el.minLength : 1) && el.checkValidity());
  const live = $('#progLive'); let wasComplete = false;
  const progress = (silent) => {
    const done = required.filter(isDone).length, pct = Math.round(done / required.length * 100), complete = done === required.length;
    ptxt.textContent = complete ? 'Ready to send' : done + ' of ' + required.length + ' required'; fill.style.width = pct + '%'; bar.setAttribute('aria-valuenow', pct);
    form.classList.toggle('is-complete', complete);
    if (complete && !wasComplete && silent !== true) {
      form.classList.remove('celebrate'); void form.offsetWidth; form.classList.add('celebrate');   // plays once per fill
      live.textContent = 'All questions answered. Ready to send.';
    }
    if (!complete) { form.classList.remove('celebrate'); live.textContent = ''; }
    wasComplete = complete;
  };

  /* draft saved on this device (never leaves the browser until you send) */
  const ds = $('#draftState'), banner = $('#draftBanner'); let timer;
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (_) { return null; } },
    set(o) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(o)); return true; } catch (_) { return false; } },
    del() { try { localStorage.removeItem(DRAFT_KEY); } catch (_) { } }
  };
  const snapshot = () => Object.fromEntries(fields.map(el => [el.id, el.value]));
  const save = () => {
    const o = snapshot(); if (!Object.values(o).some(x => x.trim())) { store.del(); ds.textContent = ''; return; }
    ds.textContent = store.set(o) ? 'Draft saved on this device' : '';
  };
  const restore = () => {
    const d = store.get(); if (!d) return false; let any = false;
    fields.forEach(el => { if (d[el.id]) { el.value = d[el.id]; any = true; } });
    return any;
  };
  const params = new URLSearchParams(location.search), invite = params.get('invite');
  if (restore()) banner.hidden = false;
  if (invite && !$('#sInvite').value) $('#sInvite').value = invite.slice(0, 40);
  form.addEventListener('input', () => { progress(); clearTimeout(timer); timer = setTimeout(save, 400); });
  form.addEventListener('change', progress);
  $('#draftClear').addEventListener('click', () => { if (!confirm('Clear everything you have typed and start again?')) return; form.reset(); store.del(); banner.hidden = true; ds.textContent = ''; progress(true); });
  progress(true);

  const valid = inlineErrors(form, say);
  photos = wirePhotos(form, () => progress(true));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!valid()) return;
    if ($('[name="_hp"]', form).value || Date.now() - PAGE_LOADED < 3000) { form.reset(); return; }
    if (photos.count() < PHOTO_MIN) { say('err', 'Please add at least 2 photographs (up to 4) before sending.'); $('#phZone', form).focus(); return; }
    const files = photos.files(), urls = photos.urls(), invCode = v('#sInvite');
    const answers = [
      ['1. Full name', v('#sName')], ['2. Business or studio name', v('#sBiz')], ['3. Website', v('#sSite')], ['4. Instagram profile', v('#sInsta')],
      ['5. City and country', v('#sCity')], ['6. Email', v('#sEmail')], ['Invite code', invCode || 'None'],
      ['7. How did you start, and why this business?', v('#sStarted')], ['8. What did your first year look like?', v('#sYear1')],
      ['9. Who are your regular customers, and what do they say about you?', v('#sCustomers')], ['10. What do you do differently from others near you?', v('#sDifferent')],
      ["11. What is a moment you're proud of?", v('#sProud')], ['12. What is hard about running it?', v('#sChallenges')],
      ['13. What advice would you give someone starting out?', v('#sAdvice')],
      ['14. Founder photographs', urls.length ? urls.length + ' uploaded:\n' + urls.join('\n') : files.length + ' attached: ' + files.map(f => f.name).join(', ')],
      ['15. Permission to edit and publish the story', 'Yes, given'], ['16. Agrees to be contacted about the feature', 'Yes']
    ];
    const subject = 'Application: ' + v('#sName') + ' (' + v('#sBiz') + ')' + (invCode ? ' [invite ' + invCode + ']' : ''), replyTo = v('#sEmail');
    const body = answers.map(([q, a]) => q + '\n' + a).join('\n\n');
    if (location.protocol === 'file:') { openMail(subject, body); say('', 'Your email app should open with your answers ready. If it did not: ' + fallbackLinks(subject, body)); return; }
    const human = captcha.require(form, say); if (!human) return;
    const payload = Object.fromEntries(answers); urls.forEach((u, i) => payload['Photo ' + (i + 1) + ' link'] = u);
    const lab = btn.querySelector('.cb-label') || btn, label = lab.textContent; photos.setBusy(true); btn.disabled = true; lab.textContent = 'Sending…'; say('', 'Sending your application…');
    try {
      const { photoSent } = await postForm(payload, subject, replyTo, { files: urls.length ? [] : files, captcha: human });
      track('application_submit', { has_photo: files.length > 0, photo_count: files.length });
      store.del();
      showDone(answers, v('#sName'), replyTo, files.length && !urls.length && !photoSent ? subject : '');
      captcha.reset(form); form.reset(); progress(true); ds.textContent = '';
    } catch (err) {
      console.warn('Application was not delivered:', err && err.message);
      openMail(subject, body);
      say('err', 'That did not send directly, so your email app should open with your answers ready (your answers are still here and saved). If it did not: ' + fallbackLinks(subject, body) + '<br><small>Please attach your photographs to that email.</small>' + reasonNote(err));
    } finally { captcha.reset(form); photos.setBusy(false); lab.textContent = label; }
  });

  function showDone(answers, name, email, photoSubject) {
    const done = $('#storyDone');
    $('#doneName').textContent = name.split(' ')[0] || name; $('#doneEmail').textContent = email;
    const pn = $('#donePhoto');
    if (photoSubject) { pn.hidden = false; pn.innerHTML = 'Your photographs could not be attached. Please email them to <strong>' + esc(CONFIG.email) + '</strong> with the subject <em>' + esc(photoSubject) + '</em>.'; } else pn.hidden = true;
    $('#doneSave').onclick = () => {
      const text = 'My application to ' + CONFIG.brand + '\n' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '\n\n' + answers.map(([q, a]) => q + '\n' + a).join('\n\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = 'my-application-' + CONFIG.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    };
    form.hidden = true; done.hidden = false; done.scrollIntoView({ block: 'start', behavior: 'smooth' }); done.focus({ preventScroll: true });
  }
}

/* ---------- Static sections ---------- */
function renderExtras() {
  const fl = $('#faqList');
  if (fl) fl.innerHTML = FAQ.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
  const pg = $('#principlesGrid');
  if (pg) pg.innerHTML = PRINCIPLES.map((t, i) => `<div><span class="mono">0${i + 1}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('');
  const vs = $('#voices');
  if (vs) {
    vs.hidden = !TESTIMONIALS.length;
    $('#voicesGrid').innerHTML = TESTIMONIALS.map(t => `<figure class="voice${t.quote.length > 220 ? ' voice--long' : ''}"><blockquote><p>“${esc(t.quote)}”</p></blockquote><figcaption class="mono">${esc(t.name)}${t.business ? ', ' + esc(t.business) : ''}</figcaption></figure>`).join('');
  }
  const pk = $('#packages');
  if (pk) pk.innerHTML = PACKAGES.map(p => `<article class="pack${p.popular ? ' popular' : ''}">${p.popular ? '<span class="pop-tag mono">Most popular</span>' : ''}<h3>${esc(p.title)}</h3><p class="price mono">${esc(p.price || 'Ask for a quote')}</p><p>${esc(p.text)}</p><ul>${p.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul><a class="btn ${p.popular ? 'btn-cta' : 'btn-line'}" href="/contact/" data-prefill="${esc("Hi, I'd like to ask about the " + p.title + ". My business and what I need: ")}">Ask about this</a></article>`).join('');
  const sf = $('#servicesFor'); if (sf) sf.textContent = SERVICES_FOR;
  const st = $('#svcSteps');
  if (st) st.innerHTML = SERVICE_STEPS.map((x, i) => `<li><span class="mono">0${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join('');
  const sq = $('#svcFaq');
  if (sq) sq.innerHTML = SERVICE_FAQ.map(f => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
  const sw = $('#svcWork'), swSec = $('#sv-work');
  if (sw) {
    const img = f => '/' + String(f).replace(/^\.?\//, '');
    sw.innerHTML = WORK.map(w => { const ext = /^https?:/i.test(w.url || ''); return `<article class="sv-project"><a class="sv-shot" href="${esc(w.url || '#')}"${ext ? ' target="_blank" rel="noopener"' : ''} aria-label="View ${esc(w.name)}">${w.image ? `<img class="sv-shot-d" src="${img(w.image)}" alt="${esc(w.name)} website on a laptop" width="1200" height="750" loading="lazy">` : ''}${w.mobile ? `<img class="sv-shot-m" src="${img(w.mobile)}" alt="${esc(w.name)} website on a phone" loading="lazy">` : ''}</a><div class="sv-project-body">${w.tag ? `<span class="sv-tag mono">${esc(w.tag)}</span>` : ''}<h3>${esc(w.name)}</h3><p>${esc(w.text)}</p><ul class="sv-chips">${(w.services || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="svc-link" href="${esc(w.url || '#')}"${ext ? ' target="_blank" rel="noopener"' : ''}>View project <span aria-hidden="true">&rarr;</span></a></div></article>`; }).join('');
    if (swSec) swSec.hidden = !WORK.length;
  }
  const auditHtml = `<div class="audit"><span class="audit-tag mono">Free</span><div><h3>${esc(AUDIT.title)}</h3><p>${esc(AUDIT.text)}</p></div><a class="btn btn-cta" href="/contact/" data-prefill="I'd like the free mini website audit. My website or Instagram link: ">Ask for my audit</a></div>`;
  ['#audit'].forEach(sel => { const el = $(sel); if (el) el.innerHTML = auditHtml; });

  const nom = $('#nominateForm');
  if (nom) wireForm(nom, () => {
    const v = id => $(id, nom).value.trim();
    const fields = { your_name: v('#nName'), your_email: v('#nEmail'), founder: v('#nFounder'), founder_link: v('#nLink'), why: v('#nWhy') };
    return {
      subject: 'Founder nomination: ' + fields.founder, replyTo: fields.your_email, fields,
      body: `Nominated by: ${fields.your_name} (${fields.your_email})\nFounder: ${fields.founder}\nInstagram or website: ${fields.founder_link}\n\nWhy: ${fields.why}`
    };
  });
  wireStoryForm();
  const nl = $('#newsletterForm');
  if (nl) wireForm(nl, () => {
    const em = $('#nlEmail', nl).value.trim();
    return { subject: 'Newsletter sign-up', replyTo: em, fields: { email: em, consent: 'Agreed to receive the newsletter' }, body: 'Please add me to the newsletter: ' + em, endpoint: (CONFIG.newsletterEndpoint || '').trim() };
  });
}

/* ---------- Analytics (off until you set CONFIG.analytics.domain) ---------- */
function initAnalytics() {
  const a = CONFIG.analytics;
  if (!a || !a.domain) return;
  const s = document.createElement('script');
  s.defer = true; s.dataset.domain = a.domain; s.src = a.src || 'https://plausible.io/js/script.hash.js';
  document.head.appendChild(s);
}

function initFeatures() {
  renderFilters();
  renderExtras();
  initAnalytics();
  const sel = $('#filters');
  if (sel) sel.addEventListener('change', e => { if (e.target.id === 'fCountry') location.href = e.target.value; });
}
/* Testimonial: show the original email when "Original feedback verified via email" is clicked */
document.addEventListener('click', function (e) {
  var t = e.target.closest && e.target.closest('[data-tm-proof]');
  var d = document.getElementById('tm-dialog');
  if (t && d && d.showModal) { d.showModal(); return; }
  if (d && e.target === d && d.close) d.close();
});
