/* Build With Us page behavior: menu, scroll reveals, tagline word reveal, image fallback.
   Everything degrades gracefully: without JavaScript the page is fully visible and usable. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasObserver = 'IntersectionObserver' in window;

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


  /* ---------- Services carousel: previous / next buttons ---------- */
  var track = document.getElementById('services-track');
  var prevBtn = document.querySelector('[data-carousel-prev]');
  var nextBtn = document.querySelector('[data-carousel-next]');
  if (track && prevBtn && nextBtn) {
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
    };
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
  }

  /* ---------- Enquiry form ---------- */
  var KEYS = ['3a93115a-ec37-492c-98a8-a885f6e8da09', 'b2147287-6391-4943-a66f-93cf2babd7fb'];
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
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = null;
      ['name', 'email', 'message'].forEach(function (n) {
        var ok = f[n].value.trim() && (n !== 'email' || /^\S+@\S+\.\S+$/.test(f[n].value.trim()));
        f[n].classList.toggle('is-invalid', !ok);
        if (!ok && !bad) bad = f[n];
      });
      if (bad) { say('Please fill in your name, a valid email and a message.', 'is-error'); bad.focus(); return; }
      if (f.botcheck.value) return;
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; say('Sending…');
      var data = {
        name: f.name.value.trim(), email: f.email.value.trim(), service: f.service.value,
        website: f.website.value.trim(), message: f.message.value.trim(),
        subject: 'Services enquiry: ' + f.service.value, from_name: 'The Founders Notes (services page)'
      };
      Promise.all(KEYS.map(function (k) {
        return fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(Object.assign({ access_key: k }, data))
        }).then(function (r) { return r.json(); }).then(function (r) { return !!r.success; }, function () { return false; });
      })).then(function (res) {
        btn.disabled = false;
        if (res.some(Boolean)) { form.reset(); say('Thank you. Your message is on its way, and I’ll reply within one working day.', 'is-ok'); }
        else {
          say('Sorry, that did not send. Please email hello@thefoundersnotes.com instead.', 'is-error');
        }
      });
    });
  }

  /* ---------- Screenshot fallback ---------- */
  [].slice.call(document.querySelectorAll('.device .shot')).forEach(function (img) {
    function mark() { img.closest('.device').classList.add('is-missing'); }
    img.addEventListener('error', mark);
    if (img.complete && img.naturalWidth === 0) mark();
  });
})();
