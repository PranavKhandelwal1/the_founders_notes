/* Theme switch with a circular reveal that grows from the toggle button.
   Usage: fnThemeSwitch(buttonElement, applyFn) - applyFn must change the theme synchronously
   (set data-theme, save the choice, repaint the icon). Used by every page's existing toggle handler,
   so the theme logic itself stays where it was. Falls back to a short colour fade when the
   View Transitions API is unavailable, and to an instant switch when reduced motion is requested. */
(function () {
  'use strict';
  var root = document.documentElement, running = false;
  var reduced = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };

  var css = document.createElement('style');
  css.textContent =
    '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal;display:block}' +
    '::view-transition-old(root){z-index:1}::view-transition-new(root){z-index:2}' +
    'html.fn-theme-switching *,html.fn-theme-switching *::before,html.fn-theme-switching *::after{transition:none!important}' +
    'html.fn-theme-fade,html.fn-theme-fade *,html.fn-theme-fade *::before,html.fn-theme-fade *::after{transition:background-color .35s ease,color .35s ease,border-color .35s ease,fill .35s ease,stroke .35s ease!important}';
  document.head.appendChild(css);

  function spin(btn) {
    var svg = btn && btn.querySelector('svg');
    if (!svg || !svg.animate || reduced()) return;
    svg.animate([{ transform: 'rotate(-80deg) scale(.55)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }

  window.fnThemeSwitch = function (btn, apply) {
    if (running || reduced()) { apply(); spin(btn); return; }
    if (typeof document.startViewTransition !== 'function') {
      root.classList.add('fn-theme-fade');
      apply(); spin(btn);
      setTimeout(function () { root.classList.remove('fn-theme-fade'); }, 400);
      return;
    }
    var r = btn.getBoundingClientRect();
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    running = true;
    root.classList.add('fn-theme-switching');
    var vt;
    try { vt = document.startViewTransition(function () { apply(); }); }
    catch (e) { root.classList.remove('fn-theme-switching'); running = false; apply(); return; }
    var done = function () { running = false; root.classList.remove('fn-theme-switching'); };
    vt.ready.then(function () {
      root.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 750, easing: 'cubic-bezier(.65,0,.25,1)', pseudoElement: '::view-transition-new(root)' }
      );
      spin(btn);
    }).catch(done);
    vt.finished.then(done, done);
  };
})();
