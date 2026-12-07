/* MailForge presentation mode.
   Walks the page's own sections in the reference order: the intro first, then the
   opening question, then the five stages. No separate slide copy, so nothing is
   duplicated. The 10-minute plan is the internal pacing only; no clock is shown. */
(function () {
  'use strict';
  var SLIDES = [
    { id: '__hero', phase: 0 },
    { id: 'story', phase: 0 },
    { id: 'problem-deep', phase: 0 },
    { id: 'market', phase: 0 },
    { id: 'audience', phase: 0 },
    { id: 'competition', phase: 0 },
    { id: 'positioning', phase: 0 },
    { id: 'moat', phase: 0 },
    { id: 'solution', phase: 1 },
    { id: 'platform', phase: 1 },
    { id: 'catalog', phase: 1 },
    { id: 'ai', phase: 1 },
    { id: 'ai-details', phase: 1 },
    { id: 'templates', phase: 1 },
    { id: 'template-store', phase: 1 },
    { id: 'blueprints', phase: 1 },
    { id: 'sending-lifecycle', phase: 1 },
    { id: 'smart-followups', phase: 1 },
    { id: 'technology', phase: 1 },
    { id: 'pwa', phase: 1 },
    { id: 'product-tour', phase: 1 },
    { id: 'business', phase: 2 },
    { id: 'business-model', phase: 2 },
    { id: 'economics', phase: 2 },
    { id: 'evidence', phase: 3 },
    { id: 'roadmap', phase: 4 },
    { id: 'expansion', phase: 4 },
    { id: 'faq', phase: 4 },
    { id: 'closing', phase: 4 }
  ];
  var PHASES = [
    { ar: 'المشكلة والسوق', en: 'Problem and market' },
    { ar: 'المنتج والـAI', en: 'Product and AI' },
    { ar: 'التسعير والبزنس موديل', en: 'Pricing and business model' },
    { ar: 'الأدلة والأرقام', en: 'Evidence and numbers' },
    { ar: 'خارطة الطريق والختام', en: 'Roadmap and closing' }
  ];
  var L = {
    ar: { open: 'وضع العرض', exit: 'خروج', prev: 'السابق', next: 'التالي', of: 'من',
          q: 'لو MailForge اختفت بكرة، المشكلة اللي هتفضل للوكالة هي هي.',
          n: 'سوق واحد برقم واحد: 3.74 مليون منشأة في مصر، و89% منها أقل من 5 مشتغلين.' },
    en: { open: 'Presentation mode', exit: 'Exit', prev: 'Back', next: 'Next', of: 'of',
          q: 'If MailForge disappeared tomorrow, the agency is left with the same problem.',
          n: 'One market, one number: 3.74M establishments in Egypt, 89% of them with fewer than 5 employees.' }
  };
  var isEN = function () { return (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0; };
  var t = function (k) { return (isEN() ? L.en : L.ar)[k]; };

  var idx = 0, active = null, openBtn = null, splash = null, splashDone = false;

  function buildSplash() {
    if (splash) return splash;
    splash = el('div', 'pfx-cover');
    splash.innerHTML = '<canvas class="pfx-cine"></canvas>' +
      '<div class="pfx-cv-final">' +
        '<img class="pfx-cv-logo" src="assets/mailforge-logo.png" alt="MailForge" width="512" height="512">' +
        '<div class="pfx-cv-brand">MAILFORGE</div>' +
        '<div class="pfx-cv-by">by SKILLAK</div>' +
        '<div class="pfx-cv-verbs">Create. Manage. Automate. Analyze.</div>' +
        '<div class="pfx-cv-ar">' + (isEN() ? 'An integrated smart platform for email marketing' : 'منصة ذكية متكاملة للتسويق عبر البريد الإلكتروني') + '</div>' +
        '<div class="pfx-cv-finalmsg">One Platform. Every Email. Smarter Marketing.</div>' +
      '</div>';
    return splash;
  }

  function endSplash() {
    if (splashDone) return;
    splashDone = true;
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    document.removeEventListener('keydown', splashKey, true);
    show(0);
  }
  function splashKey(e) { if (e.key === 'Escape') return; e.preventDefault(); endSplash(); }
  function splashClick() { endSplash(); }

  function playSplash() {
    splashDone = false;
    var sp = buildSplash();
    document.body.appendChild(sp);
    var cv = sp.querySelector('.pfx-cine');
    var reveal = function () { sp.classList.add('fin'); setTimeout(endSplash, 2600); };
    var started = null;
    try { started = window.__mfCine ? window.__mfCine.play(cv, reveal, reveal) : null; } catch (err) { started = null; }
    if (!started) { sp.classList.add('fin'); setTimeout(endSplash, 2000); }
    sp.addEventListener('click', splashClick);
    document.addEventListener('keydown', splashKey, true);
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var intro = el('div', 'pp10-intro');
  intro.innerHTML = '<div class="pp10-intro-in"><p class="q"></p><p class="n"></p></div>';

  var hud = el('div', 'pp10-hud');
  var phaseEl = el('div', 'pp10-phase');
  var countEl = el('div', 'pp10-count');
  var dots = el('div', 'pp10-dots');
  var prevB = el('button', 'pp10-btn', '‹');
  var nextB = el('button', 'pp10-btn', '›');
  var exitB = el('button', 'pp10-btn', '×');
  prevB.type = nextB.type = exitB.type = 'button';
  PHASES.forEach(function (p, i) { var b = el('button'); b.type = 'button'; b.title = isEN() ? p.en : p.ar; b.addEventListener('click', function () { goTo(firstOfPhase(i)); }); dots.appendChild(b); });
  hud.appendChild(phaseEl); hud.appendChild(countEl); hud.appendChild(dots); hud.appendChild(prevB); hud.appendChild(nextB); hud.appendChild(exitB);

  function firstOfPhase(p) { for (var i = 0; i < SLIDES.length; i++) if (SLIDES[i].phase === p) return i; return 0; }

  function paintIntro() {
    intro.querySelector('.q').textContent = t('q');
    intro.querySelector('.n').textContent = t('n');
  }

  function resolve(s) {
    if (s.id === '__intro') return intro;
    if (s.id === '__hero') return document.querySelector('.hero');
    return document.getElementById(s.id);
  }

  function show(i) {
    idx = Math.max(0, Math.min(SLIDES.length - 1, i));
    var s = SLIDES[idx];
    var target = resolve(s);
    if (!target) { if (idx < SLIDES.length - 1) return show(idx + 1); return; }
    if (active) active.classList.remove('pp10-active');
    if (s.id === '__intro') paintIntro();
    else target.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('visible'); });
    active = target;
    active.classList.add('pp10-active');
    active.scrollTop = 0;
    paint();
  }

  function paint() {
    var s = SLIDES[idx];
    var p = PHASES[s.phase];
    phaseEl.textContent = (isEN() ? p.en : p.ar);
    countEl.textContent = (idx + 1) + ' ' + t('of') + ' ' + SLIDES.length;
    Array.prototype.forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === s.phase); });
    prevB.textContent = t('prev'); nextB.textContent = t('next'); exitB.textContent = t('exit');
  }

  function open() {
    document.body.classList.add('pp10-on');
    if (openBtn) openBtn.style.display = 'none';
    document.body.appendChild(hud);
    if (!intro.parentNode) document.body.appendChild(intro);
    idx = 0; paint();
    playSplash();
  }
  function close() {
    document.body.classList.remove('pp10-on');
    if (openBtn) openBtn.style.display = '';
    if (active) active.classList.remove('pp10-active');
    if (hud.parentNode) hud.parentNode.removeChild(hud);
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    splashDone = true;
    document.removeEventListener('keydown', splashKey, true);
    active = null;
  }
  function goTo(i) { if (i >= SLIDES.length) { close(); return; } if (i < 0) i = 0; show(i); }

  prevB.addEventListener('click', function () { goTo(idx - 1); });
  nextB.addEventListener('click', function () { goTo(idx + 1); });
  exitB.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('pp10-on')) return;
    if (!splashDone) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); goTo(idx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(idx - 1); }
    else if (e.key === 'Escape') { close(); }
  });

  function addButton() {
    Array.prototype.forEach.call(document.querySelectorAll('.present-btn'), function (b) {
      if (!b.classList.contains('pp10-open')) b.style.display = 'none';
    });
    if (document.querySelector('.pp10-open')) return;
    var host = document.querySelector('.present-btn');
    var b = el('button', 'pp10-open present-btn', t('open'));
    b.type = 'button';
    b.addEventListener('click', open);
    openBtn = b;
    if (host && host.parentNode) host.parentNode.insertBefore(b, host.nextSibling);
    else { var h2 = document.querySelector('.hero-actions'); if (h2) h2.appendChild(b);
           else { var c = document.querySelector('.closing-actions'); if (c) c.appendChild(b); } }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
  new MutationObserver(function () { addButton(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (/[?&]deck=1/.test(location.search)) { setTimeout(open, 800); }
  window.MF10 = { open: open, close: close };
})();
