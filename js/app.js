/* The Founders Notes: rendering code. Content lives in /data, so you should not need to edit this file. */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const mailto = subject => 'mailto:' + CONFIG.email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
const instaUrl = () => 'https://instagram.com/' + CONFIG.instagram.replace(/[@\[\]\s]/g, '');
const isSet = v => !!v && !/^\[/.test(String(v).trim());
const waUrl = () => isSet(CONFIG.whatsapp) ? 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent('Hi, I found you through ' + CONFIG.brand) : mailto('WhatsApp enquiry');
const calUrl = () => isSet(CONFIG.calendly) ? CONFIG.calendly : mailto('Book a call');
const igUrl = () => isSet(CONFIG.instagram) ? instaUrl() : '/contact/';
const external = u => /^https?:/.test(u);
const BASE_TITLE = CONFIG.brand + ' — Free stories for independent founders';
const N = () => document.createElement('div');   // a throw-away element, so code can run on pages that do not contain every section

/* ---------- Addresses: every page has its own real URL ---------- */
const slugify = t => String(t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const storySlug = s => (s.slug && slugify(s.slug)) || slugify(s.owner) || ('story-' + s.id);
const storyPath = s => (s.section === 'founders' ? '/founders/' : '/stories/') + storySlug(s) + '/';   // Founders stories have their own address space
const asset = p => /^(https?:|\/|data:)/.test(p) ? p : '/' + String(p).replace(/^\.\//, '');
const PAGES = { home: '/', stories: '/stories/', founders: '/founders/', about: '/about/', 'get-featured': '/get-featured/', 'submit-story': '/submit-story/', services: '/services/', contact: '/contact/', 'editorial-policy': '/editorial-policy/', 'submission-guidelines': '/submission-guidelines/', terms: '/terms/', 'sponsored-content': '/sponsored-content/', 'website-terms': '/website-terms/', 'refund-policy': '/refund-policy/' };
const tally = pick => { const m = new Map(); STORIES.forEach(s => [].concat(pick(s)).filter(Boolean).forEach(k => m.set(k, (m.get(k) || 0) + 1))); return m; };
/* A topic or country gets its own page once at least two stories share it */
const topicNames = () => [...tally(s => Array.isArray(s.tags) ? s.tags : [])].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([k]) => k);
const placeNames = () => [...tally(s => String(s.location || '').split(',').pop().trim())].filter(([, n]) => n >= 2).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([k]) => k);
/* Tag pages exist for every tag (old links keep working), but only tags shared by 2+ stories are linked to and indexed */
const topicLinked = () => { const m = tally(s => Array.isArray(s.tags) ? s.tags : []); return topicNames().filter(t => m.get(t) >= 2); };
/* Categories: the five sections of the publication (data/categories.js). One primary category per story. */
const CATS = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) ? CATEGORIES : [];
const catOf = s => CATS.find(c => c.name === s.category) || null;
const categoryPath = c => '/category/' + c.slug + '/';
const catCount = c => STORIES.filter(s => s.category === c.name).length;
const shownCats = () => CATS.filter(c => catCount(c) >= 3);   // smaller categories keep their pages but are not listed
const tagPath = t => '/tag/' + slugify(t) + '/';
const countryPath = c => '/country/' + slugify(c) + '/';
function parseRoute(path) {
  let p = String(path || '/').replace(/index\.html$/, '').replace(/\/+/g, '/');
  if (!p.endsWith('/')) p += '/';
  for (const [page, url] of Object.entries(PAGES)) if (url === p) return { page, path: p };
  let m;
  const fr = typeof parseFounders === 'function' && parseFounders(p); if (fr) return fr;   // /founders/<slug>/ and /founders/category/<slug>/
  if ((m = p.match(/^\/stories\/([^/]+)\/$/))) { const s = STORIES.find(x => storySlug(x) === decodeURIComponent(m[1])); if (s) return { page: 'story', story: s, path: p }; }
  if ((m = p.match(/^\/category\/([^/]+)\/$/))) { const c = CATS.find(x => x.slug === m[1]); if (c) return { page: 'stories', category: c, path: p }; }
  if ((m = p.match(/^\/tag\/([^/]+)\/$/))) { const t = topicNames().find(x => slugify(x) === m[1]); if (t) return { page: 'stories', tag: t, path: p }; }
  if ((m = p.match(/^\/country\/([^/]+)\/$/))) { const c = placeNames().find(x => slugify(x) === m[1]); if (c) return { page: 'stories', country: c, path: p }; }
  return { page: 'home', path: '/', unknown: true };
}
/* Every address the build has to create a page for */
function allRoutes() { return [...Object.values(PAGES), ...CATS.map(categoryPath), ...STORIES.map(storyPath), ...(typeof foundersRoutes === 'function' ? foundersRoutes() : []), ...topicNames().map(tagPath), ...placeNames().map(countryPath)]; }
/* Old links such as /#story-2 or /#about still work: they are sent to the new address */
function legacyRedirect() {
  if (!/^\/(index\.html)?$/.test(location.pathname)) return;
  const h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
  let to = null, m;
  if ((m = h.match(/^story-(.+)$/))) { const s = STORIES.find(x => x.id === m[1]); if (s) to = storyPath(s); }
  else if ((m = h.match(/^tag-(.+)$/))) to = topicNames().includes(m[1]) ? tagPath(m[1]) : PAGES.stories;
  else if ((m = h.match(/^country-(.+)$/))) to = placeNames().includes(m[1]) ? countryPath(m[1]) : PAGES.stories;
  else to = { stories: '/stories/', about: '/about/', 'get-featured': '/get-featured/', faq: '/get-featured/#faq', services: '/services/', 'get-in-touch': '/contact/', contact: '/contact/', principles: '/about/#principles', voices: '/about/#voices', mission: '/about/#mission' }[h] || null;
  if (to) location.replace(to);
}


/* ---------- Cover art: neutral placeholder shown when a story has no photo ---------- */
const COVERS = {
  paper: { art: "none", color: "#E9E7E1", accent: "#1F2A2A", shape: "#1F2A2A", ink: "#C9C5BB", inkLight: "#1F2A2A", inkDark: "#E9E7E1" }
};

function initialsOf(s) {
  if (s.initials) return s.initials;
  return s.business.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}
const hashStr = str => { let x = 0; for (const ch of String(str)) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x; };
const coverKey = s => COVERS[s.cover] ? s.cover : Object.keys(COVERS)[hashStr(s.id) % Object.keys(COVERS).length];
const coverOf = s => COVERS[coverKey(s)];
/* second pattern for every other story that shares a colour (counted from the oldest, so adding new stories never changes old covers) */
const coverVariant = s => STORIES.slice(STORIES.indexOf(s._orig || s) + 1).filter(x => coverKey(x) === coverKey(s)).length % 2;
function art(s, align = 'xMidYMid', ty = 375) {
  const c = coverOf(s);
  const sh = c.shape, ac = c.accent;
  const variant = coverVariant(s);
  const ln = `fill="none" stroke="${sh}" stroke-opacity=".3" stroke-width="1.5"`;
  let g = '';
  const fam = c.art || 'rings';
  if (fam === 'none') {
    g = '';
  } else if (fam === 'rings') {
    if (variant === 0) {
      let p = ''; for (let r = 50; r <= 260; r += 52) p += `<circle cx="450" cy="180" r="${r}"/>`;
      g = `<g ${ln}>${p}</g><circle cx="450" cy="180" r="20" fill="${ac}"/>`;
    } else {
      g = `<g ${ln}><path d="M290 250A130 130 0 0 1 550 250"/><path d="M0 250H600"/><path d="M340 280H500M370 308H470M400 336H440"/></g><circle cx="420" cy="170" r="20" fill="${ac}"/>`;
    }
  } else if (fam === 'lines') {
    if (variant === 0) {
      let p = ''; for (let i = 0; i < 9; i++) p += `<path d="M${260 + i * 42} -10L${60 + i * 42} 460"/>`;
      g = `<g ${ln}>${p}</g><path d="M${260 + 4 * 42} -10L${60 + 4 * 42} 460" stroke="${ac}" stroke-width="5" fill="none"/>`;
    } else {
      let p = ''; const wave = y => `<path d="M230 ${y}Q320 ${y - 34} 410 ${y}T590 ${y}"/>`;
      for (let i = 0; i < 6; i++) p += wave(90 + i * 46);
      g = `<g ${ln}>${p}</g><path d="M230 182Q320 148 410 182T590 182" stroke="${ac}" stroke-width="4" fill="none"/>`;
    }
  } else if (fam === 'petals') {
    if (variant === 0) {
      g = `<g ${ln}><circle cx="370" cy="140" r="105"/><circle cx="465" cy="190" r="105"/><circle cx="395" cy="250" r="105"/></g><circle cx="430" cy="190" r="18" fill="${ac}"/>`;
    } else {
      let p = ''; for (let i = 0; i < 8; i++) p += `<path d="M${320 + i * 38} -10C${260 + i * 38} 110 ${390 + i * 38} 190 ${330 + i * 38} 340"/>`;
      g = `<g ${ln}>${p}</g><path d="M${320 + 3 * 38} -10C${260 + 3 * 38} 110 ${390 + 3 * 38} 190 ${330 + 3 * 38} 340" stroke="${ac}" stroke-width="4" fill="none"/>`;
    }
  } else {
    let p = '', a = '';
    if (variant === 0) {
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
        const x = 290 + k * 76, y = 40 + r * 76, rot = ((r + k) % 4) * 90;
        const d = `<path d="M0 0H70A70 70 0 0 1 0 70Z" transform="translate(${x} ${y}) rotate(${rot} 35 35)"`;
        if (r === 1 && k === 2) a = d + ` fill="${ac}"/>`; else p += d + `/>`;
      }
    } else {
      for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) {
        const x = 290 + k * 78 + (r ? 39 : 0), y = 120 + r * 70;
        const d = `<path d="M${x} ${y}a35 35 0 0 1 70 0z"`;
        if (r === 1 && k === 1) a = d + ` fill="${ac}"/>`; else p += d + `/>`;
      }
    }
    g = `<g ${ln}>${p}</g>${a}`;
  }
  return `<svg viewBox="0 0 600 450" preserveAspectRatio="${align} slice" aria-hidden="true" focusable="false"><rect width="600" height="450" fill="${c.color}"/>${g}<text x="40" y="${ty}" font-family="'Newsreader',Georgia,serif" font-weight="400" font-size="170" letter-spacing="-6" fill="${c.ink}">${s.image ? '' : esc(initialsOf(s))}</text></svg>`;
}

/* Cover picture: the person's photo fills the banner. If the file is missing, a plain neutral block with their initials shows instead. */
const media = (s, align, ty) => art(s, align, ty) + (s.image ? `<img src="${esc(asset(s.image))}" alt="${esc(s.imageAlt || s.owner)}" style="object-position:${esc(s.imagePos || 'center 25%')}" loading="lazy" onerror="this.remove()">` : '');
const igHref = v => /^https?:/.test(v) ? v : 'https://instagram.com/' + String(v).replace(/[@\s]/g, '');

/* The founder's own website and Instagram, as [label, link, text shown, tracking name]. Only what the story actually has. */
const founderLinks = s => [
  s.website && ['Website', s.website, s.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, ''), 'founder_website_click'],
  s.instagram && ['Instagram', igHref(s.instagram), '@' + String(s.instagram).replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/^@/, '').replace(/[\/?].*$/, ''), 'instagram_click']
].filter(Boolean);

const linkIcon = name => ICONS[name].replace('<svg ', '<svg class="link-ico" aria-hidden="true" focusable="false" ');

/* ---------- Shared pieces ---------- */
const catVars = s => { const c = coverOf(s); return `--cat:${c.accent};--cat-ink:light-dark(${c.inkLight},${c.inkDark})`; };
const tagsOf = s => Array.isArray(s.tags) ? s.tags : [];
const isLatest = s => (s._orig || s) === STORIES[0];   // STORIES is sorted newest first
const latestHtml = s => isLatest(s) ? '<span class="latest">Latest</span>' : '';
/* Each story keeps its number for good: it is the id in data/stories.js. */
const storyNo = s => s.section === 'founders' ? 'Founders' : 'Story ' + (s._orig || s).id;
const labelHtml = s => `<p class="label">${latestHtml(s)}<span class="story-no">${storyNo(s)}</span>${s.section === 'founders' && fCatOf(s) ? `<span class="cat-name">${esc(fCatOf(s).name)}</span>` : catOf(s) ? `<span class="cat-name">${esc(catOf(s).name)}</span>` : tagsOf(s).length ? `<span class="cat-name">${esc(tagsOf(s).slice(0, 2).join(' \u00b7 '))}</span>` : ''}${s.sample ? '<span class="sample">Sample</span>' : ''}</p>`;
const tagsHtml = s => tagsOf(s).length ? `<ul class="tags" aria-label="Tags">${tagsOf(s).map(t => topicLinked().includes(t) ? `<li><a href="${tagPath(t)}">${esc(t)}</a></li>` : `<li>${esc(t)}</li>`).join('')}</ul>` : '';

function cardHtml(s) {
  return `<article class="card" style="${catVars(s)}">
<div class="cover" style="background:${coverOf(s).color}">${media(s)}</div>
<div class="card-body">
  ${labelHtml(s)}
  <h3><a href="${storyPath(s)}">${esc(s.headline)}</a></h3>
  <p class="summary">${esc(s.summary)}</p>
  <p class="biz mono">${esc(s.business)}</p>
</div>
  </article>`;
}

/* ---------- Home: search, lead, grid ---------- */
let query = '', fTag = '', fCountry = '', fCat = null, pageNo = 1;
const PER_PAGE = 9;   // three rows of three
function initSearch() {
  ($('#q') || N()).addEventListener('input', e => { query = e.target.value; pageNo = 1; renderStories(true); });
}
document.addEventListener('click', e => {
  const a = e.target.closest('#seeAll a[data-page]'); if (!a) return;
  e.preventDefault(); pageNo = +a.dataset.page;
  try { history.pushState(null, '', a.getAttribute('href')); } catch (_) { }
  renderStories(true);
  const top = $('#stories'); if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
window.addEventListener('popstate', () => { pageNo = parseInt(new URLSearchParams(location.search).get('page'), 10) || 1; renderStories(); });
function renderStories(announce) {
  const q = query.trim().toLowerCase();
  const list = STORIES.filter(s =>
    (!fTag || tagsOf(s).includes(fTag)) && (!fCountry || countryOf(s) === fCountry) && (!fCat || s.category === fCat.name) &&
    (!q || [s.headline, s.summary, s.business, s.owner, s.location, s.offers, tagsOf(s).join(' ')].join(' ').toLowerCase().includes(q)));
  const home = curPage === 'home';
  let lead = null, rest, pages = 1;
  if (home) { const shown = list.slice(0, 4); lead = shown[0]; rest = shown.slice(1); }   // the home page shows only the latest few
  else { pages = Math.max(1, Math.ceil(list.length / PER_PAGE)); pageNo = Math.min(Math.max(pageNo, 1), pages); rest = list.slice((pageNo - 1) * PER_PAGE, pageNo * PER_PAGE); }
  ($('#lead') || N()).innerHTML = lead ? `<article class="lead" style="${catVars(lead)}">
  <div class="cover">${media(lead, 'xMinYMid')}</div>
  <div class="lead-body">
    <span class="mono feat-label">${q ? 'Best match' : 'Featured story'}</span>
    ${labelHtml(lead)}
    <h2>${esc(lead.headline)}</h2>
    <p class="summary">${esc(lead.summary)}</p>
    <p class="byline mono"><span>${esc(lead.owner)}</span><span>${esc(lead.location)}</span><span>${esc(lead.readTime)}</span></p>
    <a class="svc-link" href="${storyPath(lead)}">Read the story</a>
  </div>
</article>` : (list.length ? '' : (fCat && !q && !fTag && !fCountry) ? `<p class="empty">${esc(fCat.empty)} <a href="/get-featured/">Get featured</a> or <a href="/stories/">read all stories</a>.</p>` : `<p class="empty">No stories match${query ? ' &ldquo;' + esc(query) + '&rdquo;' : ' those filters'}. Try another word, or choose &ldquo;All&rdquo;.</p>`);
  ($('#grid') || N()).innerHTML = rest.map(cardHtml).join('');
  const url = n => (location.pathname + (n > 1 ? '?page=' + n : ''));
  ($('#sponsorHome') || N()).innerHTML = home ? sponsorHtml('storySidebar', 'wide') : '';
  ($('#seeAll') || N()).innerHTML = home ? (list.length > 4 ? `<a class="svc-link" href="/stories/">See all ${list.length} stories</a>` : '')
    : pages > 1 ? `<nav class="pager" aria-label="Pages of stories">${pageNo > 1 ? `<a class="pg-prev" href="${url(pageNo - 1)}" data-page="${pageNo - 1}" rel="prev">&larr; Previous</a>` : ''}${Array.from({ length: pages }, (_, i) => i + 1).map(n => n === pageNo ? `<span class="pg-cur" aria-current="page">${n}</span>` : `<a href="${url(n)}" data-page="${n}" aria-label="Page ${n}">${n}</a>`).join('')}${pageNo < pages ? `<a class="pg-next" href="${url(pageNo + 1)}" data-page="${pageNo + 1}" rel="next">Next &rarr;</a>` : ''}</nav><p class="pager-note mono">Showing ${(pageNo - 1) * PER_PAGE + 1}–${Math.min(pageNo * PER_PAGE, list.length)} of ${list.length} stories</p>` : '';
  if (announce) ($('#live') || N()).textContent = `Showing ${list.length} ${list.length === 1 ? 'story' : 'stories'}.`;
}

/* ---------- Story page ---------- */
function showStory(s, opts = {}) {
  const orig = s._orig || s;
  const others = (orig.section === 'founders' ? FLIST : STORIES).filter(x => x !== orig);   // related stories come from the same section
  const shared = x => (x.category && x.category === orig.category ? 3 : 0) + tagsOf(x).filter(t => tagsOf(orig).includes(t)).length * 2 + (countryOf(x) && countryOf(x) === countryOf(orig) ? 1 : 0);
  const more = others.map(x => [x, shared(x)]).sort((a, b) => b[1] - a[1]).map(p => p[0]).slice(0, 3);
  const paras = s.body.map(p => typeof p === 'string' ? `<p>${esc(p)}</p>`
    : p.q ? `<div class="qa"><h2>${esc(p.q)}</h2><p>${esc(p.a)}</p></div>`
    : `<figure><img src="${esc(asset(p.img))}" alt="${esc(p.alt || '')}" loading="lazy" onerror="this.closest('figure').hidden=true">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`);
  const pq = `<blockquote class="pull"><p>${esc('\u201C' + s.pullQuote + '\u201D')}</p><cite class="mono">${esc(s.owner)}, ${esc(s.business)}</cite></blockquote>`;
  const at = Math.min(Math.max(s.pullAfter || 2, 1), paras.length);
  paras.splice(at, 0, pq);
  const NA_VALUE = /^\s*(|n\/?a|nil+|null|none|-|\u2014)\s*$/i;   // blank or "not applicable": hide the row instead of showing an empty or wrong value
  const fact = (k, v) => (v == null || NA_VALUE.test(String(v))) ? '' : `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`;
  ($('#storyView') || N()).innerHTML = `
  <div class="wrap story" style="${catVars(s)}">
<nav class="crumbs mono" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>${s.section === 'founders' ? `<a href="/founders/">Founders</a><span aria-hidden="true">/</span>${fCatOf(s) ? `<a href="${fCatPath(fCatOf(s))}">${esc(fCatOf(s).name)}</a><span aria-hidden="true">/</span>` : ''}` : `<a href="/stories/">Stories</a><span aria-hidden="true">/</span>`}${s.section !== 'founders' && catOf(s) ? `<a href="${categoryPath(catOf(s))}">${esc(catOf(s).name)}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${esc(s.owner)}</span></nav>
<header class="story-head">
  <p class="label">${latestHtml(s)}<span class="story-no">${storyNo(s)}</span>${s.section === 'founders' ? (fCatOf(s) ? `<a class="cat-name" href="${fCatPath(fCatOf(s))}">${esc(fCatOf(s).name)}</a>` : '') : catOf(s) ? `<a class="cat-name" href="${categoryPath(catOf(s))}">${esc(catOf(s).name)}</a>` : ''}${s.series ? `<span class="cat-name">${esc(s.series)}</span>` : ''}${s.sample ? '<span class="sample">Sample</span>' : ''}</p>
  <h1 tabindex="-1" id="storyTitle">${esc(s.headline)}</h1>
  <p class="dek">${esc(s.summary)}</p>
  <p class="story-meta"><span>By ${(s.author || CONFIG.owner) === CONFIG.owner ? `<a href="/about/" rel="author">${esc(CONFIG.owner)}</a>` : esc(s.author)}</span>${s.readTime ? `<span>${esc(s.readTime)}</span>` : ''}${s.published ? `<time datetime="${esc(s.published)}">${esc(new Date(s.published + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))}</time>` : ''}</p>
  ${tagsHtml(s)}
</header>
<div class="story-grid">
  <div>
    <div class="cover">${media(s)}</div>
    <div class="article">
      ${paras.join('')}
      ${s.sample ? '<p class="end-note">This is a sample story with an invented person, business and place, shown to demonstrate the format.</p>' : ''}
      <p class="end-note correction">Something not right, or want to change a detail? <a href="${esc(mailto('Correction request: ' + s.business) + '&body=' + encodeURIComponent('Hello,\n\nI would like to request a change to the story about ' + s.business + ' (' + storyUrl(s) + ').\n\nWhat should change:\n\n'))}">Request a correction</a>. Founders can ask for changes or removal at any time.</p>
    </div>
  </div>
  <aside class="side" aria-label="Story sidebar">
    <div class="box">
      <h2>Business facts</h2>
      <dl class="facts">
        ${fact('Business', s.business)}${fact('Owner', s.owner)}${fact('Location', s.location)}${fact('Founded', /\b(1[89]|20)\d{2}\b/.test(String(s.founded || '')) ? s.founded : '')}${fact('Offers', s.offers)}${founderLinks(s).map(([k, url, text, ev]) => `<div><dt>${k}</dt><dd><a class="fact-link" data-track="${ev}" data-loc="story_facts" href="${esc(url)}" target="_blank" rel="noopener">${k === 'Instagram' ? linkIcon('insta') : ''}<span>${esc(text)}</span></a></dd></div>`).join('')}
      </dl>
    </div>
    ${sponsorHtml('storySidebar')}
  </aside>
</div>
<aside class="story-cta" aria-labelledby="storyCtaTitle">
  <div><h2 id="storyCtaTitle">Run an independent business?</h2><p>Features are free, and nothing is published until you have approved it in writing.</p></div>
  <a class="btn btn-cta" href="/get-featured/" data-loc="story_end">Get featured</a>
</aside>
<section class="more" aria-labelledby="moreTitle">
  <h2 id="moreTitle">Related stories</h2>
  <div class="grid">${more.map(cardHtml).join('')}</div>
</section>
  </div>`;
  $('#homeView').hidden = true;
  $('#storyView').hidden = false;
  document.body.dataset.page = 'story';
  if (!opts.initial) { window.scrollTo(0, 0); $('#storyTitle').focus({ preventScroll: true }); }
  enhanceStory(s);
}

/* ---------- Static sections ---------- */
function renderHero() {
  if (!$('#heroVisual')) return;
  const picks = STORIES.slice(0, 3);
  ($('#heroVisual') || N()).innerHTML = picks.map((s, i) =>
    `<a class="hv" href="${storyPath(s)}" style="background:${coverOf(s).color}">${media(s, 'xMinYMid', i === 0 ? 375 : 282)}${isLatest(s) ? '<span class="hv-latest mono">Latest</span>' : ''}<span class="hv-cap"><span class="mono">${storyNo(s)} &middot; ${esc((catOf(s) || {}).name || tagsOf(s)[0] || 'Story')}${s.sample ? ' &middot; Sample' : ''}</span><strong>${esc(s.business)}</strong></span></a>`
  ).join('');
}
const ICONS = {
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.9A8 8 0 1 1 21 12z"/></svg>',
  insta: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'
};
function renderContact() {
  const rows = [['mail', CONFIG.email, mailto('Hello from the website')]];
  const sc = $('#svcCall'); if (sc) { sc.href = calUrl(); if (external(sc.href)) { sc.target = '_blank'; sc.rel = 'noopener'; } }
  const cl = $('#callLink'); if (cl) { cl.href = calUrl(); if (external(cl.href)) { cl.target = '_blank'; cl.rel = 'noopener'; } }
  ($('#chatList') || N()).innerHTML = rows.map(([ic, name, url]) =>
    `<li><a class="crow" href="${esc(url)}"${external(url) ? ' target="_blank" rel="noopener"' : ''}><span class="ci" aria-hidden="true">${ICONS[ic]}</span><span class="ct"><strong>${esc(name)}</strong></span><span class="go" aria-hidden="true">&rarr;</span></a></li>`
  ).join('');
  ($('#footCats') || N()).innerHTML = shownCats().map(c => `<li><a href="${categoryPath(c)}">${esc(c.name)}</a></li>`).join('');
}
const header = $('#siteHeader'), menuBtn = $('#menuBtn');
function setMenu(open) {
  header.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
$('#navLinks').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
/* ---------- Send a message: posts to a form service and emails you; every failure still ends with a working way to email ---------- */
const msgForm = $('#msgForm') || document.createElement('form'), msgNote = $('#msgNote') || N(), msgBtn = $('button[type="submit"]', msgForm) || document.createElement('button');
const msgUrl = () => (CONFIG.formEndpoint && CONFIG.formEndpoint.trim()) || (isSet(CONFIG.formAccessKey) ? 'https://api.web3forms.com/submit' : 'https://formsubmit.co/ajax/' + CONFIG.email);
/* Extra fields when a Web3Forms access key is set (see data/config.js). Empty otherwise. */
const formExtras = (subject, replyTo) => isSet(CONFIG.formAccessKey) ? { access_key: CONFIG.formAccessKey.trim(), subject, from_name: CONFIG.brand + ' website', replyto: replyTo } : {};
/* Conversion events for Google Tag Manager. They are only queued in the page's dataLayer; nothing leaves the browser
   unless the visitor accepted cookies (js/consent.js). Never put names, emails or message text in an event. */
function track(name, params) { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); } catch (_) { } }
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a'); if (!a) return;
  const h = a.getAttribute('href') || '';
  if (a.hasAttribute('data-prefill')) { const box = a.closest('.pack, .audit'), h3 = box && box.querySelector('h3'); track('enquiry_click', { label: h3 ? h3.textContent : 'contact' }); }
  else if (/calendly\.com/i.test(h)) track('book_call_click');
  else if (/wa\.me|whatsapp/i.test(h)) track('whatsapp_click');
  else if (/^mailto:/i.test(h)) track('email_click');
  else if (/\/submit-story\/?$/.test(h)) track('apply_click');
});
/* Publication events (see docs/ANALYTICS.md). Parameters are page positions and story addresses only: never names, emails or message text. */
const placeOf = a => a.dataset.loc || (a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('.story') ? 'story' : (a.closest('section[id]') || {}).id || 'page');
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a, button'); if (!a) return;
  const h = a.getAttribute('href') || '';
  if (/^\/(get-featured|submit-story)\/?(#.*)?$/.test(h)) track('get_featured_click', { placement: placeOf(a), destination: h.replace(/#.*/, '') });
  if (a.dataset.track) { const p = { placement: placeOf(a) }; ['story', 'method'].forEach(k => { if (a.dataset[k]) p[k] = a.dataset[k]; }); track(a.dataset.track, p); }
});

/* ---------- "I'm not a robot" check: hCaptcha, free through Web3Forms (see CONFIG.captcha). Loads only when someone starts using a form. ---------- */
const CAPTCHA_ON = CONFIG.captcha !== false && !/jsdom/i.test(navigator.userAgent);
const captcha = (() => {
  const KEY = (CONFIG.captchaSiteKey || '').trim() || '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
  let state = 'idle';
  const boxes = () => $$('[data-fn-captcha]');
  const draw = box => {
    if (state !== 'ready' || box._wid !== undefined || !window.hcaptcha) return;
    box.textContent = '';
    box._wid = window.hcaptcha.render(box, { sitekey: KEY, theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light' });
  };
  const load = () => {
    if (!CAPTCHA_ON || state !== 'idle' || location.protocol === 'file:') return;
    state = 'loading';
    window.fnCaptchaReady = () => { state = 'ready'; boxes().forEach(draw); };
    const s = document.createElement('script'); s.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=fnCaptchaReady'; s.async = true; s.defer = true;
    s.onerror = () => { state = 'idle'; };
    document.head.appendChild(s);
  };
  if (CONFIG.captcha === false && !/jsdom/i.test(navigator.userAgent)) boxes().forEach(b => { b.hidden = true; });   // never during the build, or it would be baked into the pages
  ['focusin', 'pointerdown', 'touchstart'].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest && e.target.closest('form') && e.target.closest('form').querySelector('[data-fn-captcha]')) load(); }, { passive: true }));
  return {
    on: CAPTCHA_ON,
    /* Returns the visitor's token, or '' (and says why) if they have not ticked the box yet. */
    require(form, say) {
      if (!CAPTCHA_ON || location.protocol === 'file:') return 'off';
      const box = form.querySelector('[data-fn-captcha]'); if (!box) return 'off';
      load();
      const tok = box._wid !== undefined && window.hcaptcha ? window.hcaptcha.getResponse(box._wid) : '';
      if (!tok) { say('err', 'Please tick \u201cI\u2019m not a robot\u201d before sending.'); box.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      return tok;
    },
    reset(form) { const box = form.querySelector('[data-fn-captcha]'); if (box && box._wid !== undefined && window.hcaptcha) { try { window.hcaptcha.reset(box._wid); } catch (_) { } } }
  };
})();

/* Delivers one submission to every inbox. Web3Forms ties each free key to one email, so a second key (CONFIG.formAccessKeyExtra) reaches the second inbox.
   Succeeds if at least one copy arrives. Returns { photoSent }. */
async function postForm(fields, subject, replyTo, opts) {
  opts = opts || {}; const files = (opts.files || (opts.file ? [opts.file] : [])), file = files.length ? files[0] : null, base = Object.assign({}, fields, { _replyto: replyTo, _subject: subject, _template: 'table', _captcha: 'false' });
  const checked = opts.captcha && opts.captcha !== 'off'; if (checked) base['h-captcha-response'] = opts.captcha;
  if (files.length > 4) throw new Error('A maximum of 4 photographs can be sent.');
  if (files.some(f => f.size > 5 * 1024 * 1024 || (f.type && !/^image\/(jpeg|png|webp)$/.test(f.type)))) throw new Error('Each photograph must be a JPG, PNG or WebP image under 5 MB.');
  const custom = (opts.endpoint || CONFIG.formEndpoint || '').trim();
  const targets = custom ? [{ url: custom, extra: {} }]
    : [CONFIG.formAccessKey, CONFIG.formAccessKeyExtra].filter(isSet).map(k => ({ url: 'https://api.web3forms.com/submit', extra: { access_key: k.trim(), subject, from_name: CONFIG.brand + ' website', replyto: replyTo } }));
  if (checked && targets.length > 1) targets.length = 1;   // a robot-check token works once, so the second inbox gets its copy by email forwarding instead
  if (!targets.length) targets.push({ url: 'https://formsubmit.co/ajax/' + CONFIG.email, extra: {} });
  const one = async (t, withFile) => {
    const data = Object.assign({}, base, t.extra); let res;
    if (withFile) { const fd = new FormData(); Object.entries(data).forEach(([k, v]) => fd.append(k, v)); files.forEach((f, i) => fd.append(i ? 'attachment' + (i + 1) : 'attachment', f, f.name)); res = await fetch(t.url, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd }); }
    else res = await fetch(t.url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(Object.assign({ _honey: '' }, data)) });
    let out = {}; try { out = await res.json(); } catch (_) { }
    if (!res.ok || out.success === false || out.success === 'false') throw new Error(out.message || 'Request failed (' + res.status + ')');
  };
  const results = await Promise.allSettled(targets.map(async t => {
    if (file) { try { await one(t, true); return true; } catch (_) { await one(t, false); return false; } }
    await one(t, false); return true;
  }));
  const ok = results.filter(r => r.status === 'fulfilled');
  if (!ok.length) throw results[0].reason;
  return { photoSent: !file || ok.some(r => r.value), copies: ok.length, of: targets.length };
}
const reasonNote = err => err && err.message ? '<br><small>Reason: ' + esc(String(err.message).slice(0, 160)) + '</small>' : '';
const setNote = (kind, html) => { msgNote.className = 'note' + (kind ? ' ' + kind : ''); msgNote.innerHTML = html; };
const gmailUrl = (subject, body) => 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(CONFIG.email) + (isSet(CONFIG.emailCopy) ? '&cc=' + encodeURIComponent(CONFIG.emailCopy) : '') + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body || '');
const fallbackLinks = (subject, body) => '<a href="' + esc(gmailUrl(subject, body)) + '" target="_blank" rel="noopener">Open in Gmail</a>, <a href="' + esc(mailto(subject) + '&body=' + encodeURIComponent(body)) + '">open your email app</a>, or write to <strong>' + esc(CONFIG.email) + '</strong>.';
const openMail = (subject, body) => { const a = document.createElement('a'); a.href = mailto(subject) + (isSet(CONFIG.emailCopy) ? '&cc=' + encodeURIComponent(CONFIG.emailCopy) : '') + '&body=' + encodeURIComponent(body); a.className = 'sr-only'; document.body.appendChild(a); a.click(); a.remove(); };
// clear the red outline as soon as a field is corrected
['#mName', '#mEmail', '#mMsg'].forEach(sel => { const f = $(sel); if (f) f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true' && f.value.trim() && f.checkValidity()) f.removeAttribute('aria-invalid'); }); });
msgForm.addEventListener('submit', async e => {
  e.preventDefault();
  const checks = [['#mName', 'Please add your name.'], ['#mEmail', 'Please enter a valid email address so I can reply.'], ['#mMsg', 'Please write a short message.']];
  let bad = null;
  checks.forEach(([sel, text]) => { const f = $(sel), v = !f.value.trim() || !f.checkValidity(); f.setAttribute('aria-invalid', String(v)); if (v && !bad) bad = [f, text]; });
  if (bad) { setNote('err', esc(bad[1])); bad[0].focus(); return; }
  const n = $('#mName').value.trim(), em = $('#mEmail').value.trim(), biz = $('#mBiz').value.trim(), link = $('#mLink').value.trim(), type = $('#mType').value, msg = $('#mMsg').value.trim();
  if ($('#mHoney').value) { msgForm.reset(); return; }   // spam trap: real people leave this empty
  const subject = type + ' enquiry from ' + n + ' via ' + CONFIG.brand;
  const body = 'Name: ' + n + '\nEmail: ' + em + (biz ? '\nBusiness: ' + biz : '') + (link ? '\nWebsite or Instagram: ' + link : '') + '\nEnquiry type: ' + type + '\n\n' + msg;
  if (location.protocol === 'file:') {   // opened straight from a file: browsers block the form service, so open email directly
    openMail(subject, body);
    setNote('', 'Your email app should open with the message ready. If it did not: ' + fallbackLinks(subject, body));
    return;
  }
  const human = captcha.require(msgForm, setNote); if (!human) return;
  const lab = $('.cb-label', msgBtn) || msgBtn, label = lab.textContent;
  msgBtn.disabled = true; lab.textContent = 'Sending\u2026'; setNote('', 'Sending your message\u2026');
  try {
    await postForm({ name: n, email: em, business: biz, website_or_instagram: link, enquiry_type: type, message: msg }, subject, em, { captcha: human });
    track('contact_submit', { enquiry_type: type });
    setNote('ok', 'Thank you. Your message has been sent, and I will reply to ' + esc(em) + '.');
    msgForm.reset(); captcha.reset(msgForm); $$('#msgForm [aria-invalid]').forEach(f => f.removeAttribute('aria-invalid'));
  } catch (err) {
    console.warn('Contact form was not delivered:', err && err.message);
    openMail(subject, body);
    setNote('err', 'That did not send directly, so your email app should open with the message ready. If it did not: ' + fallbackLinks(subject, body) + reasonNote(err));
  } finally {
    captcha.reset(msgForm);
    msgBtn.disabled = false; lab.textContent = label;
  }
});

/* ---------- Email links: if no email app opens, offer Gmail and a copy button ---------- */
const copyText = async t => {
  try { await navigator.clipboard.writeText(t); }
  catch (_) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (__) { } a.remove(); }
};
const toast = document.createElement('div');
toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.hidden = true;
document.body.appendChild(toast);
let toastTimer, windowBlurred = false;
window.addEventListener('blur', () => { windowBlurred = true; });
function showMailToast(href) {
  let subject = '', body = '';
  try { const u = new URL(href); subject = u.searchParams.get('subject') || ''; body = u.searchParams.get('body') || ''; } catch (_) { }
  toast.innerHTML = '<p>No email app opened? Write to <strong>' + esc(CONFIG.email) + '</strong></p><div class="toast-actions"><a class="mono" href="' + esc(gmailUrl(subject, body)) + '" target="_blank" rel="noopener">Open Gmail</a><button class="mono" type="button" id="toastCopy">Copy address</button><button class="mono" type="button" id="toastClose" aria-label="Close">Close</button></div>';
  toast.hidden = false;
  $('#toastCopy').addEventListener('click', async () => { await copyText(CONFIG.email); ($('#toastCopy') || N()).textContent = 'Copied'; });
  $('#toastClose').addEventListener('click', () => { toast.hidden = true; });
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 12000);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="mailto:"]');
  if (!a || a.closest('#msgNote') || a.closest('.toast')) return;
  windowBlurred = false;
  setTimeout(() => { if (!windowBlurred && document.visibilityState === 'visible') showMailToast(a.href); }, 1400);
});
/* ---------- Home: category navigation; policy pages; Get featured sections ---------- */
const fill = t => esc(String(t)).replace(/\{owner\}/g, esc(CONFIG.owner)).replace(/\{brand\}/g, esc(CONFIG.brand)).replace(/\{email\}/g, `<a href="${esc(mailto(''))}">${esc(CONFIG.email)}</a>`).replace(/\{reply\}/g, esc(CONFIG.replyTime || 'within a few days')).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
function renderCategoryTiles() {
  const el = $('#catTiles'); if (!el) return;
  el.innerHTML = shownCats().map(c => { const n = catCount(c); return `<li><a class="cat-tile" href="${categoryPath(c)}"><strong>${esc(c.name)}</strong><span>${esc(c.blurb)}</span><small>${n} stories</small></a></li>`; }).join('');
}
function renderPolicy() {
  const el = $('#policyBody'), P = typeof POLICIES !== 'undefined' && POLICIES[curPage]; if (!el || !P) return;
  const list = (tag, a) => a ? `<${tag}>${a.map(t => `<li>${fill(t)}</li>`).join('')}</${tag}>` : '';
  const sec = x => `<section class="policy-sec"><h2>${esc(x.h)}</h2>${(x.p || []).map(t => `<p>${fill(t)}</p>`).join('')}${list('ul', x.ul)}${list('ol', x.ol)}</section>`;
  const date = new Date(P.updated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  el.dataset.lastmod = P.updated;
  el.innerHTML = `<header class="policy-head"><h1>${esc(P.title)}</h1><p class="policy-dek">${fill(P.intro)}</p><p class="policy-updated">Last updated <time datetime="${esc(P.updated)}">${esc(date)}</time></p></header>${P.sections.map(sec).join('')}${P.cta ? `<div class="policy-cta"><p>${esc(P.cta.text)}</p><a class="btn btn-cta" href="${esc(P.cta.href)}">${esc(P.cta.label)}</a></div>` : ''}<nav class="policy-related" aria-label="Related pages"><h2>Related pages</h2><ul>${P.related.map(k => `<li><a href="${PAGES[k]}">${esc(PAGE_H1[k])}</a></li>`).join('')}<li><a href="/privacy.html">Privacy policy</a></li></ul></nav>`;
}
function renderGetFeatured() {
  if (typeof GF === 'undefined') return;
  const ul = a => a.map(t => `<li>${fill(t)}</li>`).join(''), cards = a => a.map(k => `<li><h3>${esc(k.title)}</h3><p>${esc(k.text)}</p></li>`).join('');
  const set = (id, html) => { const e = $(id); if (e) e.innerHTML = html; };
  set('#gfWho', ul(GF.who)); set('#gfNotFit', esc(GF.notFit)); set('#gfWhy', cards(GF.why));
  set('#gfReceive', ul(GF.receive)); set('#gfApplyTitle', esc(GF.apply.title));
  set('#gfApplyText', fill(GF.apply.text)); set('#gfReady', ul(GF.apply.ready));
}
function renderStatic() {
  renderCategoryTiles(); renderPolicy(); renderGetFeatured();
  renderContact();
  renderHero();
  ($('#heroEyebrow') || N()).textContent = HERO.eyebrow;
  ($('#heroTitle') || N()).textContent = HERO.title;
  ($('#heroTitleEm') || N()).textContent = HERO.titleEm;
  ($('#heroChecks') || N()).innerHTML = HERO.checks.map(c => `<li>${esc(c)}</li>`).join('');
  ($('#heroIntro') || N()).textContent = HERO.intro;
  renderProof();
  ($('#keyfacts') || N()).innerHTML = HERO.facts.map(f => `<div><strong>${esc(f.big.replace('{count}', STORIES.length).replace('{countries}', siteStats().countries).replace('{disciplines}', siteStats().disciplines).replace('{categories}', CATS.filter(c => catCount(c)).length))}</strong><span class="mono">${esc(f.label)}</span></div>`).join('');
  ($('#trust') || N()).innerHTML = TRUST.map((t, i) => `<div><span class="mono">0${i + 1}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('');
  ($('#steps') || N()).innerHTML = STEPS.map(t => `<li><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></li>`).join('');
  ($('#aboutStories') || N()).innerHTML = STORIES.slice(0, 3).map(cardHtml).join('');
  ($('#serviceGrid') || N()).innerHTML = SERVICES.map((t, i) => `<article class="sv-card${t.main ? ' main' : ''}"><div class="sv-art"><img src="/images/svc-${esc(t.art === 'site' ? 'site' : t.art)}.webp" alt="${esc(t.title)}: illustrative website mockup" width="1200" height="675" loading="lazy"></div><div class="sv-card-body"><div class="sv-meta"><span class="sv-num" aria-hidden="true">0${i + 1}</span>${t.main ? '<span class="sv-tag-main">Core service</span>' : ''}</div><h3>${esc(t.title)}</h3><p class="sv-text">${esc(t.text)}</p><p class="sv-for"><span class="mono">Best for</span>${esc(t.who)}</p><div class="sv-foot"><a class="sv-cta" href="/contact/" data-type="${esc(t.type)}" data-prefill="${esc("Hi, I'd like to talk about: " + t.title + ". My business and what I need: ")}"><span>${esc(t.cta)}</span><span class="sv-arrow" aria-hidden="true">&rarr;</span></a></div></div></article>`).join('');
}
function renderProof() {
  const el = $('#proof'); if (!el) return;
  if (typeof FOUNDER_VOICES !== 'undefined' && FOUNDER_VOICES.length) {
    el.classList.add('proof--fv');
    const n = FOUNDER_VOICES.length;
    el.innerHTML = `<p class="fv-label"><span>From our featured founders</span></p>
      <div class="fv-track" tabindex="0" role="region" aria-label="Feedback from featured founders">${FOUNDER_VOICES.map((t, i) => `<article class="fv-card"${n > 1 ? ` aria-label="${i + 1} of ${n}"` : ''}>
        <figure class="fv-portrait">${t.image ? `<img src="${esc(t.image)}" alt="${esc(t.name)}, founder of ${esc(t.business)}" width="${t.imageWidth || 400}" height="${t.imageHeight || 400}" loading="lazy" decoding="async">` : ''}</figure>
        <div class="fv-content">
          <span class="fv-mark" aria-hidden="true">\u201C</span>
          <blockquote><p>${esc(t.quote)}</p></blockquote>
          <div class="fv-by">
            <p><strong>${esc(t.name)}</strong><span>${esc(t.business)}</span><em>${esc(t.role)}</em></p>
            ${t.story ? `<a class="fv-link" href="${esc(t.story)}">Read the story <span aria-hidden="true">\u2192</span></a>` : ''}
          </div>
        </div></article>`).join('')}</div>
      ${n > 1 ? `<div class="fv-dots" role="group" aria-label="Choose a testimonial">${FOUNDER_VOICES.map((t, i) => `<button type="button" class="fv-dot" aria-label="Show testimonial ${i + 1} of ${n}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>` : ''}`;
    const track = $('.fv-track', el), dots = $$('.fv-dot', el);
    if (dots.length) {
      const go = i => track.scrollTo({ left: track.children[i].offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
      track.addEventListener('scroll', () => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((d, k) => k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
      }, { passive: true });
    }
    return;
  }
  const pick = STORIES.find(s => !s.sample && s.pullQuote);   // STORIES is already sorted newest first
  if (!pick) { el.hidden = true; return; }
  el.innerHTML = `<figure style="margin:0"><blockquote><p>${esc('\u201C' + pick.pullQuote + '\u201D')}</p><cite>${esc(pick.owner)}, ${esc(pick.business)} &middot; <a href="${esc(storyUrl(pick))}">Read the story</a></cite></blockquote></figure>`;
}
function applyConfig() {
  $$('[data-reply-time]').forEach(e => { e.textContent = CONFIG.replyTime || 'within a few days'; });
  const pf = $('#aboutPortrait');
  if (pf && isSet(CONFIG.ownerPhoto) && !$('img', pf)) { const im = new Image(); im.src = /^(https?:)?\/\/|^\//.test(CONFIG.ownerPhoto) ? CONFIG.ownerPhoto : '/' + CONFIG.ownerPhoto.replace(/^\.?\//, ''); im.alt = 'Photo of ' + CONFIG.owner; im.loading = 'lazy'; im.decoding = 'async'; pf.prepend(im); pf.classList.add('has-photo'); const lg = $('.about-logo', pf); if (lg) lg.remove(); }
  $$('[data-brand]').forEach(e => e.textContent = CONFIG.brand);
  $$('[data-owner]').forEach(e => e.textContent = CONFIG.owner);
  $$('[data-email]').forEach(e => e.textContent = CONFIG.email);
  $$('[data-wa-text]').forEach(e => e.textContent = 'WhatsApp ' + CONFIG.whatsapp);
  $$('[data-ig-text]').forEach(e => e.textContent = 'Instagram ' + CONFIG.instagram);
  $$('[data-mail-link]').forEach(e => e.href = mailto(e.dataset.subject || ''));
  const setLink = (sel, url) => $$(sel).forEach(e => { e.href = url; if (external(url)) { e.target = '_blank'; e.rel = 'noopener'; } });
  setLink('[data-wa-link]', waUrl());
  setLink('[data-insta-link]', igUrl());
  $$('[data-x-link]').forEach(e => { if (isSet(CONFIG.x)) { e.href = CONFIG.x; e.target = '_blank'; e.rel = 'noopener'; } else e.hidden = true; });
  $$('[data-fb-link]').forEach(e => { if (isSet(CONFIG.facebook)) { e.href = CONFIG.facebook; e.target = '_blank'; e.rel = 'noopener'; } else e.hidden = true; });
  setLink('[data-cal-link]', calUrl());
  $$('[data-linkedin-link]').forEach(e => { if (isSet(CONFIG.linkedin)) { e.href = CONFIG.linkedin; e.target = '_blank'; e.rel = 'me noopener'; } else e.hidden = true; });
  ($('#footTag') || N()).textContent = CONFIG.tagline;
  ($('#year') || N()).textContent = new Date().getFullYear();
}

/* ---------- Theme toggle (light / dark, remembers your choice) ---------- */
const ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const currentTheme = () => document.documentElement.getAttribute('data-theme') || 'light';
function paintToggle() {
  const t = currentTheme(), next = t === 'dark' ? 'light' : 'dark', b = $('#themeToggle');
  b.innerHTML = t === 'dark' ? ICON_SUN : ICON_MOON;
  b.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  b.title = 'Switch to ' + next + ' mode';
}
$('#themeToggle').addEventListener('click', e => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  const apply = () => {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (err) { }
    paintToggle();
  };
  window.fnThemeSwitch ? window.fnThemeSwitch(e.currentTarget, apply) : apply();
});
paintToggle();

/* ---------- Whole story cards are clickable, on the home page and the reading page ---------- */
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (e.target.closest('a, button, input, textarea')) return;
  const box = e.target.closest('.card, .lead');
  const link = box && $('a[href^="/stories/"]', box);
  if (link) { e.preventDefault(); location.href = link.getAttribute('href'); }
});

/* ---------- Pages: every page is a real address (/about/, /stories/name/ ...) ---------- */
let curPage = 'home';
const PAGE_H1 = { stories: 'Wellness stories', about: 'About The Founders Notes', 'get-featured': 'Get featured on The Founders Notes', 'submit-story': 'Apply to be featured on The Founders Notes', services: 'Website design and booking systems for independent businesses', contact: 'Contact The Founders Notes', 'editorial-policy': 'Editorial policy', 'submission-guidelines': 'Submission guidelines', terms: 'Terms and conditions', 'sponsored-content': 'Sponsored content and commercial relationships', 'website-terms': 'Website Design & Development Terms', 'refund-policy': 'Refund & Cancellation Policy' };
const POLICY_PAGES = ['editorial-policy', 'submission-guidelines', 'terms', 'sponsored-content', 'website-terms', 'refund-policy'];
function showPage(r) {
  const p = r.page; curPage = p; document.body.dataset.page = p;
  $$('[data-pages]').forEach(el => el.classList.toggle('pg-off', !el.dataset.pages.split(' ').includes(p)));
  $$('.first-vis').forEach(el => el.classList.remove('first-vis'));
  const fv = $$('#homeView > section[data-pages]').find(el => !el.classList.contains('pg-off')); if (fv) fv.classList.add('first-vis');   // first visible section: trimmed top spacing (works when hidden sections stay in the page)
  document.body.dataset.page = p;
  $$('.nav-links a:not(.btn)').forEach(l => {
    let on = false;
    try { on = p !== 'home' && new URL(l.getAttribute('href'), location.href).pathname === PAGES[p]; } catch (_) { }
    if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
  });
  const title = r.category ? r.category.name : r.tag ? r.tag + ' founders' : r.country ? 'Founders in ' + r.country : p === 'stories' ? 'Wellness stories' : 'Latest stories';
  ($('#storiesTitle') || N()).textContent = title;
  const n = STORIES.filter(s => (!r.tag || tagsOf(s).includes(r.tag)) && (!r.country || countryOf(s) === r.country) && (!r.category || s.category === r.category.name)).length;
  ($('#storiesIntro') || N()).textContent = r.category ? r.category.intro : r.tag ? `${n} ${n === 1 ? 'story' : 'stories'} about ${r.tag.toLowerCase()} founders and teachers.` : r.country ? `${n} ${n === 1 ? 'story' : 'stories'} from independent founders in ${r.country}.` : '';
  let h1 = $('#pageH1');
  if (p === 'home' || POLICY_PAGES.includes(p) || p === 'founders') { if (h1) h1.remove(); }   // home and policy pages show their own visible h1
  else {
    if (!h1) { h1 = document.createElement('h1'); h1.id = 'pageH1'; h1.className = 'sr-only'; const hv = $('#homeView'); hv.insertBefore(h1, hv.firstChild); }
    h1.textContent = r.category ? r.category.title : r.tag ? r.tag + ' founders: stories and journeys' : r.country ? 'Independent founders in ' + r.country : PAGE_H1[p];
  }
}
/* A page never links to itself: footer entries for the current page become plain text, and on Get featured the header button goes to the form */
function fixSelfLinks(page) {
  $$('footer a[href^="/"]').forEach(a => { if (a.getAttribute('href') === location.pathname) { a.removeAttribute('href'); a.setAttribute('aria-current', 'page'); } });
  if (page === 'get-featured') $$('.nav-cta, .nav-cta-m').forEach(a => { a.setAttribute('href', '/submit-story/'); a.textContent = 'Apply to be featured'; });
}
function route() {
  const r = parseRoute(location.pathname);
  fixSelfLinks(r.page);
  if (r.story) { showStory(r.story, { initial: true }); setStoryMeta(r.story); return; }
  fTag = r.tag || ''; fCountry = r.country || ''; fCat = r.category || null;
  $('#homeView').hidden = false;
  $('#storyView').hidden = true;
  showPage(r);
  pageNo = parseInt(new URLSearchParams(location.search).get('page'), 10) || 1;
  renderFilters(); renderStories();
  setPageMeta(r);
  if (typeof renderFounders === 'function') renderFounders(r);   // Founders page and the home block (js/founders.js)
  // the first pictures are what visitors see first: load them straight away, everything below waits until scrolled to
  $$('main img').filter(i => !i.closest('.pg-off')).slice(0, 3).forEach((i, n) => { i.setAttribute('loading', 'eager'); if (n === 0) i.setAttribute('fetchpriority', 'high'); });
  const pf = new URLSearchParams(location.search).get('prefill'), m = $('#mMsg');
  if (pf && m) m.value = pf;
  const pt = new URLSearchParams(location.search).get('type'), ts = $('#mType');
  if (pt && ts && [...ts.options].some(o => o.value === pt)) ts.value = pt;
}

legacyRedirect();
{ const r0 = parseRoute(location.pathname); curPage = r0.story ? 'home' : r0.page; fTag = r0.tag || ''; fCountry = r0.country || ''; fCat = r0.category || null; }
applyConfig();
initSearch();
renderStories();
renderStatic();
initFeatures();
applyConfig(); // second pass for elements created by renderStatic
route();


// Form submit buttons: play the hover animation on touch screens too (when scrolled into view, and on tap)
(() => {
  if (!matchMedia('(hover: none)').matches) return;
  $$('.msg-submit').forEach(b => {
    let t; const play = () => { b.classList.add('is-playing'); clearTimeout(t); t = setTimeout(() => b.classList.remove('is-playing'), 2800); };
    b.addEventListener('pointerdown', play);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) play(); }), { threshold: .9 }).observe(b);
  });
})();
