// MailForge portfolio interactive layer. Self-contained: tags notes, injects the walkthrough, adds effects, presentation mode and admin controls.
window.MF_NOTE_SELECTOR = '.ai-honesty,.business-caveat,.catalog-footnote,.console-note,.focus-note,.mf-note,.position-footnote,.sending-caveat,.sending-note';
window.mfTagNotes = root => { let i = 0; [...root.querySelectorAll(window.MF_NOTE_SELECTOR)].forEach(n => { i += 1; n.dataset.note = 'n' + String(i).padStart(2, '0'); }); return i; };
(() => {
  const main = document.querySelector('main');
  if (!main) return;
  window.mfTagNotes(document);
  if (!document.getElementById('experience')) {
    const html = "    <!-- INTERACTIVE EXPERIENCE -->\n    <section class=\"section experience-section\" id=\"experience\" data-present-title=\"\u062c\u0631\u0651\u0628 \u0627\u0644\u0641\u0643\u0631\u0629\">\n      <div class=\"section-head center reveal\">\n        <div class=\"eyebrow\">Interactive Walkthrough</div>\n        <h2>\u0634\u0627\u0647\u062f \u0631\u062d\u0644\u0629 \u0627\u0644\u062d\u0645\u0644\u0629 \u062e\u0637\u0648\u0629 \u0628\u062e\u0637\u0648\u0629</h2>\n        <p>\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u0645\u0631\u062d\u0644\u0629 \u0644\u062a\u0631\u0649 \u0643\u064a\u0641 \u062a\u062a\u062d\u0631\u0643 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062f\u0627\u062e\u0644 MailForge. \u0627\u0644\u0639\u0631\u0636 \u062a\u0648\u0636\u064a\u062d\u064a \u0628\u0628\u064a\u0627\u0646\u0627\u062a \u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0648\u0644\u064a\u0633 \u0646\u062a\u064a\u062c\u0629 \u062a\u0634\u063a\u064a\u0644 \u062d\u064a.</p>\n      </div>\n      <div class=\"xp-shell reveal\">\n        <div class=\"xp-steps\" role=\"tablist\" aria-label=\"\u0645\u0631\u0627\u062d\u0644 \u0627\u0644\u062d\u0645\u0644\u0629\">\n          <button class=\"xp-step active\" role=\"tab\" data-xp=\"0\"><i>01</i><b>\u0627\u0633\u062a\u064a\u0631\u0627\u062f \u0627\u0644\u062c\u0645\u0647\u0648\u0631</b><small>Sheets \u00b7 CSV \u00b7 Word</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"1\"><i>02</i><b>\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0631\u0633\u0627\u0644\u0629</b><small>\u0642\u0648\u0627\u0644\u0628 \u0639\u0631\u0628\u064a\u0629 / \u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"2\"><i>03</i><b>\u0641\u062d\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629</b><small>\u062f\u0631\u062c\u0629 \u0645\u0646 100</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"3\"><i>04</i><b>\u0627\u0644\u062c\u062f\u0648\u0644\u0629 \u0648\u0627\u0644\u0625\u0631\u0633\u0627\u0644</b><small>Gmail \u00b7 Outlook</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"4\"><i>05</i><b>\u0627\u0644\u062a\u062a\u0628\u0639 \u0648\u0627\u0644\u062a\u062d\u0633\u064a\u0646</b><small>\u0641\u062a\u062d \u00b7 \u0646\u0642\u0631 \u00b7 \u0627\u0631\u062a\u062f\u0627\u062f</small></button>\n        </div>\n        <div class=\"xp-stage\">\n          <div class=\"xp-chrome\"><span class=\"window-dots\"><b></b><b></b><b></b></span><span class=\"xp-url\">mailforge-skillak.com</span><span class=\"live-pill\">Demo</span></div>\n          <div class=\"xp-pane active\" data-pane=\"0\">\n            <h3>\u0627\u0633\u062a\u064a\u0631\u0627\u062f \u062c\u0647\u0627\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u062f\u0648\u0646 \u062a\u0643\u0631\u0627\u0631</h3>\n            <div class=\"xp-drop\" id=\"xpDrop\"><span>\u2b06</span> \u0623\u0633\u0642\u0637 \u0645\u0644\u0641 CSV \u0623\u0648 \u0631\u0627\u0628\u0637 Google Sheet <button type=\"button\" class=\"btn btn-ghost xp-run\" data-run=\"import\">\u0634\u063a\u0651\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f</button></div>\n            <div class=\"xp-rows\" id=\"xpRows\"></div>\n            <p class=\"xp-cap\">\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0628\u0631\u064a\u062f \u0647\u0646\u0627 \u0623\u0645\u062b\u0644\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629. \u062a\u064f\u062d\u0641\u0638 \u0627\u0644\u0623\u0635\u0641\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\u0649 \u0641\u064a \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0648\u0644\u0627 \u062a\u064f\u0636\u0627\u0641 \u062c\u0647\u0629 \u0627\u062a\u0635\u0627\u0644 \u0645\u0643\u0631\u0631\u0629.</p>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"1\">\n            <h3>\u0627\u062e\u062a\u0631 \u0642\u0627\u0644\u0628\u064b\u0627 \u0648\u0639\u062f\u0651\u0644\u0647</h3>\n            <div class=\"xp-templates\" id=\"xpTemplates\">\n              <button type=\"button\" class=\"xp-tpl active\" data-tpl=\"welcome\"><span class=\"t-a\"></span><b>\u062a\u0631\u062d\u064a\u0628</b></button>\n              <button type=\"button\" class=\"xp-tpl\" data-tpl=\"offer\"><span class=\"t-b\"></span><b>\u0639\u0631\u0636</b></button>\n              <button type=\"button\" class=\"xp-tpl\" data-tpl=\"news\"><span class=\"t-c\"></span><b>\u0646\u0634\u0631\u0629</b></button>\n            </div>\n            <div class=\"xp-mail\" id=\"xpMail\"><div class=\"xp-mail-bar\" id=\"xpMailBar\"></div><b id=\"xpMailTitle\">\u0623\u0647\u0644\u0627\u064b \u0628\u0643 \u0641\u064a \u0639\u0627\u0626\u0644\u062a\u0646\u0627</b><p id=\"xpMailBody\">\u0631\u0633\u0627\u0644\u0629 \u062a\u0631\u062d\u064a\u0628 \u0642\u0635\u064a\u0631\u0629 \u062a\u0639\u0631\u0651\u0641 \u0628\u062e\u062f\u0645\u0627\u062a\u0643 \u0648\u062a\u062f\u0639\u0648 \u0627\u0644\u0642\u0627\u0631\u0626 \u0644\u062e\u0637\u0648\u062a\u0647 \u0627\u0644\u0623\u0648\u0644\u0649.</p><span class=\"xp-btn\" id=\"xpMailBtn\">\u0627\u0628\u062f\u0623 \u0627\u0644\u0622\u0646</span></div>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"2\">\n            <h3>\u0641\u062d\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644</h3>\n            <div class=\"xp-check\">\n              <div class=\"xp-gauge\"><svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"52\" class=\"g-bg\"/><circle cx=\"60\" cy=\"60\" r=\"52\" class=\"g-fg\" id=\"xpGauge\"/></svg><strong id=\"xpScore\">0</strong></div>\n              <ul class=\"xp-list\" id=\"xpList\"><li data-s=\"1\">\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0636\u062d \u0648\u0645\u0646\u0627\u0633\u0628 \u0627\u0644\u0637\u0648\u0644</li><li data-s=\"1\">\u0644\u0627 \u0643\u0644\u0645\u0627\u062a \u0633\u0628\u0627\u0645 \u0638\u0627\u0647\u0631\u0629</li><li data-s=\"1\">\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0633\u0644\u064a\u0645\u0629</li><li data-s=\"0\">\u0623\u0636\u0641 \u0646\u0635\u064b\u0627 \u0628\u062f\u064a\u0644\u064b\u0627 \u0644\u0625\u062d\u062f\u0649 \u0627\u0644\u0635\u0648\u0631</li></ul>\n            </div>\n            <button type=\"button\" class=\"btn btn-ghost xp-run\" data-run=\"check\">\u0623\u0639\u062f \u0627\u0644\u0641\u062d\u0635</button>\n            <p class=\"xp-cap\">\u062f\u0631\u062c\u0629 \u0625\u0631\u0634\u0627\u062f\u064a\u0629 \u0644\u0644\u062a\u062d\u0633\u064a\u0646 \u0648\u0644\u064a\u0633\u062a \u0636\u0645\u0627\u0646\u064b\u0627 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 Inbox.</p>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"3\">\n            <h3>\u062c\u062f\u0648\u0644\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u062f\u0645</h3>\n            <div class=\"xp-schedule\">\n              <label>\u0648\u0642\u062a \u0627\u0644\u0625\u0631\u0633\u0627\u0644<input type=\"range\" min=\"8\" max=\"20\" value=\"10\" id=\"xpTime\"></label>\n              <div class=\"xp-time\"><strong id=\"xpTimeVal\">10:00</strong><span>\u0635\u0628\u0627\u062d\u064b\u0627</span></div>\n              <div class=\"xp-sender\"><button type=\"button\" class=\"xp-chip active\" data-sender=\"Gmail\">Gmail</button><button type=\"button\" class=\"xp-chip\" data-sender=\"Outlook\">Outlook</button></div>\n              <p id=\"xpSchedText\">\u0633\u062a\u064f\u0644\u062a\u0642\u0637 \u0627\u0644\u062d\u0645\u0644\u0629 \u0627\u0644\u0645\u062c\u062f\u0648\u0644\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u062f\u0645 \u062e\u0644\u0627\u0644 \u062d\u0648\u0627\u0644\u064a 5 \u062f\u0642\u0627\u0626\u0642 \u0645\u0646 \u0627\u0644\u0645\u0648\u0639\u062f\u060c \u062d\u062a\u0649 \u0644\u0648 \u0623\u064f\u063a\u0644\u0642\u062a \u0627\u0644\u0645\u0646\u0635\u0629.</p>\n            </div>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"4\">\n            <h3>\u062a\u062a\u0628\u0651\u0639 \u0627\u0644\u0646\u062a\u0627\u0626\u062c</h3>\n            <div class=\"xp-bars\" id=\"xpBars\">\n              <div><span>\u0645\u0631\u0633\u0644\u0629</span><i style=\"--w:100%\"></i><em>100%</em></div>\n              <div><span>\u0645\u0641\u062a\u0648\u062d\u0629</span><i style=\"--w:64%\"></i><em>64%</em></div>\n              <div><span>\u0646\u0642\u0631\u0627\u062a</span><i style=\"--w:28%\"></i><em>28%</em></div>\n              <div><span>\u0645\u0631\u062a\u062f\u0629</span><i style=\"--w:3%\"></i><em>3%</em></div>\n            </div>\n            <p class=\"xp-cap\">\u0623\u0631\u0642\u0627\u0645 \u062a\u0648\u0636\u064a\u062d\u064a\u0629 \u0641\u0642\u0637. \u0625\u0634\u0627\u0631\u0627\u062a \u0627\u0644\u0641\u062a\u062d \u0642\u062f \u062a\u062a\u0623\u062b\u0631 \u0628\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u062a\u0644\u0642\u0627\u0626\u064a \u0648\u062d\u0645\u0627\u064a\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629.</p>\n          </div>\n        </div>\n      </div>\n      <div class=\"how-present reveal\">\n        <div><b>\u0643\u064a\u0641 \u064a\u0639\u0645\u0644 \u0627\u0644\u0639\u0631\u0636\u061f</b><p>\u0627\u0636\u063a\u0637 \u00ab\u0648\u0636\u0639 \u0627\u0644\u0639\u0631\u0636\u00bb \u0644\u062a\u062a\u0646\u0642\u0644 \u0628\u064a\u0646 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0643\u0634\u0631\u0627\u0626\u062d \u0643\u0627\u0645\u0644\u0629 \u0627\u0644\u0634\u0627\u0634\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0627\u0644\u0633\u062d\u0628 \u0639\u0644\u0649 \u0627\u0644\u062c\u0648\u0627\u0644\u060c \u0648\u0645\u0641\u062a\u0627\u062d <kbd>N</kbd> \u0644\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a\u060c \u0648<kbd>Esc</kbd> \u0644\u0644\u062e\u0631\u0648\u062c.</p></div>\n        <button type=\"button\" class=\"btn btn-primary\" data-start-present>\u0627\u0628\u062f\u0623 \u0648\u0636\u0639 \u0627\u0644\u0639\u0631\u0636 \u25b6</button>\n      </div>\n    </section>\n\n";
    const tpl = document.createElement('template'); tpl.innerHTML = html.trim();
    const anchor = document.querySelector('#story'); if (anchor) anchor.before(tpl.content);
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('#experience .reveal').forEach(el => ro.observe(el));
  }
})();
// MailForge portfolio interactive layer: controls (admin), effects, walkthrough, presentation mode.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const CTRL_KEY = 'mailforgePortfolioControls';
  const isTouch = matchMedia('(hover:none)').matches;

  // ---- admin controls (notes, sections, effects) ----
  let controls = { hideAllNotes: false, hiddenNotes: [], hiddenSections: [], animations: true, floatingCta: true, presentButton: true };
  const applyControls = () => {
    document.body.classList.toggle('notes-off', !!controls.hideAllNotes);
    $$('[data-note]').forEach(n => { n.style.display = (controls.hiddenNotes || []).includes(n.dataset.note) ? 'none' : ''; });
    $$('main > section[id]').forEach(s => { s.style.display = (controls.hiddenSections || []).includes(s.id) ? 'none' : ''; });
    document.body.classList.toggle('fx-off', controls.animations === false);
    const cta = $('.mf-float-cta-wrap') || $('.mf-float-cta'); if (cta) cta.style.display = controls.floatingCta === false ? 'none' : '';
    const pb = $('.present-btn'); if (pb) pb.style.display = controls.presentButton === false ? 'none' : '';
    if (Array.isArray(controls.sectionOrder) && controls.sectionOrder.length) {
      const mn = document.querySelector('main'); const secs = [...mn.querySelectorAll(':scope > section[id]')];
      const byId = {}; secs.forEach(s => byId[s.id] = s);
      controls.sectionOrder.forEach(id => { if (byId[id]) { mn.append(byId[id]); delete byId[id]; } });
      Object.values(byId).forEach(s => mn.append(s));
    }
    window.__mfControlsCurrent = controls; window.__mfRebuildLM && window.__mfRebuildLM();
    buildDots();
  };
  window.__mfApplyControls = c => { controls = { ...controls, ...c }; applyControls(); };
  const loadControls = async () => {
    try {
      const r = await fetch('portfolio-content.json', { cache: 'no-store' });
      if (r.ok) { const j = await r.json(); if (j.controls) controls = { ...controls, ...j.controls }; }
    } catch (_) {}
    try { const l = JSON.parse(localStorage.getItem(CTRL_KEY) || 'null'); if (l) controls = { ...controls, ...l }; } catch (_) {}
  };

  // ---- progress bar ----
  const prog = document.createElement('div'); prog.className = 'fx-progress'; prog.innerHTML = '<i></i>'; document.body.prepend(prog);
  const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); prog.firstChild.style.width = (p * 100).toFixed(1) + '%'; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---- spotlight cards + tilt ----
  $$('.mf-card,.ps-card,.cap-card,.playbook-card,.ai-detail-card,.business-card,.competitor-card,.architecture-card,.mf-metric,.problem-card').forEach(c => {
    c.classList.add('fx-spot');
    if (!isTouch) c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  const hc = $('.hero-product-card');
  if (hc && !isTouch) { const hv = hc.parentElement;
    hv.addEventListener('pointermove', e => { const r = hv.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; hc.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`; });
    hv.addEventListener('pointerleave', () => hc.style.transform = ''); }

  // ---- count-up metrics ----
  const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return; const end = +m[1]; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + m[2]; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .6 });
  $$('.mf-metric strong').forEach(s => co.observe(s));

  // ---- side dots ----
  let dots;
  function buildDots() {
    dots?.remove(); dots = document.createElement('nav'); dots.className = 'fx-dots'; dots.setAttribute('aria-label', 'تنقل الأقسام');
    const wanted = new Set([...$$('#mainNav a')].map(a => a.getAttribute('href').slice(1)).concat(['experience', 'closing']));
    const secs = $$('main > section[id]').filter(s => wanted.has(s.id) && s.style.display !== 'none' && !s.classList.contains('lm-hidden') && s.querySelector('h2'));
    secs.forEach(s => { const a = document.createElement('a'); a.href = '#' + s.id; a.innerHTML = `<span>${s.querySelector('h2').textContent.trim().slice(0, 34)}</span>`; a.dataset.t = s.id; dots.append(a); });
    document.body.append(dots);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('a', dots).forEach(a => a.classList.toggle('on', a.dataset.t === e.target.id)); }), { rootMargin: '-40% 0px -50% 0px' });
    secs.forEach(s => io.observe(s));
  }
  window.__mfBuildDots = buildDots;

  // ---- walkthrough ----
  const panes = $$('.xp-pane'), steps = $$('.xp-step');
  let gaugeTimer;
  const runImport = () => { const root = $('#xpRows'); if (!root) return; root.innerHTML = '';
    (document.documentElement.lang === 'en' ? [['Sara Ahmed', 'sara@example.com'], ['Mohamed Ali', 'mohamed@example.com'], ['Nour K.', 'nour@example.com'], ['Duplicate: sara@example.com', 'Skipped']] : [['سارة أحمد', 'sara@example.com'], ['محمد علي', 'mohamed@example.com'], ['Nour K.', 'nour@example.com'], ['مكرر: sara@example.com', 'تم تخطيه']]).forEach((r, i) => setTimeout(() => {
      const d = document.createElement('div'); d.className = 'xp-row'; d.innerHTML = `<span>${r[0]}</span><em>${i === 3 ? r[1] : '✓ ' + r[1]}</em>`; if (i === 3) d.querySelector('em').style.color = '#f5b97a'; root.append(d); }, i * 380)); };
  const runCheck = () => { const g = $('#xpGauge'), sc = $('#xpScore'); if (!g) return; g.style.strokeDashoffset = 327; sc.textContent = 0; $$('#xpList li').forEach(l => l.classList.remove('on'));
    clearInterval(gaugeTimer); setTimeout(() => g.style.strokeDashoffset = 327 * (1 - .86), 60); let n = 0;
    gaugeTimer = setInterval(() => { n += 2; sc.textContent = Math.min(86, n); if (n >= 86) clearInterval(gaugeTimer); }, 22);
    $$('#xpList li').forEach((l, i) => setTimeout(() => l.classList.add('on'), 300 + i * 350)); };
  const show = i => { steps.forEach((s, k) => s.classList.toggle('active', k === i)); panes.forEach((p, k) => p.classList.toggle('active', k === i));
    if (i === 0) runImport(); if (i === 2) runCheck(); };
  steps.forEach((s, i) => s.addEventListener('click', () => show(i)));
  $$('[data-run]').forEach(b => b.addEventListener('click', () => b.dataset.run === 'import' ? runImport() : runCheck()));
  const tpls = { welcome: ['أهلاً بك في عائلتنا', 'رسالة ترحيب قصيرة تعرّف بخدماتك وتدعو القارئ لخطوته الأولى.', 'ابدأ الآن', 'linear-gradient(135deg,#2563eb,#00a6f4)', '#2563eb'],
    offer: ['عرض لفترة محدودة', 'عرض واضح بموعد انتهاء ودعوة مباشرة للإجراء.', 'استفد من العرض', 'linear-gradient(135deg,#fe9a00,#457ef7)', '#fe9a00'],
    news: ['نشرة هذا الشهر', 'ملخص لأهم الأخبار والمقالات في رسالة واحدة منظمة.', 'اقرأ المزيد', 'linear-gradient(135deg,#00bc7d,#2563eb)', '#00bc7d'] };
  const tplsEn = { welcome: ['Welcome to our family', 'A short welcome message that introduces your services and invites the reader to take the first step.', 'Start now'], offer: ['Limited-time offer', 'A clear offer with an end date and a direct call to action.', 'Get the offer'], news: ['This month\'s newsletter', 'A summary of the top news and articles in one organized message.', 'Read more'] };
  $$('.xp-tpl').forEach(t => t.addEventListener('click', () => { $$('.xp-tpl').forEach(x => x.classList.toggle('active', x === t)); const d = document.documentElement.lang === 'en' ? tpls[t.dataset.tpl].map((v, i) => tplsEn[t.dataset.tpl][i] || v) : tpls[t.dataset.tpl];
    $('#xpMailTitle').textContent = d[0]; $('#xpMailBody').textContent = d[1]; $('#xpMailBtn').textContent = d[2]; $('#xpMailBar').style.background = d[3]; $('#xpMailBtn').style.background = d[4]; }));
  const tr = $('#xpTime'); tr?.addEventListener('input', () => { const v = +tr.value; $('#xpTimeVal').textContent = String(v > 12 ? v - 12 : v).padStart(2, '0') + ':00'; $('#xpTimeVal').nextElementSibling.textContent = v >= 12 ? (document.documentElement.lang === 'en' ? 'PM' : 'مساءً') : (document.documentElement.lang === 'en' ? 'AM' : 'صباحًا'); });
  $$('.xp-chip').forEach(c => c.addEventListener('click', () => { $$('.xp-chip').forEach(x => x.classList.toggle('active', x === c)); }));
  const xo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { xo.disconnect(); runImport(); } }), { threshold: .3 }); const xs = $('.xp-shell'); xs && xo.observe(xs);

  // ---- presentation mode ----
  const bar = document.createElement('div'); bar.className = 'pres-bar';
  bar.innerHTML = '<span class="pres-grip" data-grip title="اسحب لنقل الشريط — يثبَّت أعلى أو أسفل الشاشة">⠿</span><button data-a="prev" aria-label="السابق" title="الشريحة السابقة">←</button><span class="pres-count"></span><button data-a="next" aria-label="التالي" title="الشريحة التالية">→</button><input class="pres-jump" type="number" min="1" value="1" aria-label="اذهب إلى شريحة برقمها" title="اكتب رقم الشريحة ثم Enter"><button data-a="list" title="قائمة الشرائح: انتقال سريع وتخطي">☰</button><button data-a="pet" title="المغلف المرح: طارده، ارمه، ووصّله للصندوق">✉️</button><span class="pres-title"></span><button data-a="tools" aria-label="أدوات العرض" title="أدوات العرض">⋯</button><button data-a="min" aria-label="إخفاء الشريط" title="إخفاء الشريط — تبقى الأسهم فقط">▾</button><button data-a="exit" aria-label="خروج" title="خروج (Esc)">✕</button><button data-a="expand" class="pres-expand" title="إظهار شريط التحكم">▸</button><div class="pres-tools" hidden><div class="pt-group"><b>العرض</b><button data-a="details" title="تضمين الأقسام التفصيلية في العرض" aria-pressed="false">التفاصيل</button><button data-a="skip" title="تخطي هذه الشريحة في العرض الحالي">تخطي</button><button data-a="notes" title="إظهار/إخفاء الملاحظات (N)">ملاحظات</button><button data-a="full" title="ملء الشاشة (F)">⛶</button></div><div class="pt-group"><b>الحركة</b><button data-a="auto" title="تشغيل تلقائي">⏵</button><select class="pres-auto-s" title="ثواني كل شريحة"><option>8</option><option>5</option><option>12</option><option>20</option><option>30</option></select></div><div class="pt-group"><b>أدوات</b><button data-a="zoomout" title="تصغير (−)">−</button><button data-a="zoomin" title="تكبير (+)">+</button><select class="pres-font" title="نوع الخط"><option value="">الخط</option><option value="Cairo">Cairo</option><option value="Tajawal">Tajawal</option><option value="Changa">Changa</option></select><button data-a="laser" title="مؤشر ليزر (L)">🔴</button></div><div class="pt-group"><b>الشريط</b><button data-a="dock" title="تثبيت الشريط أعلى/أسفل">⇅</button><button data-a="collapse" title="طيّ الشريط إلى مقبض صغير">▾</button></div></div>';
  const pbar = document.createElement('div'); pbar.className = 'pres-prog'; pbar.innerHTML = '<i></i>';
  const pbtn = document.createElement('button'); pbtn.className = 'present-btn'; pbtn.type = 'button'; pbtn.textContent = '▶ وضع العرض';
  document.body.append(bar, pbar, pbtn);
  // chapter strip (user request 3 Dec): named progress across the deck
  const CHAPTERS = [
    { ids: ['experience'], ar: 'التجربة', en: 'The idea' },
    { ids: ['solution', 'platform', 'catalog', 'pres-combo', 'how-to-use', 'journey', 'product-tour', 'platform-activity', 'platform-pages', 'components'], ar: 'الحل والمنصة', en: 'The platform' },
    { ids: ['templates', 'template-store', 'blueprints', 'variables-demo'], ar: 'القوالب', en: 'Templates' },
    { ids: ['gmail-arrival', 'sending-lifecycle', 'smart-followups', 'ai', 'ai-details'], ar: 'الإرسال والذكاء', en: 'Sending and AI' },
    { ids: ['highlights', 'demos', 'pwa', 'technology', 'cost-reference', 'faq', 'closing'], ar: 'الختام', en: 'Wrap-up' }
  ];
  const chaps = document.createElement('nav'); chaps.className = 'pres-chapters'; chaps.setAttribute('aria-label', 'فصول العرض');
  const renderChaps = () => { chaps.dataset.lang = document.documentElement.lang; chaps.replaceChildren(...CHAPTERS.map(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = document.documentElement.lang === 'en' ? c.en : c.ar; b.addEventListener('click', () => { const t = list.findIndex(x => c.ids.includes(x.id)); if (t >= 0) go(t); }); return b; })); };
  renderChaps(); document.body.append(chaps);
  const fab = document.createElement('button'); fab.type = 'button'; fab.className = 'pres-fab'; fab.title = 'قفل/إظهار شريط التحكم (H)'; fab.setAttribute('aria-label', 'قفل أو إظهار شريط التحكم');
  // English labels for the presentation bar, slide list and fab (restored to Arabic on AR); runs on every language change
  const PRES_EN = { 'اسحب لنقل الشريط — يثبَّت أعلى أو أسفل الشاشة': 'Drag to move the bar. It docks to the top or bottom of the screen', 'السابق': 'Previous', 'الشريحة السابقة': 'Previous slide', 'التالي': 'Next', 'الشريحة التالية': 'Next slide', 'اذهب إلى شريحة برقمها': 'Go to slide number', 'اكتب رقم الشريحة ثم Enter': 'Type a slide number, then press Enter', 'قائمة الشرائح: انتقال سريع وتخطي': 'Slide list: quick jump and skip', 'المغلف المرح: طارده، ارمه، ووصّله للصندوق': 'Playful envelope: chase it, throw it, and deliver it to the tray', 'أدوات العرض': 'Presentation tools', 'إخفاء الشريط': 'Hide the bar', 'إخفاء الشريط — تبقى الأسهم فقط': 'Hide the bar (only the arrows stay)', 'خروج': 'Exit', 'خروج (Esc)': 'Exit (Esc)', 'إظهار شريط التحكم': 'Show the control bar', 'العرض': 'Show', 'تضمين الأقسام التفصيلية في العرض': 'Include the detailed sections in the show', 'التفاصيل': 'Details', 'تخطي هذه الشريحة في العرض الحالي': 'Skip this slide in the current show', 'تخطي': 'Skip', 'إظهار/إخفاء الملاحظات (N)': 'Show/hide notes (N)', 'ملاحظات': 'Notes', 'ملء الشاشة (F)': 'Full screen (F)', 'الحركة': 'Motion', 'تشغيل تلقائي': 'Autoplay', 'ثواني كل شريحة': 'Seconds per slide', 'أدوات': 'Tools', 'تصغير (−)': 'Zoom out (−)', 'تكبير (+)': 'Zoom in (+)', 'نوع الخط': 'Font family', 'الخط': 'Font', 'مؤشر ليزر (L)': 'Laser pointer (L)', 'الشريط': 'Bar', 'تثبيت الشريط أعلى/أسفل': 'Dock the bar to the top or bottom', 'طيّ الشريط إلى مقبض صغير': 'Collapse the bar into a small handle', 'قفل/إظهار شريط التحكم (H)': 'Lock/show the control bar (H)', 'قفل أو إظهار شريط التحكم': 'Lock or show the control bar', 'فصول العرض': 'Show chapters' };
  const presI18n = () => { const en = document.documentElement.lang === 'en'; const AR = /[\u0600-\u06FF]/;
    $$('.pres-bar, .pres-bar *, .pres-fab, .pres-panel, .pres-panel *, .pres-chapters').forEach(el => {
      ['title', 'aria-label'].forEach(a => { const k = 'ar' + a.replace('-', ''); const v = el.getAttribute && el.getAttribute(a); if (!v) return;
        if (en) { if (AR.test(v) && PRES_EN[v.trim()]) { el.dataset[k] = v; el.setAttribute(a, PRES_EN[v.trim()]); } } else if (el.dataset[k]) { el.setAttribute(a, el.dataset[k]); delete el.dataset[k]; } });
      if (el.children.length === 0 && el.tagName !== 'INPUT') { const t = el.textContent.trim();
        if (en) { if (AR.test(t) && PRES_EN[t]) { el.dataset.artext = el.textContent; el.textContent = PRES_EN[t]; } } else if (el.dataset.artext) { el.textContent = el.dataset.artext; delete el.dataset.artext; } } }); };
  window.__mfBuildDots = () => { buildDots(); presI18n(); };
  const setBarHidden = h => { document.body.classList.toggle('pres-bar-hidden', h); fab.textContent = h ? '🔒' : '🔓'; try { localStorage.setItem('mfPresBar', h ? 'hidden' : 'shown'); } catch (_) {} };
  fab.addEventListener('click', () => setBarHidden(!document.body.classList.contains('pres-bar-hidden')));
  const panel = document.createElement('div'); panel.className = 'pres-panel'; panel.hidden = true;
  const laser = document.createElement('div'); laser.className = 'pres-laser'; laser.hidden = true;
  document.body.append(panel, laser, fab);
  let pz = 1, autoT = null; const skipRun = new Set();
  let idx = 0, list = [];
  const label = s => (s.querySelector('h1,h2')?.textContent || s.dataset.presentTitle || 'MailForge').trim().replace(/\s+/g, ' ');
  let combo = null;
  const applyCombos = arr => {
    const ia = arr.findIndex(s => s.id === 'use-cases'), ib = arr.findIndex(s => s.id === 'catalog');
    if (ia < 0 || ib < 0) { if (combo) combo.style.display = 'none'; return arr; }
    if (!combo) { combo = document.createElement('section'); combo.className = 'section pres-combo'; combo.id = 'pres-combo'; combo.style.display = 'none'; document.querySelector('main').append(combo); }
    const sa = arr[ia], sb = arr[ib];
    combo.innerHTML = '<div class="section-head center"><div class="eyebrow">Together in one slide</div><h2 data-en="Sector journeys and what is inside MailForge, together">رحلات القطاعات ومحتويات المنصة معًا</h2></div><div class="pres-combo-grid"><div class="pres-combo-col"><span class="pres-combo-tag">' + label(sa).slice(0, 44) + '</span>' + sa.innerHTML + '</div><div class="pres-combo-col"><span class="pres-combo-tag">' + label(sb).slice(0, 44) + '</span>' + sb.innerHTML + '</div></div>';
    combo.style.display = '';
    arr = arr.filter(s => s !== sa && s !== sb);
    arr.splice(Math.min(ia, arr.length), 0, combo);
    return arr;
  };
  const buildList = () => applyCombos(visSecs());
  const syncJump = () => { const j = $('.pres-jump', bar); if (j) { j.value = idx + 1; j.max = list.length; } };
  const skipSlide = s => { if (!s) return; if (s === combo) { skipRun.add('use-cases'); skipRun.add('catalog'); } else skipRun.add(s.id); const cur = list[Math.max(0, idx - 1)]; list = buildList(); idx = Math.max(0, list.indexOf(cur)); go(Math.min(idx, list.length - 1)); };
  const buildPanel = () => { if (panel.hidden) return; panel.replaceChildren(...list.map((s, i) => { const r = document.createElement('div'); r.className = 'pres-row' + (i === idx ? ' on' : '');
    const n = document.createElement('span'); n.className = 'pres-n'; n.textContent = i + 1;
    const t = document.createElement('button'); t.type = 'button'; t.className = 'pres-t'; t.textContent = label(s); t.addEventListener('click', () => go(i));
    const sk = document.createElement('button'); sk.type = 'button'; sk.className = 'pres-skiprow'; sk.textContent = document.documentElement.lang === 'en' ? 'Skip' : 'تخطي'; sk.addEventListener('click', () => skipSlide(s));
    r.append(n, t, sk); return r; })); };
  const setZoom = d => { pz = Math.max(.6, Math.min(1.8, Math.round((pz + d) * 10) / 10)); if (list[idx]) list[idx].style.zoom = pz === 1 ? '' : pz; };
  const updateAutoBtn = () => { const b = $('[data-a="auto"]', bar); if (b) { b.textContent = autoT ? '⏸' : '⏵'; b.classList.toggle('on', !!autoT); } };
  const setAuto = on => { clearInterval(autoT); autoT = null; if (on) { const sec = +($('.pres-auto-s', bar)?.value || 8); autoT = setInterval(() => { if (idx >= list.length - 1) { setAuto(false); return; } go(idx + 1, 1); }, sec * 1000); } updateAutoBtn(); };
  const setLaser = on => { laser.hidden = !on; document.body.classList.toggle('laser-on', on); $('[data-a="laser"]', bar)?.classList.toggle('on', on); };
  addEventListener('pointermove', e => { if (!laser.hidden) laser.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, { passive: true });
  const fs = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {}); };
  const go = (i, dir = 1) => { if (!list.length) return; idx = Math.max(0, Math.min(list.length - 1, i)); list.forEach((s, k) => s.classList.toggle('pres-cur', k === idx));
    list[idx].style.setProperty('--dir', dir > 0 ? '-40px' : '40px'); list[idx].scrollTop = 0;
    if (chaps.dataset.lang !== document.documentElement.lang) renderChaps();
    chaps.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', CHAPTERS[k].ids.includes(list[idx].id)));
    $('.pres-count', bar).textContent = `${idx + 1} / ${list.length}`; const lt = label(list[idx]); $('.pres-title', bar).textContent = window.__mfT ? window.__mfT(lt) : lt; $('i', pbar).style.width = ((idx + 1) / list.length * 100) + '%';
    list[idx].style.zoom = pz === 1 ? '' : pz; syncJump(); buildPanel(); if (window.__mfPresSlide) window.__mfPresSlide(idx, list.length); };
  // default deck is about the platform itself: business/market analysis stays on the page, out of the slideshow (3 Dec 2026)
  const PRES_SKIP = new Set(['story', 'problem-deep', 'audience', 'use-cases', 'positioning', 'competition', 'compare-all', 'compare-all-2', 'compare-all-3', 'market', 'moat', 'business', 'roadmap', 'expansion']);
  const PRES_ORDER = ['experience', 'solution', 'platform', 'catalog', 'how-to-use', 'journey', 'product-tour', 'platform-activity', 'platform-pages', 'components', 'templates', 'template-store', 'blueprints', 'variables-demo', 'gmail-arrival', 'sending-lifecycle', 'smart-followups', 'ai', 'ai-details', 'highlights', 'demos', 'pwa', 'technology', 'cost-reference', 'faq', 'closing'];
  let lmSnap = null;
  const visSecs = () => {
    const secs = $$('main > section[id]').filter(s => s.id !== 'pres-combo' && s.style.display !== 'none' && !s.classList.contains('lm-hidden') && !PRES_SKIP.has(s.id) && !(controls.skipSlides || []).includes(s.id) && !skipRun.has(s.id));
    const dom = new Map(secs.map((s, i) => [s, i]));
    const rank = s => { const i = PRES_ORDER.indexOf(s.id); return i < 0 ? 500 + dom.get(s) : i; };
    return secs.sort((a, b) => rank(a) - rank(b));
  };
  const start = () => { lmSnap = window.__mfLmSnapshot ? window.__mfLmSnapshot() : null; skipRun.clear(); pz = 1; list = buildList(); document.body.classList.add('presenting');
    let bh = false; try { bh = localStorage.getItem('mfPresBar') === 'hidden'; } catch (_) {} setBarHidden(bh);
    let mn = false; try { mn = localStorage.getItem('mfPresMini') === '1'; } catch (_) {} bar.classList.toggle('pres-mini', mn);
    let at = list.findIndex(s => s.getBoundingClientRect().bottom > innerHeight * .4); go(Math.max(0, at)); document.documentElement.requestFullscreen?.().catch(() => {}); };
  const stop = () => { setAuto(false); setLaser(false); panel.hidden = true; if (combo) combo.style.display = 'none'; document.body.removeAttribute('data-pfont'); document.body.classList.remove('presenting', 'pres-details'); const db = bar.querySelector('[data-a="details"]'); db && db.setAttribute('aria-pressed', 'false'); list.forEach(s => s.classList.remove('pres-cur')); if (lmSnap && window.__mfLmRestore) { window.__mfLmRestore(lmSnap); lmSnap = null; } let back = list[idx]; while (back && (back.tagName !== 'SECTION' || back.classList.contains('lm-hidden') || back.style.display === 'none')) back = back.previousElementSibling; back && back.scrollIntoView(); if (document.fullscreenElement) document.exitFullscreen?.(); };
  const toggleNotes = () => { const on = document.body.classList.toggle('notes-off'); controls.hideAllNotes = on; };
  /* presentation button now owned by present-10.js; this old walkthrough stays unreachable */
  pbtn.style.display = 'none';
  window.__mfPresNext = () => go(idx + 1, 1); // cover's "start the show" advances to the next slide (user request 3 Dec)
  $('.pres-jump', bar).addEventListener('change', e => { const v = Math.max(1, Math.min(list.length, +e.target.value || 1)); go(v - 1); });
  $('.pres-font', bar).addEventListener('change', e => { const f = e.target.value; if (f) document.body.dataset.pfont = f; else document.body.removeAttribute('data-pfont');
    if (f && !document.getElementById('presFontLink')) { const l = document.createElement('link'); l.id = 'presFontLink'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Tajawal:wght@400;500;700&family=Changa:wght@400;600;700&display=swap'; document.head.append(l); } });
  $('.pres-auto-s', bar).addEventListener('change', () => { if (autoT) setAuto(true); });
  bar.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (a === 'pet') { window.__mfPetToggle && window.__mfPetToggle(); return; } if (a === 'next') go(idx + 1, 1); if (a === 'prev') go(idx - 1, -1); if (a === 'exit') stop(); if (a === 'notes') toggleNotes();     if (a === 'details') { const on = !document.body.classList.contains('pres-details'); document.body.classList.toggle('pres-details', on); e.target.closest('button').setAttribute('aria-pressed', String(on)); window.__mfLmAll && window.__mfLmAll(on); const cur = list[idx]; list = buildList(); idx = Math.max(0, list.indexOf(cur)); go(idx); }
    if (a === 'skip') skipSlide(list[idx]);
    if (a === 'list') { panel.hidden = !panel.hidden; const tt = $('.pres-tools', bar); if (tt) tt.hidden = true; buildPanel(); }
    if (a === 'tools') { const t = $('.pres-tools', bar); if (t) { t.hidden = !t.hidden; if (!t.hidden) panel.hidden = true; } }
    if (a === 'dock') document.body.classList.toggle('pres-dock-top');
    if (a === 'min' || a === 'collapse') { bar.classList.add('pres-mini'); const t2 = $('.pres-tools', bar); if (t2) t2.hidden = true; panel.hidden = true; try { localStorage.setItem('mfPresMini', '1'); } catch (_) {} }
    if (a === 'expand') { bar.classList.remove('pres-mini'); try { localStorage.setItem('mfPresMini', '0'); } catch (_) {} }
    if (a === 'zoomin') setZoom(.1); if (a === 'zoomout') setZoom(-.1);
    if (a === 'auto') setAuto(!autoT); if (a === 'laser') setLaser(laser.hidden); if (a === 'full') fs(); });
  const grip = $('[data-grip]', bar);
  let drag = null;
  grip.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, r: bar.getBoundingClientRect() }; try { grip.setPointerCapture(e.pointerId); } catch (_) {} bar.classList.add('pres-drag'); e.preventDefault(); });
  grip.addEventListener('pointermove', e => { if (!drag) return; const nx = Math.max(4, Math.min(innerWidth - drag.r.width - 4, drag.r.left + e.clientX - drag.x)), ny = Math.max(4, Math.min(innerHeight - drag.r.height - 4, drag.r.top + e.clientY - drag.y)); bar.style.left = nx + 'px'; bar.style.top = ny + 'px'; bar.style.bottom = 'auto'; bar.style.transform = 'none'; });
  const drop = () => { if (!drag) return; drag = null; bar.classList.remove('pres-drag'); const r = bar.getBoundingClientRect(); document.body.classList.toggle('pres-dock-top', r.top + r.height / 2 < innerHeight * .45); bar.style.left = ''; bar.style.top = ''; bar.style.bottom = ''; bar.style.transform = ''; };
  grip.addEventListener('pointerup', drop); grip.addEventListener('pointercancel', drop);
  addEventListener('keydown', e => { if (!document.body.classList.contains('presenting')) { if (e.key.toLowerCase() === 'p' && !/input|textarea/i.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) start(); return; }
    if (/^(input|select|textarea)$/i.test(e.target.tagName || '') && /^Arrow/.test(e.key)) return;
    // arrows are spatial, not directional (user decision 3 Dec 2026): right = next, left = prev, in both LTR and RTL
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(idx + 1, 1); } if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(idx - 1, -1); }
    if (e.key === 'Escape') stop(); if (e.key.toLowerCase() === 'n') toggleNotes(); if (e.key === 'Home') go(0); if (e.key === 'End') go(list.length - 1);
    if (e.key.toLowerCase() === 'f') fs(); if (e.key.toLowerCase() === 'h') setBarHidden(!document.body.classList.contains('pres-bar-hidden')); if (e.key === '+' || e.key === '=') setZoom(.1); if (e.key === '-') setZoom(-.1); if (e.key.toLowerCase() === 'l') setLaser(laser.hidden); });
  let tx = null; addEventListener('touchstart', e => { if (document.body.classList.contains('presenting')) tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(d) > 70) go(idx + (d > 0 ? 1 : -1), d > 0 ? 1 : -1); }, { passive: true });
  addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('presenting')) {/* stay in presenting; exit via button */} });

  loadControls().then(applyControls);
})();
