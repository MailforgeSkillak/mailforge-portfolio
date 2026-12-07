/* MailForge: 10-minute presentation mode.
   Walks the page's own sections in the reference order, five timed phases, 10:00 total.
   No separate slide copy: the page sections are the slides, so nothing is duplicated. */
(function () {
  'use strict';
  var TOTAL = 600;
  var SLIDES = [
    { id: '__intro', phase: 0, sec: 25 },
    { id: 'story', phase: 0, sec: 30 },
    { id: 'problem-deep', phase: 0, sec: 25 },
    { id: 'market', phase: 0, sec: 40 },
    { id: 'platform', phase: 1, sec: 40 },
    { id: 'ai', phase: 1, sec: 30 },
    { id: 'ai-details', phase: 1, sec: 20 },
    { id: 'business', phase: 2, sec: 40 },
    { id: 'business-model', phase: 2, sec: 55 },
    { id: 'economics', phase: 2, sec: 25 },
    { id: 'evidence', phase: 3, sec: 90 },
    { id: 'risks', phase: 4, sec: 70 },
    { id: 'roadmap', phase: 4, sec: 45 },
    { id: 'closing', phase: 4, sec: 50 }
  ];
  var PHASES = [
    { ar: 'المشكلة والسوق', en: 'Problem and market', start: 0 },
    { ar: 'المنتج والـAI', en: 'Product and AI', start: 120 },
    { ar: 'التسعير والبزنس موديل', en: 'Pricing and business model', start: 210 },
    { ar: 'الأدلة والأرقام', en: 'Evidence and numbers', start: 330 },
    { ar: 'المخاطر والطلب', en: 'Risks and the ask', start: 420 }
  ];
  var L = {
    ar: { open: 'عرض 10 دقايق', exit: 'خروج', prev: 'السابق', next: 'التالي', left: 'باقي', over: 'تجاوزت', of: 'من', q: 'لو MailForge اختفت بكرة، المشكلة اللي هتفضل للوكالة هي هي.', n: 'سوق واحد برقم واحد: 3.74 مليون منشأة في مصر، و89% منها أقل من 5 مشتغلين.' },
    en: { open: '10-minute deck', exit: 'Exit', prev: 'Back', next: 'Next', left: 'left', over: 'over', of: 'of', q: 'If MailForge disappeared tomorrow, the agency is left with the same problem.', n: 'One market, one number: 3.74M establishments in Egypt, 89% of them with fewer than 5 employees.' }
  };
  var isEN = function () { return (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0; };
  var t = function (k) { return (isEN() ? L.en : L.ar)[k]; };
  var fmt = function (s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return (m < 10 ? '0' : '') + m + ':' + ((s % 60) < 10 ? '0' : '') + (s % 60); };

  var idx = 0, startedAt = 0, slideStartedAt = 0, timer = null, active = null;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var intro = el('div', 'pp10-intro');
  intro.innerHTML = '<div class="pp10-intro-in"><p class="q"></p><p class="n"></p></div>';

  var hud = el('div', 'pp10-hud');
  var phaseEl = el('div', 'pp10-phase');
  var clockEl = el('div', 'pp10-clock');
  var leftEl = el('div', 'pp10-left');
  var countEl = el('div', 'pp10-count');
  var dots = el('div', 'pp10-dots');
  var prevB = el('button', 'pp10-btn', '‹');
  var nextB = el('button', 'pp10-btn', '›');
  var exitB = el('button', 'pp10-btn', '×');
  prevB.type = nextB.type = exitB.type = 'button';
  PHASES.forEach(function (p, i) { var b = el('button'); b.type = 'button'; b.title = isEN() ? p.en : p.ar; b.addEventListener('click', function () { goTo(firstOfPhase(i)); }); dots.appendChild(b); });
  hud.appendChild(phaseEl); hud.appendChild(clockEl); hud.appendChild(leftEl); hud.appendChild(countEl); hud.appendChild(dots); hud.appendChild(prevB); hud.appendChild(nextB); hud.appendChild(exitB);
  var bar = el('div', 'pp10-bar'); bar.appendChild(el('i'));

  function firstOfPhase(p) { for (var i = 0; i < SLIDES.length; i++) if (SLIDES[i].phase === p) return i; return 0; }

  function paintIntro() {
    intro.querySelector('.q').textContent = t('q');
    intro.querySelector('.n').textContent = t('n');
  }

  function show(i) {
    idx = Math.max(0, Math.min(SLIDES.length - 1, i));
    var s = SLIDES[idx];
    if (active) { active.classList.remove('pp10-active'); }
    if (s.id === '__intro') { paintIntro(); active = intro; }
    else {
      var sec = document.getElementById(s.id);
      if (!sec) { return show(idx + 1); }
      sec.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('visible'); });
      active = sec;
    }
    active.classList.add('pp10-active');
    active.scrollTop = 0;
    slideStartedAt = (Date.now() - startedAt) / 1000;
    prevB.textContent = t('prev'); nextB.textContent = t('next'); exitB.textContent = t('exit');
    tick();
  }

  function tick() {
    var elapsed = startedAt ? (Date.now() - startedAt) / 1000 : 0;
    var s = SLIDES[idx];
    var p = PHASES[s.phase];
    phaseEl.textContent = (isEN() ? p.en : p.ar);
    clockEl.textContent = fmt(elapsed) + ' / 10:00';
    var remain = s.sec - (elapsed - slideStartedAt);
    leftEl.textContent = (remain >= 0 ? t('left') + ' ' + fmt(remain) : t('over') + ' ' + fmt(-remain));
    leftEl.classList.toggle('is-over', remain < 0);
    countEl.textContent = (idx + 1) + ' ' + t('of') + ' ' + SLIDES.length;
    Array.prototype.forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === s.phase); });
    bar.firstChild.style.width = Math.min(100, (elapsed / TOTAL) * 100) + '%';
  }

  function open() {
    document.body.classList.add('pp10-on');
    document.body.appendChild(hud); document.body.appendChild(bar);
    if (!intro.parentNode) document.body.appendChild(intro);
    startedAt = Date.now();
    show(0);
    if (timer) clearInterval(timer);
    timer = setInterval(tick, 250);
  }
  function close() {
    document.body.classList.remove('pp10-on');
    if (active) active.classList.remove('pp10-active');
    if (hud.parentNode) hud.parentNode.removeChild(hud);
    if (bar.parentNode) bar.parentNode.removeChild(bar);
    if (timer) { clearInterval(timer); timer = null; }
  }
  function goTo(i) { if (i >= SLIDES.length) { close(); return; } show(i); }

  prevB.addEventListener('click', function () { goTo(idx - 1); });
  nextB.addEventListener('click', function () { goTo(idx + 1); });
  exitB.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('pp10-on')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); goTo(idx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(idx - 1); }
    else if (e.key === 'Escape') { close(); }
  });

  function addButton() {
    if (document.querySelector('.pp10-open')) return;
    var host = document.querySelector('.present-btn');
    var b = el('button', 'pp10-open present-btn', t('open'));
    b.type = 'button';
    b.addEventListener('click', open);
    if (host && host.parentNode) host.parentNode.insertBefore(b, host.nextSibling);
    else { var c = document.querySelector('.closing-actions'); if (c) c.appendChild(b); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
  new MutationObserver(function () { addButton(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (/[?&]deck=1/.test(location.search)) { setTimeout(open, 800); }
  window.MF10 = { open: open, close: close };
})();
