// Site controls tab: hide all notes or specific notes, hide sections, toggle effects.
(() => {
  const KEY = 'mailforgePortfolioControls';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOTE_SEL = '.ai-honesty,.business-caveat,.catalog-footnote,.console-note,.focus-note,.mf-note,.position-footnote,.sending-caveat,.sending-note';
  const css = document.createElement('style');
  css.textContent = `.ctl-card{border:1px solid rgba(120,140,180,.25);border-radius:16px;padding:18px;margin-top:16px;background:#fff}
.ctl-card h3{margin:0 0 12px;font-size:16px}.ctl-hint{font-size:12px;color:#6b7a90;margin:0 0 10px}
.ctl-switch{display:inline-flex;align-items:center;gap:12px;padding:6px 0;cursor:pointer;position:relative}.ctl-switch input{position:absolute;opacity:0}
.ctl-switch>span{width:42px;height:24px;border-radius:99px;background:#c5cedc;position:relative;transition:.25s;flex:none}
.ctl-switch>span:after{content:"";position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.25s}
.ctl-switch input:checked+span{background:#2563eb}.ctl-switch input:checked+span:after{right:21px}
.ctl-switch input:focus-visible+span{outline:2px solid #4c8dff;outline-offset:2px}
.ctl-row{display:flex;width:100%}.ctl-switch b{white-space:nowrap}.ctl-actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.ctl-list{display:grid;gap:8px;margin-top:8px}
.ctl-item{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:10px 12px;border-radius:12px;background:#f3f6fb;font-size:12px}
.ctl-item small{display:block;color:#6b7a90;font-size:10px}.ctl-item.off{opacity:.55}
.ctl-bar{position:sticky;bottom:0;display:flex;gap:10px;justify-content:flex-end;padding:12px 0;background:linear-gradient(transparent,#eef2f8 40%)}`;
  document.head.append(css);

  let ctl = { hideAllNotes: false, hiddenNotes: [], hiddenSections: [], animations: true, floatingCta: true, presentButton: true };
  let notes = [], sections = [];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { return {}; } };
  const toast = m => { const t = $('#toast'); if (t) { t.textContent = m; t.className = 'toast show'; setTimeout(() => t.className = 'toast', 3500); } else alert(m); };

  // panel + nav
  const nav = $('.side-nav'), wrap = $('.content-wrap'); if (!nav || !wrap) return;
  const btn = document.createElement('button'); btn.className = 'nav-item'; btn.dataset.view = 'controls'; btn.innerHTML = '<span>⚙</span> التحكم والملاحظات';
  const mediaBtn = $('[data-view="media"]', nav); nav.insertBefore(btn, mediaBtn || null);
  const panel = document.createElement('section'); panel.className = 'view-panel'; panel.id = 'view-controls';
  panel.innerHTML = `<div class="view-intro"><div><span class="eyebrow">SITE CONTROLS</span><h2>التحكم والملاحظات</h2><p>اخفِ كل الملاحظات أو ملاحظة محددة، وأخفِ أقسامًا كاملة، وتحكم في الحركة وزر العرض والزر العائم. «حفظ المسودة» يعطي معاينة في هذا المتصفح، ثم انشر من تبويب النشر ليراها كل الزوار.</p></div></div>
  <div class="ctl-card"><h3>الملاحظات</h3>
    <label class="ctl-switch ctl-row"><input type="checkbox" id="ctlHideAll"><span></span><b>إخفاء جميع الملاحظات</b></label>
    <div class="ctl-actions"><button type="button" class="btn btn-ghost" id="ctlHideEvery">إخفاء كل ملاحظة على حدة</button><button type="button" class="btn btn-ghost" id="ctlShowEvery">إظهار الكل</button></div>
    <p class="ctl-hint">المفتاح المضاء يعني أن الملاحظة ظاهرة.</p><div id="ctlNotes" class="ctl-list"></div></div>
  <div class="ctl-card"><h3>الأقسام</h3><p class="ctl-hint">إخفاء قسم يزيله من الصفحة ومن وضع العرض.</p><div id="ctlSections" class="ctl-list"></div></div>
  <div class="ctl-card"><h3>المظهر والتفاعل</h3>
    <label class="ctl-switch ctl-row"><input type="checkbox" id="ctlAnim"><span></span><b>الحركة والتأثيرات</b></label>
    <label class="ctl-switch ctl-row"><input type="checkbox" id="ctlCta"><span></span><b>زر «جرّب MailForge الآن» العائم</b></label>
    <label class="ctl-switch ctl-row"><input type="checkbox" id="ctlPres"><span></span><b>زر «وضع العرض»</b></label></div>
  <div class="ctl-bar"><button type="button" class="btn btn-primary" id="saveControls">حفظ المسودة</button></div>`;
  wrap.insertBefore(panel, $('#view-media') || null);

  btn.addEventListener('click', () => {
    $$('.nav-item').forEach(b => b.classList.toggle('active', b === btn));
    $$('.view-panel').forEach(p => p.classList.toggle('active', p === panel));
    const t = $('#pageTitle'); if (t) t.textContent = 'التحكم والملاحظات';
    $('#sidebar')?.classList.remove('open'); scrollTo({ top: 0, behavior: 'smooth' });
  });

  const row = (id, title, sub, hidden) => {
    const l = document.createElement('div'); l.className = 'ctl-item' + (hidden ? ' off' : '');
    const t = document.createElement('span'); const b = document.createElement('b'); b.textContent = title; const s = document.createElement('small'); s.textContent = sub; t.append(b, s);
    const sw = document.createElement('label'); sw.className = 'ctl-switch'; const i = document.createElement('input'); i.type = 'checkbox'; i.dataset.id = id; i.checked = !hidden;
    i.addEventListener('change', () => l.classList.toggle('off', !i.checked)); sw.append(i, document.createElement('span')); l.append(t, sw); return l;
  };
  const render = () => {
    $('#ctlHideAll').checked = !!ctl.hideAllNotes; $('#ctlAnim').checked = ctl.animations !== false; $('#ctlCta').checked = ctl.floatingCta !== false; $('#ctlPres').checked = ctl.presentButton !== false;
    $('#ctlNotes').replaceChildren(...notes.map(n => row(n.id, n.text, 'القسم: ' + (n.sec || '—'), (ctl.hiddenNotes || []).includes(n.id))));
    $('#ctlSections').replaceChildren(...sections.map(n => row(n.id, n.title, '#' + n.id, (ctl.hiddenSections || []).includes(n.id))));
    if (!notes.length) $('#ctlNotes').textContent = 'تعذر تحميل قائمة الملاحظات. افتح اللوحة عبر الموقع وليس file://.';
  };
  const get = () => ({ hideAllNotes: $('#ctlHideAll').checked, hiddenNotes: $$('#ctlNotes input:not(:checked)').map(i => i.dataset.id), hiddenSections: $$('#ctlSections input:not(:checked)').map(i => i.dataset.id), animations: $('#ctlAnim').checked, floatingCta: $('#ctlCta').checked, presentButton: $('#ctlPres').checked });
  window.__mfGetControls = () => (notes.length ? get() : { ...ctl });
  $('#saveControls').addEventListener('click', () => { ctl = get(); localStorage.setItem(KEY, JSON.stringify(ctl)); toast('تم حفظ المسودة. افتح الموقع للمعاينة، ثم انشر من تبويب النشر.'); });
  $('#ctlHideEvery').addEventListener('click', () => $$('#ctlNotes input').forEach(i => { i.checked = false; i.dispatchEvent(new Event('change')); }));
  $('#ctlShowEvery').addEventListener('click', () => { $('#ctlHideAll').checked = false; $$('#ctlNotes input').forEach(i => { i.checked = true; i.dispatchEvent(new Event('change')); }); });

  (async () => {
    let pub = {};
    try {
      const [pr, cr] = await Promise.all([fetch('index.html', { cache: 'no-store' }), fetch('portfolio-content.json', { cache: 'no-store' })]);
      if (cr.ok) pub = (await cr.json()).controls || {};
      if (pr.ok) {
        const doc = new DOMParser().parseFromString(await pr.text(), 'text/html');
        notes = [...doc.querySelectorAll(NOTE_SEL)].map((n, i) => ({ id: 'n' + String(i + 1).padStart(2, '0'), text: n.textContent.replace(/\s+/g, ' ').trim().slice(0, 110), sec: (n.closest('section')?.querySelector('h2')?.textContent || '').trim().slice(0, 40) }));
        sections = [...doc.querySelectorAll('main > section[id]')].map(s => ({ id: s.id, title: (s.querySelector('h1,h2')?.textContent || s.id).replace(/\s+/g, ' ').trim().slice(0, 60) }));
        if (!sections.some(s => s.id === 'experience')) sections.unshift({ id: 'experience', title: 'شاهد رحلة الحملة خطوة بخطوة' });
      }
    } catch (_) {}
    ctl = { ...ctl, ...pub, ...read() }; render();
  })();
})();
