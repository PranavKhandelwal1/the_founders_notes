/* Sponsored partner card renderer. Content lives in /data/sponsors.js.
   sponsorHtml(key, 'wide') returns the card; any element with data-sponsor="key" (optional data-variant="wide") is filled automatically. */
const sponsorHtml = (key = 'storySidebar', variant = '') => {
  const e = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const a = typeof SPONSORS !== 'undefined' && SPONSORS[key];
  if (!a || !a.enabled) return '';
  return `<a class="sponsor${variant === 'wide' ? ' sponsor--wide' : ''}" href="${e(a.url)}" target="_blank" rel="noopener noreferrer sponsored" aria-label="${e(a.label + ': ' + a.brand + '. ' + a.headline)}">
    <div class="sponsor-media"><img src="${e(a.image)}" alt="${e(a.imageAlt)}" width="${a.imageWidth}" height="${a.imageHeight}" loading="lazy" decoding="async"><span class="sponsor-label">${e(a.label)}</span></div>
    <div class="sponsor-body">
      <p class="sponsor-brand">${e(a.brand)}</p>
      <p class="sponsor-headline">${e(a.headline)}</p>
      <p class="sponsor-desc">${e(a.description)}</p>
      <div class="sponsor-offer"><strong>${e(a.offerValue)}</strong><span>${e(a.offerText)}</span></div>
      <p class="sponsor-code">${e(a.codeLabel)}<b>${e(a.code)}</b></p>
      <ul class="sponsor-points">${a.points.map(x => `<li>${e(x)}</li>`).join('')}</ul>
      <span class="sponsor-cta">${e(a.cta)} <span class="arr" aria-hidden="true">\u2192</span></span>
    </div></a>`;
};
document.querySelectorAll('[data-sponsor]').forEach(el => { el.innerHTML = sponsorHtml(el.dataset.sponsor, el.dataset.variant); });
