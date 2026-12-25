/* The Founders section: its own page (/founders/), category pages, story pages (/founders/<slug>/) and a block on the home page.
   Data: data/founders-stories.js. Loaded before app.js; app.js calls renderFounders(route) on every page.
   Founders stories are never part of STORIES, so the Stories section is unaffected. */

const FLIST = (typeof FOUNDERS_STORIES !== 'undefined' ? FOUNDERS_STORIES : [])
  .map(s => ({ ...s, section: 'founders' }))
  .sort((a, b) => String(b.published || '').localeCompare(String(a.published || '')));
const fCatCount = c => FLIST.filter(s => s.subcategory === c.name).length;
const fShownCats = () => FOUNDERS.categories.filter(c => fCatCount(c) >= 1);   // only categories that have published stories
const fCatPath = c => FOUNDERS.path + 'category/' + c.slug + '/';
const fCatOf = s => s.section === 'founders' ? FOUNDERS.categories.find(c => c.name === s.subcategory) || null : null;
const foundersRoutes = () => [...fShownCats().map(fCatPath), ...FLIST.map(storyPath)];

function parseFounders(p) {
  let m;
  if ((m = p.match(/^\/founders\/category\/([^/]+)\/$/))) { const c = fShownCats().find(x => x.slug === m[1]); return c ? { page: 'founders', fCat: c, path: p } : null; }
  if ((m = p.match(/^\/founders\/([^/]+)\/$/))) { const s = FLIST.find(x => storySlug(x) === decodeURIComponent(m[1])); return s ? { page: 'story', story: s, path: p } : null; }
  return null;
}

const fCrumbs = c => [['Home', '/'], [FOUNDERS.name, FOUNDERS.path], ...(c ? [[c.name, fCatPath(c)]] : [])];
const fCrumbsHtml = items => `<nav class="crumbs mono" aria-label="Breadcrumb">${items.map((it, i) => i === items.length - 1 ? `<span aria-current="page">${esc(it[0])}</span>` : `<a href="${it[1]}">${esc(it[0])}</a><span aria-hidden="true">/</span>`).join('')}</nav>`;
const fTilesHtml = active => {
  const cats = fShownCats().filter(c => !active || c.slug !== active.slug);
  return cats.length ? `<ul class="cat-tiles">${cats.map(c => { const n = fCatCount(c); return `<li><a class="cat-tile" href="${fCatPath(c)}"><strong>${esc(c.name)}</strong><span>${esc(c.blurb)}</span><small>${n} ${n === 1 ? 'story' : 'stories'}</small></a></li>`; }).join('')}</ul>` : '';
};
const fLeadHtml = s => `<article class="lead" style="${catVars(s)}">
  <div class="cover">${media(s, 'xMinYMid')}</div>
  <div class="lead-body">
    <span class="mono feat-label">Featured founder</span>
    ${labelHtml(s)}
    <h2>${esc(s.headline)}</h2>
    <p class="summary">${esc(s.summary)}</p>
    <p class="byline mono"><span>${esc(s.owner)}</span><span>${esc(s.business)}</span><span>${esc(s.location)}</span></p>
    <a class="svc-link" href="${storyPath(s)}">Read the story</a>
  </div>
</article>`;
const fEmptyHtml = () => `<p class="fd-empty-text">${esc(FOUNDERS.emptyText)}</p>
  <p class="fd-links"><a class="btn btn-cta" href="/get-featured/" data-loc="founders_empty">Get featured</a> <a class="svc-link" href="/submit-story/">Share your story</a></p>`;

/* "Featured founders": stories flagged `featured: true` in data/founders-stories.js, otherwise the newest. Founders only, never Wellness. */
function featuredPanel() {
  if (!FLIST.length) return '';
  const flagged = FLIST.filter(s => s.featured), list = (flagged.length ? flagged : FLIST).slice(0, 3);
  return `<div class="hero-visual fd-visual fd-n${list.length}" role="group" aria-label="Featured founders">${list.map((s, i) =>
    `<a class="hv" href="${storyPath(s)}" style="background:${coverOf(s).color}">${media(s, 'xMidYMid', i === 0 ? 375 : 282)}<span class="hv-cap"><span class="mono">Founders &middot; ${esc(fCatOf(s) ? fCatOf(s).name : s.location)}</span><strong>${esc(s.business)}</strong></span></a>`).join('')}</div>`;
}

function renderFoundersPage(r) {
  const el = $('#foundersBody'); if (!el) return;
  const c = r.fCat || null, list = c ? FLIST.filter(s => s.subcategory === c.name) : FLIST, cats = fShownCats();
  const n = list.length, plural = (k, w) => `${k} ${w}${k === 1 ? '' : 's'}`;
  /* Industry navigation: All + every industry that has a published story */
  const nav = cats.length ? `<nav class="fd-filter" aria-label="Browse by industry"><a href="${FOUNDERS.path}"${c ? '' : ' aria-current="page"'}>All <small>${FLIST.length}</small></a>${cats.map(x => `<a href="${fCatPath(x)}"${c && c.slug === x.slug ? ' aria-current="page"' : ''}>${esc(x.name)} <small>${fCatCount(x)}</small></a>`).join('')}</nav>` : '';
  let body = `<div class="masthead fd-mast"><div class="wrap">${fCrumbsHtml(fCrumbs(c))}
    <div class="hero-grid${FLIST.length ? '' : ' fd-solo'}">
      <div class="hero-copy"><span class="kicker mono">The Founders Notes &middot; ${esc(FOUNDERS.name)}</span>
      <h1 class="hero-title">${esc(c ? c.name : FOUNDERS.heroTitle)}</h1>
      <p class="hero-intro">${esc(c ? c.blurb : FOUNDERS.heroSub)}</p>
      <div class="hero-actions"><a class="btn btn-cta" href="/get-featured/" data-loc="founders_hero">Get featured</a><a class="svc-link" href="${c ? FOUNDERS.path : '#fdStories'}">${c ? 'All founder stories' : 'Explore the stories'}</a></div></div>
      ${c ? '' : featuredPanel()}
    </div></div></div>
    ${cats.length ? `<div class="wrap fd-filterwrap">${nav}</div>` : ''}`;
  if (!n) body += `<section class="fd-empty"><div class="wrap">${fEmptyHtml()}</div></section>`;
  else {
    const lead = c ? null : list[0], rest = c ? list : list.slice(1);
    body += `<section id="fdStories" aria-label="Founder stories"><div class="wrap stories-head"><div><span class="kicker mono">Founders</span><h2>${esc(c ? plural(n, 'story').replace('storys', 'stories') + ' in ' + c.name : 'Latest founder stories')}</h2></div></div><div class="wrap">
      ${lead ? fLeadHtml(lead) : ''}${rest.length ? `<div class="grid">${rest.map(cardHtml).join('')}</div>` : ''}</div><div style="height:clamp(48px,8vw,96px)"></div></section>`;
    const tiles = cats.length > 1 ? fTilesHtml(c) : '';
    if (tiles) body += `<section class="sec cats-sec" aria-labelledby="fdBrowseT"><div class="wrap"><div class="sec-head"><h2 id="fdBrowseT">${c ? 'More industries' : 'Browse by industry'}</h2></div>${tiles}</div></section>`;
  }
  if (!c) body += `<section class="sec fd-about" aria-labelledby="fdIntroT"><div class="wrap fd-intro-grid">
      <h2 id="fdIntroT" class="mono fd-eyebrow">About Founders</h2>
      <div class="fd-prose">${FOUNDERS.intro.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></section>`;
  body += `<section class="sec gf-band" aria-labelledby="fdCtaT"><div class="wrap gf-band-inner"><div><h2 id="fdCtaT">Run an independent business?</h2><p>Features are free, and nothing is published until you have approved it in writing.</p></div>
    <a class="svc-link" href="/get-featured/" data-loc="founders_page">Get featured</a></div></section>`;
  el.innerHTML = body;
  const title = c ? `${c.name}: founder stories | ${CONFIG.brand}` : `${FOUNDERS.seoTitle} | ${CONFIG.brand}`;
  const description = clip(c ? `${c.blurb} Read ${plural(n, 'story').replace('storys', 'stories')} in ${c.name} from ${CONFIG.brand}.` : FOUNDERS.seoDescription, 160);
  const lead0 = list[0];
  applyMeta({ title, description, path: r.path, image: lead0 && lead0.image ? asset(lead0.image) : '', imageAlt: lead0 && lead0.imageAlt || '', noindex: n < (c ? 2 : 1) });   // not indexed while empty
  ldSet('ld-page', { '@context': 'https://schema.org', '@graph': [crumbLd(fCrumbs(c)), { '@type': 'CollectionPage', name: title, description, url: siteBase() + r.path, isPartOf: { '@id': siteBase() + '/#website' }, ...(n ? { mainEntity: itemListLd(list) } : {}) }] });
}

function renderFoundersHome() {
  const el = $('#foundersHome'); if (!el) return;
  const list = FLIST.slice(0, 3);
  el.innerHTML = `<div class="wrap">
    <div class="sec-head fd-home-head"><div><span class="kicker mono">Founders</span><h2>${esc(FOUNDERS.homeTitle)}</h2><p class="fd-home-text">${esc(FOUNDERS.homeText)}</p></div>
      <a class="svc-link" href="${FOUNDERS.path}">Explore Founders <span aria-hidden="true">&rarr;</span></a></div>
    ${list.length ? `<div class="grid">${list.map(cardHtml).join('')}</div>` : `<div class="fd-home-empty">${fEmptyHtml()}</div>`}
  </div>`;
}

function renderFounders(r) {
  renderFoundersHome();
  if (r.page === 'founders') renderFoundersPage(r);
}
