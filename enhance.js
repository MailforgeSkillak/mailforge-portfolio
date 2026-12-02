// MailForge portfolio interactive layer. Self-contained: tags notes, injects the walkthrough, adds effects, presentation mode and admin controls.
window.MF_NOTE_SELECTOR = '.ai-honesty,.business-caveat,.catalog-footnote,.console-note,.focus-note,.mf-note,.position-footnote,.sending-caveat,.sending-note';
window.mfTagNotes = root => { let i = 0; [...root.querySelectorAll(window.MF_NOTE_SELECTOR)].forEach(n => { i += 1; n.dataset.note = 'n' + String(i).padStart(2, '0'); }); return i; };
(() => {
  const main = document.querySelector('main');
  if (!main) return;
  window.mfTagNotes(document);
  if (!document.getElementById('experience')) {
    const html = "    <!-- INTERACTIVE EXPERIENCE -->\n    <section class=\"section experience-section\" id=\"experience\" data-present-title=\"\u062c\u0631\u0651\u0628 \u0627\u0644\u0641\u0643\u0631\u0629\">\n      <div class=\"section-head center reveal\">\n        <div class=\"eyebrow\">Interactive Walkthrough</div>\n        <h2>\u0634\u0627\u0647\u062f \u0631\u062d\u0644\u0629 \u0627\u0644\u062d\u0645\u0644\u0629 \u062e\u0637\u0648\u0629 \u0628\u062e\u0637\u0648\u0629</h2>\n        <p>\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u0645\u0631\u062d\u0644\u0629 \u0644\u062a\u0631\u0649 \u0643\u064a\u0641 \u062a\u062a\u062d\u0631\u0643 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062f\u0627\u062e\u0644 MailForge. \u0627\u0644\u0639\u0631\u0636 \u062a\u0648\u0636\u064a\u062d\u064a \u0628\u0628\u064a\u0627\u0646\u0627\u062a \u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0648\u0644\u064a\u0633 \u0646\u062a\u064a\u062c\u0629 \u062a\u0634\u063a\u064a\u0644 \u062d\u064a.</p>\n      </div>\n      <div class=\"xp-shell reveal\">\n        <div class=\"xp-steps\" role=\"tablist\" aria-label=\"\u0645\u0631\u0627\u062d\u0644 \u0627\u0644\u062d\u0645\u0644\u0629\">\n          <button class=\"xp-step active\" role=\"tab\" data-xp=\"0\"><i>01</i><b>\u0627\u0633\u062a\u064a\u0631\u0627\u062f \u0627\u0644\u062c\u0645\u0647\u0648\u0631</b><small>Sheets \u00b7 CSV \u00b7 Word</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"1\"><i>02</i><b>\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0631\u0633\u0627\u0644\u0629</b><small>\u0642\u0648\u0627\u0644\u0628 \u0639\u0631\u0628\u064a\u0629 / \u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"2\"><i>03</i><b>\u0641\u062d\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629</b><small>\u062f\u0631\u062c\u0629 \u0645\u0646 100</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"3\"><i>04</i><b>\u0627\u0644\u062c\u062f\u0648\u0644\u0629 \u0648\u0627\u0644\u0625\u0631\u0633\u0627\u0644</b><small>Gmail \u00b7 Outlook</small></button>\n          <button class=\"xp-step\" role=\"tab\" data-xp=\"4\"><i>05</i><b>\u0627\u0644\u062a\u062a\u0628\u0639 \u0648\u0627\u0644\u062a\u062d\u0633\u064a\u0646</b><small>\u0641\u062a\u062d \u00b7 \u0646\u0642\u0631 \u00b7 \u0627\u0631\u062a\u062f\u0627\u062f</small></button>\n        </div>\n        <div class=\"xp-stage\">\n          <div class=\"xp-chrome\"><span class=\"window-dots\"><b></b><b></b><b></b></span><span class=\"xp-url\">mailforge-skillak.com</span><span class=\"live-pill\">Demo</span></div>\n          <div class=\"xp-pane active\" data-pane=\"0\">\n            <h3>\u0627\u0633\u062a\u064a\u0631\u0627\u062f \u062c\u0647\u0627\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u062f\u0648\u0646 \u062a\u0643\u0631\u0627\u0631</h3>\n            <div class=\"xp-drop\" id=\"xpDrop\"><span>\u2b06</span> \u0623\u0633\u0642\u0637 \u0645\u0644\u0641 CSV \u0623\u0648 \u0631\u0627\u0628\u0637 Google Sheet <button type=\"button\" class=\"btn btn-ghost xp-run\" data-run=\"import\">\u0634\u063a\u0651\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f</button></div>\n            <div class=\"xp-rows\" id=\"xpRows\"></div>\n            <p class=\"xp-cap\">\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0628\u0631\u064a\u062f \u0647\u0646\u0627 \u0623\u0645\u062b\u0644\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629. \u062a\u064f\u062d\u0641\u0638 \u0627\u0644\u0623\u0635\u0641\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\u0649 \u0641\u064a \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0648\u0644\u0627 \u062a\u064f\u0636\u0627\u0641 \u062c\u0647\u0629 \u0627\u062a\u0635\u0627\u0644 \u0645\u0643\u0631\u0631\u0629.</p>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"1\">\n            <h3>\u0627\u062e\u062a\u0631 \u0642\u0627\u0644\u0628\u064b\u0627 \u0648\u0639\u062f\u0651\u0644\u0647</h3>\n            <div class=\"xp-templates\" id=\"xpTemplates\">\n              <button type=\"button\" class=\"xp-tpl active\" data-tpl=\"welcome\"><span class=\"t-a\"></span><b>\u062a\u0631\u062d\u064a\u0628</b></button>\n              <button type=\"button\" class=\"xp-tpl\" data-tpl=\"offer\"><span class=\"t-b\"></span><b>\u0639\u0631\u0636</b></button>\n              <button type=\"button\" class=\"xp-tpl\" data-tpl=\"news\"><span class=\"t-c\"></span><b>\u0646\u0634\u0631\u0629</b></button>\n            </div>\n            <div class=\"xp-mail\" id=\"xpMail\"><div class=\"xp-mail-bar\" id=\"xpMailBar\"></div><b id=\"xpMailTitle\">\u0623\u0647\u0644\u0627\u064b \u0628\u0643 \u0641\u064a \u0639\u0627\u0626\u0644\u062a\u0646\u0627</b><p id=\"xpMailBody\">\u0631\u0633\u0627\u0644\u0629 \u062a\u0631\u062d\u064a\u0628 \u0642\u0635\u064a\u0631\u0629 \u062a\u0639\u0631\u0651\u0641 \u0628\u062e\u062f\u0645\u0627\u062a\u0643 \u0648\u062a\u062f\u0639\u0648 \u0627\u0644\u0642\u0627\u0631\u0626 \u0644\u062e\u0637\u0648\u062a\u0647 \u0627\u0644\u0623\u0648\u0644\u0649.</p><span class=\"xp-btn\" id=\"xpMailBtn\">\u0627\u0628\u062f\u0623 \u0627\u0644\u0622\u0646</span></div>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"2\">\n            <h3>\u0641\u062d\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644</h3>\n            <div class=\"xp-check\">\n              <div class=\"xp-gauge\"><svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"52\" class=\"g-bg\"/><circle cx=\"60\" cy=\"60\" r=\"52\" class=\"g-fg\" id=\"xpGauge\"/></svg><strong id=\"xpScore\">0</strong></div>\n              <ul class=\"xp-list\" id=\"xpList\"><li data-s=\"1\">\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0636\u062d \u0648\u0645\u0646\u0627\u0633\u0628 \u0627\u0644\u0637\u0648\u0644</li><li data-s=\"1\">\u0644\u0627 \u0643\u0644\u0645\u0627\u062a \u0633\u0628\u0627\u0645 \u0638\u0627\u0647\u0631\u0629</li><li data-s=\"1\">\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0633\u0644\u064a\u0645\u0629</li><li data-s=\"0\">\u0623\u0636\u0641 \u0646\u0635\u064b\u0627 \u0628\u062f\u064a\u0644\u064b\u0627 \u0644\u0625\u062d\u062f\u0649 \u0627\u0644\u0635\u0648\u0631</li></ul>\n            </div>\n            <button type=\"button\" class=\"btn btn-ghost xp-run\" data-run=\"check\">\u0623\u0639\u062f \u0627\u0644\u0641\u062d\u0635</button>\n            <p class=\"xp-cap\">\u062f\u0631\u062c\u0629 \u0625\u0631\u0634\u0627\u062f\u064a\u0629 \u0644\u0644\u062a\u062d\u0633\u064a\u0646 \u0648\u0644\u064a\u0633\u062a \u0636\u0645\u0627\u0646\u064b\u0627 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 Inbox.</p>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"3\">\n            <h3>\u062c\u062f\u0648\u0644\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u062f\u0645</h3>\n            <div class=\"xp-schedule\">\n              <label>\u0648\u0642\u062a \u0627\u0644\u0625\u0631\u0633\u0627\u0644<input type=\"range\" min=\"8\" max=\"20\" value=\"10\" id=\"xpTime\"></label>\n              <div class=\"xp-time\"><strong id=\"xpTimeVal\">10:00</strong><span>\u0635\u0628\u0627\u062d\u064b\u0627</span></div>\n              <div class=\"xp-sender\"><button type=\"button\" class=\"xp-chip active\" data-sender=\"Gmail\">Gmail</button><button type=\"button\" class=\"xp-chip\" data-sender=\"Outlook\">Outlook</button></div>\n              <p id=\"xpSchedText\">\u0633\u062a\u064f\u0644\u062a\u0642\u0637 \u0627\u0644\u062d\u0645\u0644\u0629 \u0627\u0644\u0645\u062c\u062f\u0648\u0644\u0629 \u0645\u0646 \u0627\u0644\u062e\u0627\u062f\u0645 \u062e\u0644\u0627\u0644 \u062d\u0648\u0627\u0644\u064a 5 \u062f\u0642\u0627\u0626\u0642 \u0645\u0646 \u0627\u0644\u0645\u0648\u0639\u062f\u060c \u062d\u062a\u0649 \u0644\u0648 \u0623\u064f\u063a\u0644\u0642\u062a \u0627\u0644\u0645\u0646\u0635\u0629.</p>\n            </div>\n          </div>\n          <div class=\"xp-pane\" data-pane=\"4\">\n            <h3>\u062a\u062a\u0628\u0651\u0639 \u0627\u0644\u0646\u062a\u0627\u0626\u062c</h3>\n            <div class=\"xp-bars\" id=\"xpBars\">\n              <div><span>\u0645\u0631\u0633\u0644\u0629</span><i style=\"--w:100%\"></i><em>100%</em></div>\n              <div><span>\u0645\u0641\u062a\u0648\u062d\u0629</span><i style=\"--w:64%\"></i><em>64%</em></div>\n              <div><span>\u0646\u0642\u0631\u0627\u062a</span><i style=\"--w:28%\"></i><em>28%</em></div>\n              <div><span>\u0645\u0631\u062a\u062f\u0629</span><i style=\"--w:3%\"></i><em>3%</em></div>\n            </div>\n            <p class=\"xp-cap\">\u0623\u0631\u0642\u0627\u0645 \u062a\u0648\u0636\u064a\u062d\u064a\u0629 \u0641\u0642\u0637. \u0625\u0634\u0627\u0631\u0627\u062a \u0627\u0644\u0641\u062a\u062d \u0642\u062f \u062a\u062a\u0623\u062b\u0631 \u0628\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u062a\u0644\u0642\u0627\u0626\u064a \u0648\u062d\u0645\u0627\u064a\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629.</p>\n          </div>\n        </div>\n      </div>\n      <div class=\"brand-kit reveal\" aria-label=\"\u0647\u0648\u064a\u0629 MailForge\">\n        <div class=\"bk-head\"><img src=\"assets/mailforge-logo.png\" alt=\"\" loading=\"lazy\"><div><b>\u0647\u0648\u064a\u0629 MailForge</b><small>\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u0644\u0648\u0646 \u0644\u0646\u0633\u062e\u0647</small></div></div>\n        <div class=\"bk-swatches\">\n          <button type=\"button\" data-hex=\"#2563eb\" style=\"--c:#2563eb\"><i></i>Blue<small>#2563EB</small></button>\n          <button type=\"button\" data-hex=\"#4c8dff\" style=\"--c:#4c8dff\"><i></i>Sky<small>#4C8DFF</small></button>\n          <button type=\"button\" data-hex=\"#22d3ee\" style=\"--c:#22d3ee\"><i></i>Cyan<small>#22D3EE</small></button>\n          <button type=\"button\" data-hex=\"#10b981\" style=\"--c:#10b981\"><i></i>Green<small>#10B981</small></button>\n          <button type=\"button\" data-hex=\"#080d1b\" style=\"--c:#080d1b\"><i></i>Night<small>#080D1B</small></button>\n        </div>\n      </div>\n      <div class=\"how-present reveal\">\n        <div><b>\u0643\u064a\u0641 \u064a\u0639\u0645\u0644 \u0627\u0644\u0639\u0631\u0636\u061f</b><p>\u0627\u0636\u063a\u0637 \u00ab\u0648\u0636\u0639 \u0627\u0644\u0639\u0631\u0636\u00bb \u0644\u062a\u062a\u0646\u0642\u0644 \u0628\u064a\u0646 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0643\u0634\u0631\u0627\u0626\u062d \u0643\u0627\u0645\u0644\u0629 \u0627\u0644\u0634\u0627\u0634\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 \u0627\u0644\u0633\u062d\u0628 \u0639\u0644\u0649 \u0627\u0644\u062c\u0648\u0627\u0644\u060c \u0648\u0645\u0641\u062a\u0627\u062d <kbd>N</kbd> \u0644\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a\u060c \u0648<kbd>Esc</kbd> \u0644\u0644\u062e\u0631\u0648\u062c.</p></div>\n        <button type=\"button\" class=\"btn btn-primary\" data-start-present>\u0627\u0628\u062f\u0623 \u0648\u0636\u0639 \u0627\u0644\u0639\u0631\u0636 \u25b6</button>\n      </div>\n    </section>\n\n";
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
    const cta = $('.mf-float-cta'); if (cta) cta.style.display = controls.floatingCta === false ? 'none' : '';
    const pb = $('.present-btn'); if (pb) pb.style.display = controls.presentButton === false ? 'none' : '';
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
    const secs = $$('main > section[id]').filter(s => wanted.has(s.id) && s.style.display !== 'none' && s.querySelector('h2'));
    secs.forEach(s => { const a = document.createElement('a'); a.href = '#' + s.id; a.innerHTML = `<span>${s.querySelector('h2').textContent.trim().slice(0, 34)}</span>`; a.dataset.t = s.id; dots.append(a); });
    document.body.append(dots);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('a', dots).forEach(a => a.classList.toggle('on', a.dataset.t === e.target.id)); }), { rootMargin: '-40% 0px -50% 0px' });
    secs.forEach(s => io.observe(s));
  }

  // ---- walkthrough ----
  const panes = $$('.xp-pane'), steps = $$('.xp-step');
  let gaugeTimer;
  const runImport = () => { const root = $('#xpRows'); if (!root) return; root.innerHTML = '';
    [['سارة أحمد', 'sara@example.com'], ['محمد علي', 'mohamed@example.com'], ['Nour K.', 'nour@example.com'], ['مكرر: sara@example.com', 'تم تخطيه']].forEach((r, i) => setTimeout(() => {
      const d = document.createElement('div'); d.className = 'xp-row'; d.innerHTML = `<span>${r[0]}</span><em>${i === 3 ? r[1] : '✓ ' + r[1]}</em>`; if (i === 3) d.querySelector('em').style.color = '#f5b97a'; root.append(d); }, i * 380)); };
  const runCheck = () => { const g = $('#xpGauge'), sc = $('#xpScore'); if (!g) return; g.style.strokeDashoffset = 327; sc.textContent = 0; $$('#xpList li').forEach(l => l.classList.remove('on'));
    clearInterval(gaugeTimer); setTimeout(() => g.style.strokeDashoffset = 327 * (1 - .86), 60); let n = 0;
    gaugeTimer = setInterval(() => { n += 2; sc.textContent = Math.min(86, n); if (n >= 86) clearInterval(gaugeTimer); }, 22);
    $$('#xpList li').forEach((l, i) => setTimeout(() => l.classList.add('on'), 300 + i * 350)); };
  const show = i => { steps.forEach((s, k) => s.classList.toggle('active', k === i)); panes.forEach((p, k) => p.classList.toggle('active', k === i));
    if (i === 0) runImport(); if (i === 2) runCheck(); };
  steps.forEach((s, i) => s.addEventListener('click', () => show(i)));
  $$('[data-run]').forEach(b => b.addEventListener('click', () => b.dataset.run === 'import' ? runImport() : runCheck()));
  const tpls = { welcome: ['أهلاً بك في عائلتنا', 'رسالة ترحيب قصيرة تعرّف بخدماتك وتدعو القارئ لخطوته الأولى.', 'ابدأ الآن', 'linear-gradient(135deg,#2563eb,#22d3ee)', '#2563eb'],
    offer: ['عرض لفترة محدودة', 'عرض واضح بموعد انتهاء ودعوة مباشرة للإجراء.', 'استفد من العرض', 'linear-gradient(135deg,#f97316,#8b5cf6)', '#f97316'],
    news: ['نشرة هذا الشهر', 'ملخص لأهم الأخبار والمقالات في رسالة واحدة منظمة.', 'اقرأ المزيد', 'linear-gradient(135deg,#10b981,#2563eb)', '#10b981'] };
  $$('.xp-tpl').forEach(t => t.addEventListener('click', () => { $$('.xp-tpl').forEach(x => x.classList.toggle('active', x === t)); const d = tpls[t.dataset.tpl];
    $('#xpMailTitle').textContent = d[0]; $('#xpMailBody').textContent = d[1]; $('#xpMailBtn').textContent = d[2]; $('#xpMailBar').style.background = d[3]; $('#xpMailBtn').style.background = d[4]; }));
  const tr = $('#xpTime'); tr?.addEventListener('input', () => { const v = +tr.value; $('#xpTimeVal').textContent = String(v > 12 ? v - 12 : v).padStart(2, '0') + ':00'; $('#xpTimeVal').nextElementSibling.textContent = v >= 12 ? 'مساءً' : 'صباحًا'; });
  $$('.xp-chip').forEach(c => c.addEventListener('click', () => { $$('.xp-chip').forEach(x => x.classList.toggle('active', x === c)); }));
  const xo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { xo.disconnect(); runImport(); } }), { threshold: .3 }); const xs = $('.xp-shell'); xs && xo.observe(xs);
  $$('.bk-swatches button').forEach(b => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.dataset.hex).catch(() => {}); const s = $('small', b), o = s.textContent; s.textContent = 'تم النسخ ✓'; setTimeout(() => s.textContent = o, 1200); }));

  // ---- presentation mode ----
  const bar = document.createElement('div'); bar.className = 'pres-bar';
  bar.innerHTML = '<button data-a="next" aria-label="التالي">→</button><span class="pres-count"></span><button data-a="prev" aria-label="السابق">←</button><span class="pres-title"></span><button data-a="notes" title="إظهار/إخفاء الملاحظات (N)">ملاحظات</button><button data-a="exit" aria-label="خروج">✕</button>';
  const pbar = document.createElement('div'); pbar.className = 'pres-prog'; pbar.innerHTML = '<i></i>';
  const pbtn = document.createElement('button'); pbtn.className = 'present-btn'; pbtn.type = 'button'; pbtn.textContent = '▶ وضع العرض';
  document.body.append(bar, pbar, pbtn);
  let idx = 0, list = [];
  const label = s => (s.querySelector('h1,h2')?.textContent || s.dataset.presentTitle || 'MailForge').trim().replace(/\s+/g, ' ');
  const go = (i, dir = 1) => { if (!list.length) return; idx = Math.max(0, Math.min(list.length - 1, i)); list.forEach((s, k) => s.classList.toggle('pres-cur', k === idx));
    list[idx].style.setProperty('--dir', dir > 0 ? '-40px' : '40px'); list[idx].scrollTop = 0;
    $('.pres-count', bar).textContent = `${idx + 1} / ${list.length}`; $('.pres-title', bar).textContent = label(list[idx]); $('i', pbar).style.width = ((idx + 1) / list.length * 100) + '%'; };
  const start = () => { list = $$('main > section').filter(s => s.style.display !== 'none'); document.body.classList.add('presenting');
    let at = list.findIndex(s => s.getBoundingClientRect().bottom > innerHeight * .4); go(Math.max(0, at)); document.documentElement.requestFullscreen?.().catch(() => {}); };
  const stop = () => { document.body.classList.remove('presenting'); list.forEach(s => s.classList.remove('pres-cur')); if (document.fullscreenElement) document.exitFullscreen?.(); list[idx]?.scrollIntoView(); };
  const toggleNotes = () => { const on = document.body.classList.toggle('notes-off'); controls.hideAllNotes = on; };
  pbtn.addEventListener('click', start); $$('[data-start-present]').forEach(b => b.addEventListener('click', start));
  bar.addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (a === 'next') go(idx + 1, 1); if (a === 'prev') go(idx - 1, -1); if (a === 'exit') stop(); if (a === 'notes') toggleNotes(); });
  addEventListener('keydown', e => { if (!document.body.classList.contains('presenting')) { if (e.key.toLowerCase() === 'p' && !/input|textarea/i.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) start(); return; }
    if (['ArrowLeft', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(idx + 1, 1); } if (['ArrowRight', 'PageUp'].includes(e.key)) { e.preventDefault(); go(idx - 1, -1); }
    if (e.key === 'Escape') stop(); if (e.key.toLowerCase() === 'n') toggleNotes(); if (e.key === 'Home') go(0); if (e.key === 'End') go(list.length - 1); });
  let tx = null; addEventListener('touchstart', e => { if (document.body.classList.contains('presenting')) tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(d) > 70) go(idx + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }, { passive: true });
  addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('presenting')) {/* stay in presenting; exit via button */} });

  loadControls().then(applyControls);
})();
