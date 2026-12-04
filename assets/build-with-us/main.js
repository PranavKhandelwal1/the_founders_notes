/* Build With Us page behavior: menu, scroll reveals, tagline word reveal, image fallback.
   Everything degrades gracefully: without JavaScript the page is fully visible and usable. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasObserver = 'IntersectionObserver' in window;

  /* ---------- Conversion events for Google Tag Manager (queued locally; nothing is sent unless the visitor accepts cookies) ---------- */
  var fnTrack = function (name, params) { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); } catch (_) { } };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/calendly\.com/i.test(h)) fnTrack('book_call_click', { placement: a.closest('.hero') ? 'hero' : a.closest('.site-header, .mobile-menu') ? 'nav' : 'page' });
    else if (a.hasAttribute('data-service')) fnTrack('services_cta_click', { service: a.getAttribute('data-service') });
  });

  /* ---------- Theme toggle (shares the "theme" choice with the rest of the site) ---------- */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    var sysDark = window.matchMedia('(prefers-color-scheme: dark)');
    var isDark = function () {
      var t = doc.getAttribute('data-theme');
      return t ? t === 'dark' : sysDark.matches;
    };
    var paint = function () {
      var d = isDark();
      themeBtn.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
      themeBtn.setAttribute('title', d ? 'Switch to light mode' : 'Switch to dark mode');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', d ? '#121110' : '#FFFFFF');
    };
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      doc.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { }
      paint();
    });
    paint();
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  var inertTargets = [document.getElementById('main'), document.querySelector('.site-footer')];
  var wide = window.matchMedia('(min-width: 48rem)');

  function setMenu(open, returnFocus) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) { menu.removeAttribute('inert'); } else { menu.setAttribute('inert', ''); }
    inertTargets.forEach(function (el) {
      if (!el) return;
      if (open) { el.setAttribute('inert', ''); } else { el.removeAttribute('inert'); }
    });
    if (open) {
      var first = menu.querySelector('a');
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true', true);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false, false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    var onWide = function (e) { if (e.matches) setMenu(false, false); };
    if (wide.addEventListener) { wide.addEventListener('change', onWide); } else { wide.addListener(onWide); }
  }

  /* ---------- Stagger: children of a revealed section fade up one after another ---------- */
  [].slice.call(document.querySelectorAll('.pricing-grid, .benefits, .steps, .risk-grid, .faq-list')).forEach(function (g) {
    [].slice.call(g.children).forEach(function (c, i) { c.classList.add('stagger'); c.style.setProperty('--s', Math.min(i, 6)); });
  });
  [].slice.call(document.querySelectorAll('.risk-item')).forEach(function (c, i) {
    if (!c.classList.contains('stagger')) { c.classList.add('stagger'); c.style.setProperty('--s', i); }
  });
  /* once a staggered item has appeared, drop the class so hover transitions are instant again */
  [].slice.call(document.querySelectorAll('.stagger')).forEach(function (c) {
    c.addEventListener('transitionend', function (e) {
      if (e.target === c && e.propertyName === 'opacity') { c.classList.remove('stagger'); c.style.removeProperty('--s'); }
    });
  });

  /* ---------- Scroll reveals: once per section, no scroll listeners ---------- */
  var revealItems = [].slice.call(document.querySelectorAll('.reveal'));
  if (hasObserver) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Tagline: words light up one at a time as they cross a trigger line ---------- */
  var tagline = document.querySelector('[data-reveal-words]');
  if (tagline) {
    var words = tagline.textContent.trim().replace(/\s+/g, ' ').split(' ');
    tagline.textContent = '';
    var spans = words.map(function (word, i) {
      var span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      tagline.appendChild(span);
      if (i < words.length - 1) tagline.appendChild(document.createTextNode(' '));
      return span;
    });

    if (reduceMotion.matches || !hasObserver) {
      spans.forEach(function (s) { s.classList.add('is-lit'); });
    } else {
      var wordObserver = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        visible.sort(function (a, b) { return spans.indexOf(a.target) - spans.indexOf(b.target); });
        visible.forEach(function (entry, i) {
          entry.target.style.transitionDelay = Math.min(i * 45, 400) + 'ms';
          entry.target.classList.add('is-lit');
          wordObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -35% 0px', threshold: 0 });
      spans.forEach(function (s) { wordObserver.observe(s); });
    }
  }


  /* ---------- Services carousels: one per category, each independent ---------- */
  [].slice.call(document.querySelectorAll('[data-svc-group]')).forEach(function (group) {
    var track = group.querySelector('[data-carousel-track]');
    var prevBtn = group.querySelector('[data-carousel-prev]');
    var nextBtn = group.querySelector('[data-carousel-next]');
    var dotsWrap = group.querySelector('[data-carousel-dots]');
    if (!track || !prevBtn || !nextBtn) return;
    var dots = [];
    var step = function () {
      var card = track.querySelector('.price-card');
      if (!card) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    };
    var update = function () {
      var max = track.scrollWidth - track.clientWidth - 1;
      prevBtn.disabled = track.scrollLeft <= 1;
      nextBtn.disabled = track.scrollLeft >= max;
      if (dotsWrap) dotsWrap.style.visibility = max <= 0 ? 'hidden' : '';
      if (dots.length) {
        var idx = Math.round(track.scrollLeft / (step() || 1));
        if (track.scrollLeft >= max) idx = dots.length - 1;
        dots.forEach(function (d, i) { d.classList.toggle('is-on', i === idx); });
      }
    };
    if (dotsWrap) {
      [].slice.call(track.querySelectorAll('.price-card')).forEach(function () {
        var d = document.createElement('span'); d.className = 'dot'; dotsWrap.appendChild(d); dots.push(d);
      });
    }
    var go = function (dir) {
      track.scrollBy({ left: dir * step(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    };
    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Enquiry form ---------- */
  /* One key only: a robot-check token works once. The second inbox gets its copy by Gmail forwarding. */
  var KEY = '3a93115a-ec37-492c-98a8-a885f6e8da09';
  var HCAPTCHA_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
  var form = document.getElementById('enquire-form');
  var statusEl = document.getElementById('enquire-status');
  var serviceSel = document.getElementById('enq-service');

  [].slice.call(document.querySelectorAll('a[data-service]')).forEach(function (a) {
    a.addEventListener('click', function () {
      var want = a.getAttribute('data-service');
      [].slice.call(serviceSel.options).forEach(function (o) { if (o.text.indexOf(want) === 0) serviceSel.value = o.value; });
      var pre = a.getAttribute('data-message');
      var msg = document.getElementById('enq-msg');
      if (pre && msg && !msg.value.trim()) msg.value = pre.replace(/\\n/g, '\n');
      setTimeout(function () { var n = document.getElementById('enq-name'); if (n) n.focus({ preventScroll: true }); }, 600);
    });
  });

  if (form) {
    var say = function (msg, cls) { statusEl.textContent = msg; statusEl.className = 'form-status body-5 ' + (cls || ''); };
    var checks = {
      name: function (v) { return !!v; },
      email: function (v) { return /^\S+@\S+\.\S+$/.test(v); },
      message: function (v) { return !!v; }
    };
    var errId = { name: 'enq-name-err', email: 'enq-email-err', message: 'enq-msg-err' };
    var mark = function (el, ok) {
      el.classList.toggle('is-invalid', !ok);
      if (ok) { el.removeAttribute('aria-invalid'); } else { el.setAttribute('aria-invalid', 'true'); }
      var er = document.getElementById(errId[el.name]);
      if (er) er.hidden = ok;
    };
    Object.keys(checks).forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener('blur', function () { if (el.value.trim() || el.classList.contains('is-invalid')) mark(el, checks[n](el.value.trim())); });
      el.addEventListener('input', function () { if (el.classList.contains('is-invalid') && checks[n](el.value.trim())) mark(el, true); });
    });
    /* "I'm not a robot" (hCaptcha via Web3Forms), loaded when the visitor first touches the form */
    var capBox = form.querySelector('[data-fn-captcha]'), capState = 'idle', capId;
    var capDraw = function () {
      if (capState !== 'ready' || capId !== undefined || !window.hcaptcha || !capBox) return;
      capBox.textContent = '';
      capId = window.hcaptcha.render(capBox, { sitekey: HCAPTCHA_KEY, theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light' });
    };
    var capLoad = function () {
      if (!capBox || capState !== 'idle' || location.protocol === 'file:' || /jsdom/i.test(navigator.userAgent)) return;
      capState = 'loading';
      window.fnCaptchaReady = function () { capState = 'ready'; capDraw(); };
      var s = document.createElement('script');
      s.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=fnCaptchaReady'; s.async = true; s.defer = true;
      s.onerror = function () { capState = 'idle'; };
      document.head.appendChild(s);
    };
    ['focusin', 'pointerdown', 'touchstart'].forEach(function (ev) { form.addEventListener(ev, capLoad, { passive: true }); });
    var sending = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      var f = form.elements, bad = null;
      Object.keys(checks).forEach(function (n) {
        var ok = checks[n](f[n].value.trim());
        mark(f[n], ok);
        if (!ok && !bad) bad = f[n];
      });
      if (bad) { say('Please check the highlighted fields.', 'is-error'); bad.focus(); return; }
      if (f.botcheck.value) return;
      capLoad();
      var token = capId !== undefined && window.hcaptcha ? window.hcaptcha.getResponse(capId) : '';
      if (capBox && !token) { say('Please tick “I’m not a robot” before sending.', 'is-error'); capBox.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.innerHTML;
      sending = true; btn.disabled = true; btn.textContent = 'Sending…'; say('Sending…');
      var data = {
        name: f.name.value.trim(), email: f.email.value.trim(), service: f.service.value,
        website: f.website.value.trim(), message: f.message.value.trim(),
        subject: 'Services enquiry: ' + f.service.value, from_name: 'The Founders Notes (services page)'
      };
      if (token) data['h-captcha-response'] = token;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({ access_key: KEY }, data))
      }).then(function (r) { return r.json(); }).then(function (r) { return !!r.success; }, function () { return false; }).then(function (ok) {
        sending = false; btn.disabled = false; btn.innerHTML = label;
        if (capId !== undefined && window.hcaptcha) { try { window.hcaptcha.reset(capId); } catch (_) { } }
        if (ok) {
          fnTrack('services_enquiry_submit', { service: data.service });
          form.reset();
          say('Thank you, ' + data.name.split(' ')[0] + '. Your message is on its way, and I’ll reply within one working day.', 'is-ok');
        } else {
          say('Sorry, that did not send. Your message is still here, so you can try again or email hello@thefoundersnotes.com.', 'is-error');
        }
        statusEl.focus();
      });
    });
  }

  /* ---------- Smooth anchors (respect reduced motion) ---------- */
  [].slice.call(document.querySelectorAll('a[href^="#"]')).forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var t = id && document.getElementById(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
  });

  /* ---------- Mobile sticky "Start a project" bar ---------- */
  var sticky = document.getElementById('sticky-cta');
  if (sticky && hasObserver) {
    var heroEl = document.querySelector('.hero') || document.getElementById('hero-title');
    var state = { hero: true, form: false };
    var apply = function () {
      var show = !state.hero && !state.form;
      sticky.hidden = false;
      sticky.classList.toggle('is-on', show);
      sticky.toggleAttribute('inert', !show);
    };
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === heroEl) state.hero = en.isIntersecting;
        else state.form = en.isIntersecting;
      });
      apply();
    });
    if (heroEl) so.observe(heroEl);
    var fs = document.getElementById('enquire'); if (fs) so.observe(fs);
    apply();
  }

  /* ---------- Hero: Vanta 3D dots background ----------
     Needs three.js + vanta.dots from the CDN (see the script tags in pages/build-with-us.html).
     If they fail to load, WebGL is missing, or the visitor prefers reduced motion, the hero is simply plain black.
     The animation pauses while the hero is off screen. */
  (function () {
    var hero = document.querySelector('.hero');
    if (!hero || !window.VANTA || !window.THREE || !hasObserver) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    /* The animation lives in its own layer behind the headline area only, not the whole tall hero. */
    var layer = document.createElement('div');
    layer.className = 'hero-fx';
    layer.setAttribute('aria-hidden', 'true');
    hero.insertBefore(layer, hero.firstChild);
    var fx = null, visible = false;
    function isDark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
    function start() {
      if (fx) return;
      var dark = isDark();
      try {
        fx = window.VANTA.DOTS({
          el: layer,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          backgroundColor: dark ? 0x000000 : 0xffffff,
          color: dark ? 0x8fc9b8 : 0x3f6b52,
          color2: dark ? 0x8fc9b8 : 0x3f6b52,
          size: 3,
          spacing: 35,
          showLines: false
        });
      } catch (e) { fx = null; }
    }
    function stop() { if (fx) { try { fx.destroy(); } catch (e) {} fx = null; } }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible = en.isIntersecting; if (visible) start(); else stop(); });
    }).observe(hero);
    /* Restart with the right colours when the visitor switches between light and dark theme. */
    new MutationObserver(function () { stop(); if (visible) start(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  })();

  /* ---------- Screenshot fallback ---------- */
  [].slice.call(document.querySelectorAll('.device .shot')).forEach(function (img) {
    function mark() { img.closest('.device').classList.add('is-missing'); }
    img.addEventListener('error', mark);
    if (img.complete && img.naturalWidth === 0) mark();
  });
})();

/* Testimonial: show the original email when "Original feedback verified via email" is clicked */
document.addEventListener('click', function (e) {
  var t = e.target.closest && e.target.closest('[data-tm-proof]');
  var d = document.getElementById('tm-dialog');
  if (t && d && d.showModal) { d.showModal(); return; }
  if (d && e.target === d && d.close) d.close();
});
