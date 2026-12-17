/* Advertise With Us page behaviour: theme button, mobile menu, scroll reveals, smooth anchors and the partnership enquiry form.
   Everything degrades gracefully: without JavaScript the page is fully visible. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasObserver = 'IntersectionObserver' in window;
  var fnTrack = function (name, params) { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); } catch (_) { } };

  /* ---------- Theme toggle (same behaviour as the rest of the site) ---------- */
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    var cur = function () { return doc.getAttribute('data-theme') || 'light'; };
    var paint = function () {
      var d = cur() === 'dark', next = d ? 'light' : 'dark';
      themeBtn.innerHTML = d ? SUN : MOON;
      themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      themeBtn.title = 'Switch to ' + next + ' mode';
    };
    themeBtn.addEventListener('click', function () {
      var next = cur() === 'dark' ? 'light' : 'dark';
      var apply = function () {
        doc.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { }
        paint();
      };
      if (window.fnThemeSwitch) window.fnThemeSwitch(themeBtn, apply); else apply();
    });
    paint();
  }

  /* ---------- Mobile menu (same as the rest of the site) ---------- */
  var header = document.getElementById('siteHeader'), menuBtn = document.getElementById('menuBtn'), navLinks = document.getElementById('navLinks');
  function setMenu(open) {
    if (!header || !menuBtn) return;
    header.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (header && menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
    navLinks.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- Scroll reveals: once per section ---------- */
  var revealItems = [].slice.call(document.querySelectorAll('.reveal'));
  if (hasObserver) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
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

  /* ---------- Advertising enquiry: four steps, same flow as the Build With Us form (Web3Forms, same public key) ---------- */
  var form = document.getElementById('ad-form');
  if (!form) { return; }
  var KEY = '3a93115a-ec37-492c-98a8-a885f6e8da09';
  var STEPS = 4, step = 1, sending = false;
  var f = form.elements;
  var panes = [].slice.call(form.querySelectorAll('.eq-pane'));
  var dots = [].slice.call(form.querySelectorAll('.eq-dots li'));
  var radios = [].slice.call(form.querySelectorAll('input[name="interest"]'));
  var back = document.getElementById('eq-back'), next = document.getElementById('ad-submit'), nextT = document.getElementById('ad-submit-t');
  var statusEl = document.getElementById('ad-status'), done = document.getElementById('ad-done');
  var say = function (msg, cls) { statusEl.textContent = msg || ''; statusEl.className = 'form-status ' + (cls || ''); };
  var err = function (id, on) { var e = document.getElementById(id); if (e) e.hidden = !on; };
  var mark = function (el, errId, ok) { if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true'); err(errId, !ok); };
  var interest = function () { var r = radios.filter(function (x) { return x.checked; })[0]; return r ? r.value : ''; };

  function go(n, focus) {
    step = n;
    panes.forEach(function (p) { p.hidden = Number(p.getAttribute('data-step')) !== n; });
    dots.forEach(function (d, i) {
      d.classList.toggle('is-current', i + 1 === n); d.classList.toggle('is-done', i + 1 < n);
      if (i + 1 === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    var pct = n * 25;
    document.getElementById('eq-step').textContent = 'Step ' + n + ' of ' + STEPS;
    document.getElementById('eq-pct').textContent = pct + '%';
    document.getElementById('eq-fill').style.width = pct + '%';
    form.querySelector('.eq-bar').setAttribute('aria-valuenow', String(pct));
    back.hidden = n === 1;
    nextT.textContent = n === STEPS ? 'Send advertising enquiry' : 'Continue';
    say('');
    if (focus) {
      var pane = panes[n - 1], t = pane.querySelector('input:not([type=radio]), textarea') || pane.querySelector('.eq-q');
      if (t) { if (!t.hasAttribute('tabindex') && t.classList.contains('eq-q')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    }
  }
  var emailOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
  function validStep(n) {
    var ok = true, first = null;
    function bad(el) { ok = false; if (!first) first = el; }
    if (n === 1) { var has = !!interest(); err('ad-interest-err', !has); if (!has) bad(radios[0]); }
    if (n === 2) {
      var a = !!f.name.value.trim(); mark(f.name, 'ad-name-err', a); if (!a) bad(f.name);
      var b = !!f.brand.value.trim(); mark(f.brand, 'ad-brand-err', b); if (!b) bad(f.brand);
    }
    if (n === 3) { var c = emailOk(f.email.value.trim()); mark(f.email, 'ad-email-err', c); if (!c) bad(f.email); }
    if (first) first.focus();
    return ok;
  }
  radios.forEach(function (r) { r.addEventListener('change', function () { err('ad-interest-err', false); }); });
  [['name', 'ad-name-err'], ['brand', 'ad-brand-err'], ['email', 'ad-email-err']].forEach(function (k) {
    f[k[0]].addEventListener('input', function () { if (f[k[0]].getAttribute('aria-invalid')) mark(f[k[0]], k[1], k[0] === 'email' ? emailOk(f.email.value.trim()) : !!f[k[0]].value.trim()); });
  });
  back.addEventListener('click', function () { if (step > 1) go(step - 1, true); });

  /* Offer links pre-select the matching option */
  [].slice.call(document.querySelectorAll('a[data-ad]')).forEach(function (a) {
    a.addEventListener('click', function () {
      var want = a.getAttribute('data-ad');
      radios.forEach(function (r) { r.checked = r.value === want; });
      err('ad-interest-err', false);
      if (step !== 1) go(1, false);
      fnTrack('advertise_offer_click', { type: want });
    });
  });

  document.getElementById('ad-again').addEventListener('click', function () {
    form.reset(); [f.name, f.brand, f.email].forEach(function (el) { el.removeAttribute('aria-invalid'); });
    form.classList.remove('is-done'); done.hidden = true; go(1, true);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    if (!validStep(step)) return;
    if (step < STEPS) { go(step + 1, true); return; }
    if (f.botcheck.value) return;
    var data = {
      name: f.name.value.trim(), email: f.email.value.trim(), brand: f.brand.value.trim(),
      website: f.site.value.trim() || 'Not provided', instagram: f.instagram.value.trim() || 'Not provided', advertising_interest: interest(),
      message: f.message.value.trim() || 'Not provided',
      subject: 'Advertising enquiry: ' + interest() + ' (' + f.brand.value.trim() + ')',
      from_name: 'The Founders Notes (advertise page)', replyto: f.email.value.trim()
    };
    sending = true; next.disabled = true; nextT.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.assign({ access_key: KEY }, data))
    }).then(function (r) { return r.json(); }).then(function (r) { return !!r.success; }, function () { return false; }).then(function (ok) {
      sending = false; next.disabled = false; nextT.textContent = 'Send advertising enquiry'; form.removeAttribute('aria-busy');
      if (ok) {
        fnTrack('advertise_enquiry_submit', { type: data.advertising_interest });
        form.reset(); say('');
        document.getElementById('ad-done-title').textContent = 'Thank you, ' + data.name.split(' ')[0] + '.';
        form.classList.add('is-done'); done.hidden = false; done.focus();
      } else {
        say('Sorry, that did not send. Your answers are still here, so you can try again or email hello@thefoundersnotes.com.', 'is-error');
        statusEl.setAttribute('tabindex', '-1'); statusEl.focus();
      }
    });
  });
})();
