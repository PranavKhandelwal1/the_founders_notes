/* Gentle scroll-in animation for cards, headings and forms.
   Adds classes only from script, so with JavaScript off (or reduced motion on) everything simply shows. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (rm.matches) return;
  var SEL = 'main h2, .card, .lead, .service, .cat-tile, .faq-item, .msg, .nl, .feature, .crow, .story-done, .stat, .quote';
  var queue = [];
  var io = new IntersectionObserver(function (entries) {
    var vis = entries.filter(function (e) { return e.isIntersecting; });
    vis.forEach(function (e, i) {
      var el = e.target;
      el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
      el.classList.add('mo-in');
      io.unobserve(el);
      var done = function (ev) {
        if (ev.target !== el || ev.propertyName !== 'opacity') return;
        el.removeEventListener('transitionend', done);
        el.classList.remove('mo', 'mo-in');
        el.style.transitionDelay = '';
      };
      el.addEventListener('transitionend', done);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  function tag(root) {
    [].slice.call((root || document).querySelectorAll(SEL)).forEach(function (el) {
      if (el.__mo || el.closest('.site-header, .mobile-menu, .cookie-banner, .fab, [hidden]')) return;
      el.__mo = true;
      el.classList.add('mo');
      io.observe(el);
    });
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; tag(); }); }
  tag();
  var main = document.querySelector('main') || document.body;
  new MutationObserver(schedule).observe(main, { childList: true, subtree: true });
})();
