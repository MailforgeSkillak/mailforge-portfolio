/* MailForge presentation mode.
   Walks the page's own sections in the reference order: the intro first, then the
   opening question, then the five stages. No separate slide copy, so nothing is
   duplicated. The 10-minute plan is the internal pacing only; no clock is shown. */
(function () {
  'use strict';
  var SLIDES = [
    { id: '__hero', phase: 0 },
    { id: 'problem-deep', phase: 0 },
    { id: 'market', phase: 0 },
    { id: 'audience', phase: 0 },
    { id: 'solution', phase: 1 },
    { id: 'platform', phase: 1 },
    { id: 'product-tour', phase: 1 },
    { id: 'catalog', phase: 1 },
    { id: 'templates', phase: 1 },
    { id: 'blueprints', phase: 1 },
    { id: 'sending-lifecycle', phase: 1 },
    { id: 'smart-followups', phase: 1 },
    { id: 'ai', phase: 2 },
    { id: 'ai-details', phase: 2 },
    { id: 'competition', phase: 3 },
    { id: 'positioning', phase: 3 },
    { id: '__plans', phase: 4 },
    { id: 'business-model', phase: 4 },
    { id: 'economics', phase: 4 },
    { id: '__projections', phase: 4 },
    { id: 'roadmap', phase: 4 },
    { id: 'expansion', phase: 4 },
    { id: 'story', phase: 4 },
    { id: 'faq', phase: 4 },
    { id: 'closing', phase: 4 }
  ];
  var PHASES = [
    { ar: 'المشكلة والسوق', en: 'Problem and market' },
    { ar: 'الحل والمنتج', en: 'Solution and product' },
    { ar: 'الذكاء والتقنية', en: 'AI and technology' },
    { ar: 'المنافسة والأدلة', en: 'Competition and evidence' },
    { ar: 'البزنس والطلب', en: 'Business and the ask' }
  ];
  var L = {
    ar: { open: 'وضع العرض', exit: 'خروج', prev: 'السابق', next: 'التالي', of: 'من',
          q: 'لو MailForge اختفت بكرة، المشكلة اللي هتفضل للوكالة هي هي.',
          n: 'سوق واحد برقم واحد: 3.858 مليون منشأة في مصر، و89% منها أقل من 5 مشتغلين.' },
    en: { open: 'Presentation mode', exit: 'Exit', prev: 'Back', next: 'Next', of: 'of',
          q: 'If MailForge disappeared tomorrow, the agency is left with the same problem.',
          n: 'One market, one number: 3.858M establishments in Egypt, 89% of them with fewer than 5 employees.' }
  };
  var isEN = function () { return (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0; };
  var t = function (k) { return (isEN() ? L.en : L.ar)[k]; };

  var idx = 0, active = null, openBtn = null, splash = null, splashDone = false, cineStop = null, fsOwned = false;
  var fsPending = false, openedAt = 0, LAST_KEY = 'mf_pp10_last';
  var plansSlide = null;
  var projSlide = null;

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
      '</div>' +
      '<button class="pp10-skip" type="button"></button>';
    return splash;
  }

  function stopCine() { try { if (cineStop) cineStop(); } catch (err) {} cineStop = null; }
  function endSplash() {
    if (splashDone) return;
    splashDone = true;
    stopCine();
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
    cineStop = (typeof started === 'function') ? started : null;
    if (!started) { sp.classList.add('fin'); setTimeout(endSplash, 2000); }
    var skipB = sp.querySelector('.pp10-skip');
    if (skipB) {
      skipB.textContent = isEN() ? 'Skip intro \u23ED' : '\u062A\u062E\u0637\u064A \u0627\u0644\u0645\u0642\u062F\u0645\u0629 \u23ED';
      skipB.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); endSplash(); });
    }
    sp.addEventListener('click', splashClick);
    document.addEventListener('keydown', splashKey, true);
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var intro = el('div', 'pp10-intro');
  intro.innerHTML = '<div class="pp10-intro-in"><p class="q"></p><p class="n"></p></div>';

  var hud = el('div', 'pp10-hud');
  var brandHeader = el('div', 'pp10-brand-header');
  brandHeader.setAttribute('role', 'img');
  brandHeader.setAttribute('aria-label', 'SAMSUNG, Together for Tomorrow! Enabling People');
  brandHeader.innerHTML = '<img class="pp10-brand-lockup" src="assets/samsung-lockup-exact.png?v=20261208-63" alt="" width=2429 height=140>';
  var phaseEl = el('div', 'pp10-phase');
  var countEl = el('div', 'pp10-count');
  var timerEl = el('div', 'pp10-timer', '00:00');
  timerEl.style.cssText = 'color:#fff;font:600 12px var(--latin);font-variant-numeric:tabular-nums;white-space:nowrap;min-width:42px;text-align:center';
  var timerId = null, timerStart = 0;
  function timerTick() {
    var s = Math.floor((Date.now() - timerStart) / 1000);
    if (s < 0) s = 0;
    var mm = String(Math.floor(s / 60)); if (mm.length < 2) mm = '0' + mm;
    var ss = String(s % 60); if (ss.length < 2) ss = '0' + ss;
    timerEl.textContent = mm + ':' + ss;
  }
  var dots = el('div', 'pp10-dots');
  var prevB = el('button', 'pp10-btn', '‹');
  var nextB = el('button', 'pp10-btn', '›');
  var exitB = el('button', 'pp10-btn', '×');
  prevB.type = nextB.type = exitB.type = 'button';
  var ctaB = el('a', 'pp10-cta');
  ctaB.href = 'https://mailforge-skillak.com';
  ctaB.target = '_blank';
  ctaB.rel = 'noopener noreferrer';
  ctaB.style.webkitTextFillColor = '#fff';
  ctaB.style.textFillColor = '#fff';
  ctaB.textContent = isEN() ? 'Try the platform now' : '\u062C\u0631\u0651\u0628 \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0622\u0646';
  PHASES.forEach(function (p, i) { var b = el('button'); b.type = 'button'; b.title = isEN() ? p.en : p.ar; b.addEventListener('click', function () { goTo(firstOfPhase(i)); }); dots.appendChild(b); });
  var hudControls = el('div', 'pp10-controls');
  var hudNav = el('div', 'pp10-nav');
  var hudInfo = el('div', 'pp10-info');
  hudNav.appendChild(prevB); hudNav.appendChild(nextB); hudNav.appendChild(exitB);
  hudInfo.appendChild(phaseEl); hudInfo.appendChild(countEl); hudInfo.appendChild(timerEl); hudInfo.appendChild(dots);
  hudControls.appendChild(hudNav); hudControls.appendChild(hudInfo);
  hud.appendChild(hudControls);
  hud.appendChild(brandHeader);
  var ctaWrap = el('div', 'pp10-cta-wrap');
  ctaWrap.style.cssText = 'display:inline-flex;margin-inline-start:18px;vertical-align:middle;position:relative;z-index:3';
  ctaWrap.appendChild(ctaB);

  function firstOfPhase(p) { for (var i = 0; i < SLIDES.length; i++) if (SLIDES[i].phase === p) return i; return 0; }

  function paintIntro() {
    intro.querySelector('.q').textContent = t('q');
    intro.querySelector('.n').textContent = t('n');
  }

  function resolve(s) {
    if (s.id === '__plans') return plansSlide;
    if (s.id === '__projections') return projSlide;
    if (s.id === '__intro') return intro;
    if (s.id === '__hero') return document.querySelector('.hero');
    return document.getElementById(s.id);
  }

  function show(i) {
    idx = Math.max(0, Math.min(SLIDES.length - 1, i));
    saveIdx();
    var s = SLIDES[idx];
    var target = resolve(s);
    if (!target) { if (idx < SLIDES.length - 1) return show(idx + 1); return; }
    if (active) active.classList.remove('pp10-active');
    if (window.__mfPresSlide) window.__mfPresSlide(-1, SLIDES.length);
    if (s.id === '__intro') paintIntro();
    else target.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('visible'); });
    if (s.id === 'audience') { var audienceTab = target.querySelector('.audience-tab.active'); if (audienceTab) audienceTab.click(); }
    active = target;
    active.classList.add('pp10-active');
    if (ctaWrap.parentNode) ctaWrap.parentNode.removeChild(ctaWrap);
    if (s.id === 'product-tour') {
      var h2 = target.querySelector('.section-head h2') || target.querySelector('h2');
      if (h2) h2.appendChild(ctaWrap);
      else { var head = target.querySelector('.section-head'); if (head) head.appendChild(ctaWrap); else target.insertBefore(ctaWrap, target.firstChild); }
    }
    if (window.__mfPresSlide) window.__mfPresSlide(idx, SLIDES.length);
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
    ctaB.textContent = isEN() ? 'Try the platform now' : '\u062C\u0631\u0651\u0628 \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0622\u0646';
  }


  function slideNode(sl) {
    if (sl.id === '__plans') return plansSlide;
    if (sl.id === '__projections') return projSlide;
    if (sl.id.charAt(0) === '_') return null;
    return document.getElementById(sl.id);
  }
  function renumber() {
    SLIDES.forEach(function (sl, i) {
      var sec = slideNode(sl);
      if (!sec) return;
      var eb = sec.querySelector('.eyebrow');
      if (!eb) return;
      if (eb.dataset.orig == null) eb.dataset.orig = eb.textContent;
      var rest = eb.dataset.orig.replace(/^\s*\d+\s*\/\s*/, '');
      var n = (i + 1) < 10 ? '0' + (i + 1) : '' + (i + 1);
      eb.textContent = n + ' / ' + rest;
    });
  }
  function restoreNumbers() {
    SLIDES.forEach(function (sl) {
      var sec = slideNode(sl);
      if (!sec) return;
      var eb = sec.querySelector('.eyebrow');
      if (eb && eb.dataset.orig != null) eb.textContent = eb.dataset.orig;
    });
  }

  var PLANS_STYLE = '<style>' +
    '#mf-plans-slide.pp10-active{padding-top:106px;padding-bottom:10px;min-height:0;box-sizing:border-box}' +
    '#mf-plans-slide .plans-wrap{max-width:1160px;margin-inline:auto}' +
    '#mf-plans-slide .plans-head{max-width:920px;margin-bottom:2px}' +
    '#mf-plans-slide .plans-head .eyebrow{font-size:10px;margin-bottom:2px}' +
    '#mf-plans-slide .plans-head h2{font-size:20px;line-height:1.16;margin:0 0 3px}' +
    '#mf-plans-slide .plans-head p{font-size:10px;line-height:1.4;margin:0}' +
    '#mf-plans-slide .plans-kinds{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 5px}' +
    '#mf-plans-slide .plans-kind{display:inline-flex;align-items:center;padding:4px 10px;border-radius:999px;font:700 9.5px var(--latin);border:1px solid rgba(145,177,229,.26);color:#9fb4d2;background:rgba(145,177,229,.06)}' +
    '#mf-plans-slide .plans-kind.on{border-color:rgba(111,176,255,.66);background:rgba(37,99,235,.2);color:#eaf2ff}' +
    '#mf-plans-slide .business-cards{margin-bottom:0;gap:5px}' +
    '#mf-plans-slide .business-card{padding:7px 10px;border-radius:12px}' +
    '#mf-plans-slide .business-card .plan-label{font-size:9px;margin-bottom:1px}' +
    '#mf-plans-slide .business-card h3{font-size:15px;line-height:1.2;margin:3px 0 1px}' +
    '#mf-plans-slide .mf-price{margin:5px 0 3px}' +
    '#mf-plans-slide .mf-price strong{font-size:26px;line-height:1;letter-spacing:-.5px}' +
    '#mf-plans-slide .mf-price span{font-size:10px}' +
    '#mf-plans-slide .business-card p{font-size:10px;line-height:1.45;margin:0}' +
    '#mf-plans-slide .business-card ul{margin:5px 0 0;padding:0;list-style:none;font-size:9.5px;line-height:1.5}' +
    '#mf-plans-slide .business-card ul li{display:inline}' +
    '#mf-plans-slide .business-card ul li+li:before{content:" \\00b7 "}' +
    '#mf-plans-slide .plan-tag{margin-top:5px;font-size:9px;padding:2px 7px}' +
    '#mf-plans-slide .plans-sub{font:700 10px var(--latin);color:#8fa6c8;letter-spacing:.6px;margin:3px 0 2px}' +
    '#mf-plans-slide .agency-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}' +
    '#mf-plans-slide .agency-cards .business-card{padding:10px 12px}' +
    '#mf-plans-slide .agency-cards .business-card h3{font-size:13px}' +
    '#mf-plans-slide .agency-cards .mf-price strong{font-size:22px}' +
    '#mf-plans-slide .agency-cards .business-card p{font-size:9.5px;min-height:0}' +
    '#mf-plans-slide .agency-cards .business-card ul{margin:5px 0 0}' +
    '#mf-plans-slide .tpl-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:2px}' +
    '#mf-plans-slide .tpl-card{background:rgba(145,177,229,.05);border:1px solid rgba(145,177,229,.2);border-radius:12px;padding:6px 9px}' +
    '#mf-plans-slide .tpl-card.featured{border-color:rgba(111,176,255,.55);background:rgba(37,99,235,.14)}' +
    '#mf-plans-slide .tpl-card .plan-label{font-size:8.5px;letter-spacing:.5px}' +
    '#mf-plans-slide .tpl-card h3{font-size:12.5px;line-height:1.2;margin:2px 0 0}' +
    '#mf-plans-slide .tpl-price{display:flex;align-items:baseline;gap:4px;margin:3px 0 2px}' +
    '#mf-plans-slide .tpl-price strong{font-size:19px;line-height:1;letter-spacing:-.5px}' +
    '#mf-plans-slide .tpl-price span{font-size:9px;color:#9fb4d2}' +
    '#mf-plans-slide .tpl-card p{font-size:9px;line-height:1.45;margin:0;color:#9fb4d2}' +
    '#mf-plans-slide .plans-streams{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:4px}' +
    '#mf-plans-slide .plans-streams>div{background:rgba(145,177,229,.06);border:1px solid rgba(145,177,229,.18);border-radius:12px;padding:5px 7px}' +
    '#mf-plans-slide .plans-streams b{display:block;font-size:11px;color:#eaf2ff;margin-bottom:3px}' +
    '#mf-plans-slide .plans-streams span{font-size:9.5px;line-height:1.5;color:#9fb4d2}' +
    '@media(max-width:900px){#mf-plans-slide .business-cards,#mf-plans-slide .agency-cards,#mf-plans-slide .tpl-cards,#mf-plans-slide .plans-streams{grid-template-columns:1fr}}' +
    '</style>';

  function planCard(o) {
    return '<article class="business-card' + (o.featured ? ' featured' : '') + '">' +
      '<div class="plan-label">' + o.label + '</div>' +
      (o.flag ? '<div class="featured-flag">' + o.flag + '</div>' : '') +
      '<h3>' + o.title + '</h3>' +
      '<div class="mf-price"><strong>' + o.price + '</strong><span>' + o.unit + '</span></div>' +
      '<p>' + o.line + '</p>' + o.ul +
      (o.tag ? '<span class="plan-tag">' + o.tag + '</span>' : '') +
      '</article>';
  }

  var PROJ_STYLE = '<style>' +
    '#mf-projections-slide.pp10-active{display:flex!important;flex-direction:column;justify-content:center;padding-top:96px;padding-bottom:24px;min-height:0;box-sizing:border-box}' +
    '#mf-projections-slide .proj-wrap{max-width:1420px;width:100%;margin-inline:auto}' +
    '#mf-projections-slide .section-head{margin-bottom:22px}' +
    '#mf-projections-slide .section-head .eyebrow{font-size:11px;margin-bottom:6px}' +
    '#mf-projections-slide .section-head h2{font-size:34px;line-height:1.2;margin:0 0 8px}' +
    '#mf-projections-slide .section-head p{font-size:13.5px;line-height:1.6;margin:0;color:#a9bbd6}' +
    '#mf-projections-slide .proj-card{border:1px solid rgba(145,177,229,.2);border-radius:18px;background:rgba(13,25,45,.72);padding:22px 28px 24px}' +
    '#mf-projections-slide .econ-table{margin:0}' +
    '#mf-projections-slide .econ-table table{width:100%;border-collapse:collapse;font-size:19px}' +
    '#mf-projections-slide .econ-table th,#mf-projections-slide .econ-table td{padding:17px 14px;text-align:start;border-bottom:1px solid rgba(145,177,229,.14);color:#c3d3ea}' +
    '#mf-projections-slide .econ-table th{font-size:12px;letter-spacing:.05em;color:#8fa6c8;text-transform:uppercase;padding-bottom:10px}' +
    '#mf-projections-slide .econ-table tbody tr:last-child td{border-bottom:0}' +
    '#mf-projections-slide .econ-ask{margin:14px 0 0;font-size:15px;color:#eaf2ff}' +
    '</style>';

  function buildProjections() {
    var en = isEN();
    var head = [
      en ? 'Year' : 'السنة', en ? 'Workspaces' : 'المساحات', en ? 'Revenue' : 'الإيراد',
      en ? 'Cost' : 'التكلفة', en ? 'Profit and margin' : 'الربح والهامش',
      en ? 'Months covering fixed' : 'شهور تغطية الثابتة'
    ];
    var rows = [
      [en ? 'First' : 'الأولى', '20', '48,000', '10,800', '37,200 · 77.5%', '1.7'],
      [en ? 'Second' : 'التانية', '50', '120,000', '18,600', '101,400 · 84.5%', '0.7'],
      [en ? 'Third' : 'التالتة', '100', '240,000', '31,260', '208,740 · 87%', '0.4']
    ];
    var s = el('section', 'section deep-section');
    s.id = 'mf-projections-slide';
    s.innerHTML = PROJ_STYLE +
      '<div class="proj-wrap">' +
        '<div class="section-head reveal">' +
          '<span class="eyebrow">' + (en ? 'Unit economics · projections' : 'اقتصاد الوحدة · التوقعات') + '</span>' +
          '<h2>' + (en ? 'Three years, <span>one row each.</span>' : 'توقعات 3 سنين، <span>سنة في كل صف.</span>') + '</h2>' +
          '<p>' + (en ? 'The same table as the unit-economics section, with the same numbers and nothing added.'
                      : 'نفس جدول قسم اقتصاد الوحدة، بنفس الأرقام ومن غير أي رقم مضاف.') + '</p>' +
        '</div>' +
        '<div class="proj-card reveal"><div class="econ-table">' +
          '<table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead>' +
          '<tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
          '<p class="econ-ask"><b>' + (en ? 'The ask:' : 'الطلب:') + '</b> <span>' +
            (en ? '30,000 EGP over 12 months.' : '30,000 جنيه في 12 شهر.') + '</span></p>' +
        '</div></div>' +
      '</div>';
    return s;
  }

  function buildPlans() {
    var en = isEN();
    var ul = '<ul><li>' + (en ? 'EGP only, paid manually by transfer' : 'الدفع بالجنيه فقط، يدويًا بالتحويل') +
             '</li><li>' + (en ? 'Payment confirmed by admin' : 'تأكيد الدفع من الإدارة') + '</li></ul>';
    var agencyUl = '<ul><li>' + (en ? 'A separate workspace for each client' : 'مساحة منفصلة لكل عميل') +
             '</li><li>' + (en ? 'Each workspace has its own daily sending allowance' : 'لكل مساحة حد إرسال يومي مستقل') + '</li></ul>';
    var plans = [
      { label: en ? '01 / Monthly' : '01 / شهري', title: en ? 'Monthly' : 'شهري', price: '200', unit: en ? 'EGP' : 'ج.م',
        line: en ? '200 EGP a month, no long commitment' : '200 ج.م شهريًا، بلا التزام طويل',
        tag: en ? 'To start with one workspace' : 'للبدء بمساحة عمل واحدة' },
      { label: en ? '02 / 6 months' : '02 / 6 شهور', title: en ? '6 months' : '6 شهور', price: '1,080', unit: en ? 'EGP' : 'ج.م',
        line: en ? '180 EGP a month, 10% off' : '180 ج.م شهريًا، خصم 10%',
        tag: en ? '1,080 EGP total' : 'إجمالي 1,080 ج.م' },
      { featured: true, flag: en ? 'Best value' : 'الأوفر', label: en ? '03 / 12 months' : '03 / 12 شهرًا',
        title: en ? 'Full year' : 'سنة كاملة', price: '1,920', unit: en ? 'EGP' : 'ج.م',
        line: en ? '160 EGP a month, 20% off' : '160 ج.م شهريًا، خصم 20%',
        tag: en ? '1,920 EGP total' : 'إجمالي 1,920 ج.م' }
    ];
    var agency = [
      { label: en ? 'Agencies · 3 workspaces' : 'وكالات · 3 مساحات', title: en ? '3 workspaces' : '3 مساحات عمل', price: '500',
        line: en ? 'Or 4,800 EGP a year = 400 EGP a month' : 'أو 4,800 ج.م لمدة 12 شهرًا = 400 ج.م شهريًا' },
      { label: en ? 'Agencies · 5 workspaces' : 'وكالات · 5 مساحات', title: en ? '5 workspaces' : '5 مساحات عمل', price: '750',
        line: en ? 'Or 7,200 EGP a year = 600 EGP a month' : 'أو 7,200 ج.م لمدة 12 شهرًا = 600 ج.م شهريًا' },
      { label: en ? 'Agencies · 10 workspaces' : 'وكالات · 10 مساحات', title: en ? '10 workspaces' : '10 مساحات عمل', price: '1,300',
        line: en ? 'Or 12,480 EGP a year = 1,040 EGP a month' : 'أو 12,480 ج.م لمدة 12 شهرًا = 1,040 ج.م شهريًا' }
    ];
    var tpl = [
      { label: 'B2B ESSENTIALS', title: en ? 'B2B Essentials Bundle' : 'حزمة الشركات الأساسية', price: '199',
        line: en ? '10 designs. Each design in Arabic and English, editable inside MailForge, with downloadable files.' : '10 تصميمات. كل تصميم بالعربية والإنجليزية، قابل للتعديل داخل MailForge مع ملفات للتحميل.' },
      { featured: true, label: 'B2B PRO · MOST CHOSEN', title: en ? 'B2B Pro Templates Suite' : 'حزمة الشركات الاحترافية', price: '399',
        line: en ? '25 designs. Each design in Arabic and English, editable inside MailForge, with downloadable files.' : '25 تصميمًا. كل تصميم بالعربية والإنجليزية، قابل للتعديل داخل MailForge مع ملفات للتحميل.' },
      { label: en ? 'B2B ENTERPRISE & SEQUENCES' : 'B2B ENTERPRISE & SEQUENCES', title: en ? 'B2B Enterprise & Sequences Mega Pack' : 'الحزمة الشاملة وسلاسل المتابعة', price: '699',
        line: en ? '60 designs + 20 ready follow-up series emails. Each design in Arabic and English, editable inside MailForge, with downloadable files.' : '60 تصميمًا + 20 رسالة جاهزة لسلاسل المتابعة. كل تصميم بالعربية والإنجليزية، قابل للتعديل داخل MailForge مع ملفات للتحميل.' }
    ];
    var s = el('section', 'section deep-section');
    s.id = 'mf-plans-slide';
    s.innerHTML = PLANS_STYLE +
      '<div class="plans-wrap">' +
        '<div class="section-head plans-head reveal"><div class="eyebrow">REVENUE · SUBSCRIPTIONS + TEMPLATE PACKS</div>' +
          '<h2>' + (en ? 'A subscription is recurring, <span>template packs are one-time.</span>'
                       : 'الاشتراك باقة متكررة، <span>والقوالب دفعة واحدة.</span>') + '</h2>' +
          '<p>' + (en ? 'Paid subscription plans in Egyptian pounds, paid manually with admin confirmation, and a template store inside the platform selling packs once for 199 / 399 / 699 EGP. Sold to companies, agencies and training centers, each client in a separate workspace.'
                      : 'باقات اشتراك مدفوعة بالجنيه المصري، والدفع يدوي بتأكيد من الإدارة، ومتجر القوالب داخل المنصة يبيع حزمًا دفعة واحدة بـ199 / 399 / 699 ج.م. تُباع للشركات والوكالات ومراكز التدريب، ولكل عميل مساحة عمل منفصلة.') + '</p>' +
        '</div>' +
        '<div class="plans-kinds reveal">' +
          '<span class="plans-kind on">' + (en ? 'Recurring · subscription plans' : 'اشتراك متكرر · الباقات') + '</span>' +
          '<span class="plans-kind">' + (en ? 'One-time · template packs' : 'دفعة واحدة · حزم القوالب') + '</span>' +
        '</div>' +
        '<div class="business-cards reveal">' + plans.map(function (o) { o.ul = ul; return planCard(o); }).join('') + '</div>' +
        '<p class="plans-sub reveal">' + (en ? 'Multiple workspaces for agencies' : 'مساحات عمل متعددة للوكالات') + '</p>' +
        '<div class="agency-cards reveal">' + agency.map(function (o) {
          return planCard({ label: o.label, title: o.title, price: o.price, unit: en ? 'EGP / month' : 'ج.م / شهر', line: o.line, ul: agencyUl });
        }).join('') + '</div>' +
        '<p class="plans-sub reveal">' + (en ? 'Template store inside the platform · one-time' : 'متجر القوالب داخل المنصة · دفعة واحدة') + '</p>' +
        '<div class="tpl-cards reveal" id="tpl-packs">' + tpl.map(function (o) {
          return '<article class="tpl-card' + (o.featured ? ' featured' : '') + '">' +
            '<div class="plan-label">' + o.label + '</div>' +
            '<h3>' + o.title + '</h3>' +
            '<div class="tpl-price"><strong>' + o.price + '</strong><span>' + (en ? 'EGP · one-time' : 'ج.م · دفعة واحدة') + '</span></div>' +
            '<p>' + o.line + '</p></article>';
        }).join('') + '</div>' +
        '<div class="plans-streams reveal">' +
          '<div><b>' + (en ? 'Platform subscriptions' : 'اشتراكات المنصة') + '</b><span>' +
            (en ? 'Listed: 200 / 1,080 / 1,920 EGP, and 500 / 750 / 1,300 EGP a month for agencies'
                : 'معروضة: 200 / 1,080 / 1,920 ج.م، وللوكالات 500 / 750 / 1,300 ج.م شهريًا') + '</span></div>' +
          '<div><b>' + (en ? 'Template packs' : 'حزم القوالب') + '</b><span>' +
            (en ? '199 / 399 / 699 EGP, one-time' : '199 / 399 / 699 ج.م، دفعة واحدة') + '</span></div>' +
          '<div><b>' + (en ? 'Payment method' : 'طريقة الدفع') + '</b><span>' +
            (en ? 'Manual: InstaPay, Fawry, Orange Cash, Banque Misr' : 'يدوي: إنستاباي، فوري، أورانج كاش، بنك مصر') + '</span></div>' +
        '</div>' +
      '</div>';
    return s;
  }

  function fauxFs() { document.body.classList.add('pp10-faux'); }
  function enterFullscreen() {
    try {
      var root = document.documentElement;
      if (document.fullscreenElement) return;
      if (!root.requestFullscreen) { fauxFs(); return; }
      fsPending = true;
      var p = root.requestFullscreen({ navigationUI: 'hide' });
      if (p && p.then) p.then(function () { fsPending = false; }, function () { fsPending = false; fauxFs(); });
      else fsPending = false;
    } catch (err) { fsPending = false; fauxFs(); }
  }
  function saveIdx() { try { localStorage.setItem(LAST_KEY, String(idx)); } catch (err) {} }
  function lastIdx() { try { var v = parseInt(localStorage.getItem(LAST_KEY), 10); return (isFinite(v) && v > 0) ? v : 0; } catch (err) { return 0; } }
  function open() {
    document.body.classList.add('pp10-on');
    document.body.classList.remove('pp10-faux');
    openedAt = Date.now();
    fsOwned = false;
    fsPending = false;
    enterFullscreen();
    if (openBtn) openBtn.style.display = 'none';
    document.body.appendChild(hud);
    if (!intro.parentNode) document.body.appendChild(intro);
    timerStart = Date.now(); timerEl.textContent = '00:00';
    if (timerId) clearInterval(timerId);
    timerId = setInterval(timerTick, 1000);
    if (!plansSlide) plansSlide = buildPlans();
    if (!plansSlide.parentNode) document.body.appendChild(plansSlide);
    if (!projSlide) projSlide = buildProjections();
    if (!projSlide.parentNode) document.body.appendChild(projSlide);
    renumber();
    var resume = lastIdx();
    if (resume) { splashDone = true; stopCine(); show(resume); }
    else { idx = 0; paint(); playSplash(); }
  }
  function close() {
    document.body.classList.remove('pp10-on');
    document.body.classList.remove('pp10-faux');
    if (document.fullscreenElement) { try { document.exitFullscreen().catch(function () {}); } catch (err) {} }
    if (openBtn) openBtn.style.display = '';
    if (active) active.classList.remove('pp10-active');
    if (ctaWrap.parentNode) ctaWrap.parentNode.removeChild(ctaWrap);
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (hud.parentNode) hud.parentNode.removeChild(hud);
    if (plansSlide && plansSlide.parentNode) plansSlide.parentNode.removeChild(plansSlide);
    if (projSlide && projSlide.parentNode) projSlide.parentNode.removeChild(projSlide);
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    splashDone = true;
    stopCine();
    document.removeEventListener('keydown', splashKey, true);
    restoreNumbers();
    active = null;
  }
  function goTo(i) { if (i >= SLIDES.length) { close(); return; } if (i < 0) i = 0; show(i); }

  // leaving fullscreen (Esc or the browser's own control) closes the deck instead of leaving a half state,
  // but a fullscreen event left over from the previous exit must never close a deck that just opened
  document.addEventListener('fullscreenchange', function () {
    if (document.fullscreenElement) { fsOwned = true; fsPending = false; return; }
    if (fsPending) return;
    if (!document.body.classList.contains('pp10-on')) { fsOwned = false; return; }
    if (Date.now() - openedAt < 1200) return;
    if (fsOwned) { fsOwned = false; close(); }
  });
  document.addEventListener('fullscreenerror', function () { fsPending = false; fauxFs(); });
  // a click inside the deck is a fresh gesture: if fullscreen did not take on open, take it now
  document.addEventListener('pointerdown', function () {
    if (!document.body.classList.contains('pp10-on')) return;
    if (document.fullscreenElement || fsPending) return;
    if (Date.now() - openedAt < 400) return;
    enterFullscreen();
  }, true);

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
