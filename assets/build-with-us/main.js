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
      var apply = function () {
        doc.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { }
        paint();
      };
      if (window.fnThemeSwitch) window.fnThemeSwitch(themeBtn, apply); else apply();
    });
    paint();
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  var inertTargets = [document.getElementById('main'), document.querySelector('.site-footer')];
  var wide = window.matchMedia('(min-width: 861px)');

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

  /* ---------- Service buttons on touch screens: no hover, so play the animation when the button comes into view or is tapped ---------- */
  (function () {
    var touch = window.matchMedia('(hover: none)');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var btns = [].slice.call(document.querySelectorAll('.pricing-section .price-card .btn'));
    if (!btns.length) return;
    var play = function (b) {
      if (b.classList.contains('is-playing')) return;
      b.classList.add('is-playing');
      setTimeout(function () { b.classList.remove('is-playing'); }, 2800);
    };
    btns.forEach(function (b) {
      b.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && !calm.matches) play(b); });
    });
    if (!('IntersectionObserver' in window)) return;
    var seen = new WeakSet();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { seen.delete(en.target); return; }
        if (!touch.matches || calm.matches || seen.has(en.target)) return;
        seen.add(en.target);
        setTimeout(function () { play(en.target); }, 350);
      });
    }, { threshold: 0.9 });
    btns.forEach(function (b) { io.observe(b); });
  })();

  /* ---------- Enquiry form ---------- */
  /* One key only: a robot-check token works once. The second inbox gets its copy by Gmail forwarding. */
  var KEY = '3a93115a-ec37-492c-98a8-a885f6e8da09';
  var form = document.getElementById('enquire-form');
  var statusEl = document.getElementById('enquire-status');

  if (form) {
    var STEPS = 4, cur = 1, sending = false;
    var f = form.elements;
    var panes = [].slice.call(form.querySelectorAll('.eq-pane'));
    var dots = [].slice.call(form.querySelectorAll('.eq-dots li'));
    var fill = document.getElementById('eq-fill'), bar = form.querySelector('.eq-bar');
    var stepTxt = document.getElementById('eq-step'), pctTxt = document.getElementById('eq-pct');
    var back = document.getElementById('eq-back'), next = document.getElementById('eq-next');
    var done = document.getElementById('eq-done');
    var cards = [].slice.call(form.querySelectorAll('input[name="service"]'));
    var say = function (msg, cls) { statusEl.textContent = msg; statusEl.className = 'form-status body-5 ' + (cls || ''); };
    var errOf = function (id, show) { var e = document.getElementById(id); if (e) e.hidden = !show; };
    var mark = function (el, errId, ok) {
      if (el) { el.classList.toggle('is-invalid', !ok); if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true'); }
      errOf(errId, !ok);
    };
    /* Instagram: accepts "name", "@name" or a pasted profile link; only checked when something is entered */
    var igClean = function (v) {
      return String(v || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[?#\/].*$/, '').replace(/^@+/, '');
    };
    var checks = {
      service: function () { return cards.some(function (c) { return c.checked; }); },
      name: function () { return !!f.name.value.trim(); },
      email: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()); },
      instagram: function () { var v = igClean(f.instagram.value); return !v || /^[A-Za-z0-9._]{1,30}$/.test(v); }
    };
    var ui = {
      service: function (ok) { errOf('eq-service-err', !ok); },
      name: function (ok) { mark(f.name, 'enq-name-err', ok); },
      email: function (ok) { mark(f.email, 'enq-email-err', ok); },
      instagram: function (ok) { mark(f.instagram, 'enq-ig-err', ok); }
    };
    var firstField = { 1: null, 2: 'name', 3: 'email', 4: 'instagram' };
    var stepKeys = { 1: ['service'], 2: ['name'], 3: ['email'], 4: ['instagram'] };
    var validStep = function (n) {
      var ok = true;
      stepKeys[n].forEach(function (k) { var g = checks[k](); ui[k](g); if (!g) ok = false; });
      if (!ok) { say(''); var k0 = stepKeys[n][0]; var el = k0 === 'service' ? cards[0] : f[k0]; if (el) el.focus(); }
      return ok;
    };

    var go = function (n, quiet) {
      cur = n;
      panes.forEach(function (p, i) { p.hidden = (i + 1) !== n; });
      var pct = Math.round(n / STEPS * 100);
      fill.style.width = pct + '%';
      bar.setAttribute('aria-valuenow', String(pct));
      stepTxt.textContent = 'Step ' + n + ' of ' + STEPS;
      pctTxt.textContent = pct + '%';
      dots.forEach(function (d, i) {
        d.classList.toggle('is-current', i + 1 === n); d.classList.toggle('is-done', i + 1 < n);
        if (i + 1 === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
      });
      back.hidden = n === 1;
      next.textContent = n === STEPS ? 'Submit enquiry' : 'Continue';
      if (!quiet) {
        var r = form.getBoundingClientRect();
        if (r.top < 0) form.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
        var target = firstField[n] ? f[firstField[n]] : document.getElementById('eq-q1');
        if (target) target.focus({ preventScroll: true });
      }
    };
    go(1, true);

    /* live validation once a field has been marked */
    var note = document.getElementById('eq-note');
    var showNote = function () { var c = cards.filter(function (x) { return x.checked; })[0]; if (note) note.hidden = !(c && c.value === 'Free Website Audit'); };
    cards.forEach(function (c) { c.addEventListener('change', function () { errOf('eq-service-err', false); say(''); showNote(); }); });
    ['name', 'email', 'instagram'].forEach(function (k) {
      var el = f[k];
      el.addEventListener('blur', function () { if (el.value.trim() || el.classList.contains('is-invalid')) { if (k === 'instagram' && !el.value.trim()) { ui[k](true); } else ui[k](checks[k]()); } });
      el.addEventListener('input', function () { if (el.classList.contains('is-invalid') && checks[k]()) ui[k](true); });
    });

    /* "Choose this service" buttons elsewhere on the page pre-select a card and jump to the name step */
    [].slice.call(document.querySelectorAll('a[data-service]')).forEach(function (a) {
      a.addEventListener('click', function () {
        if (sending) return;
        if (!done.hidden) reset();
        var want = a.getAttribute('data-service').toLowerCase(), hit = null;
        cards.forEach(function (c) { if ((c.getAttribute('data-alias') || '').split('|').indexOf(want) > -1) hit = c; });
        if (hit) { hit.checked = true; errOf('eq-service-err', false); showNote(); }
        var pre = a.getAttribute('data-message');
        var msg = document.getElementById('enq-msg');
        if (pre && msg && !msg.value.trim()) msg.value = pre.replace(/\\n/g, '\n');
        setTimeout(function () { if (hit && cur === 1) go(2, true); var n = f.name; if (n && cur === 2) n.focus({ preventScroll: true }); }, 600);
      });
    });

    back.addEventListener('click', function () { if (!sending && cur > 1) { say(''); go(cur - 1); } });

    var reset = function () {
      form.reset();
      cards.forEach(function (c) { c.checked = false; });
      [f.name, f.email, f.instagram].forEach(function (el) { el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid'); });
      ['eq-service-err', 'enq-name-err', 'enq-email-err', 'enq-ig-err'].forEach(function (id) { errOf(id, false); });
      form.classList.remove('is-done'); done.hidden = true; say('');
      showNote(); go(1, true);
    };
    document.getElementById('eq-again').addEventListener('click', function () { reset(); document.getElementById('eq-q1').focus(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      if (!validStep(cur)) return;
      if (cur < STEPS) { say(''); go(cur + 1); return; }
      if (f.botcheck.value) return;
      var service = (cards.filter(function (c) { return c.checked; })[0] || {}).value || '';
      var ig = igClean(f.instagram.value);
      var data = {
        service: service, name: f.name.value.trim(), email: f.email.value.trim(),
        instagram: ig ? '@' + ig : 'Not provided', message: f.message.value.trim() || 'Not provided',
        subject: 'Services enquiry: ' + service, from_name: 'The Founders Notes (services page)'
      };
      var label = next.textContent;
      sending = true; next.disabled = true; back.disabled = true; next.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true'); say('Sending…');
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({ access_key: KEY }, data))
      }).then(function (r) { return r.json(); }).then(function (r) { return !!r.success; }, function () { return false; }).then(function (ok) {
        sending = false; next.disabled = false; back.disabled = false; next.textContent = label; form.removeAttribute('aria-busy');
        if (ok) {
          fnTrack('services_enquiry_submit', { service: data.service });
          var first = data.name.split(' ')[0];
          form.reset(); cards.forEach(function (c) { c.checked = false; }); showNote(); go(1, true);
          say('');
          document.getElementById('eq-done-title').textContent = 'Thank you, ' + first + '.';
          document.getElementById('eq-done-text').textContent = 'Your enquiry is on its way, and I’ll reply within 2 working days.';
          form.classList.add('is-done'); done.hidden = false; done.focus();
        } else {
          say('Sorry, that did not send. Your answers are still here, so you can try again or email hello@thefoundersnotes.com.', 'is-error');
          statusEl.focus();
        }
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
