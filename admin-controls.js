// Site controls tab: hide all notes or specific notes, hide sections, toggle effects.
(() => {
  const KEY = 'mailforgePortfolioControls';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOTE_SEL = '.ai-honesty,.business-caveat,.catalog-footnote,.console-note,.focus-note,.mf-note,.position-footnote,.sending-caveat,.sending-note';
  const css = document.createElement('style');
  css.textContent = `
#view-controls{max-width:980px}
.ctl-card{border:1px solid var(--line,#dce5f2);border-radius:18px;padding:0;margin-top:18px;background:#fff;box-shadow:0 8px 26px rgba(15,30,60,.05);overflow:hidden}
.ctl-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 20px;border-bottom:1px solid var(--line,#dce5f2);background:linear-gradient(180deg,#f8faff,#f3f6fc)}
.ctl-head h3{margin:0;font-size:16px;color:#17243b}.ctl-head small{display:block;margin-top:2px;font-size:12px;color:#64748b;font-weight:400}
.ctl-badge{font:600 12px var(--latin,Inter,sans-serif);color:#2563eb;background:rgba(37,99,235,.1);border-radius:999px;padding:5px 12px;white-space:nowrap}
.ctl-body{padding:8px 20px 16px}
.ctl-switch{display:inline-flex;align-items:center;gap:12px;cursor:pointer;position:relative;flex:none}
.ctl-switch input{position:absolute;opacity:0;width:1px;height:1px}
.ctl-switch>span{width:44px;height:25px;border-radius:99px;background:#c5cedc;position:relative;transition:background .25s;flex:none;display:block}
.ctl-switch>span:after{content:"";position:absolute;top:3px;right:3px;width:19px;height:19px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);transition:right .25s}
.ctl-switch input:checked+span{background:#2563eb}.ctl-switch input:checked+span:after{right:22px}
.ctl-switch input:focus-visible+span{outline:2px solid #3b82f6;outline-offset:3px}
.ctl-line{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid #eef2f8}
.ctl-line:last-child{border-bottom:0}.ctl-line b{font-size:14px;color:#17243b;display:block}.ctl-line small{display:block;font-size:12px;color:#64748b;margin-top:2px;line-height:1.7}
.ctl-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:14px 0 6px}
.ctl-tools input[type=search]{flex:1;min-width:200px;border:1px solid var(--line,#dce5f2);border-radius:12px;padding:10px 14px;font:inherit;font-size:13px;background:#f8faff}
.ctl-tools input[type=search]:focus{outline:2px solid rgba(37,99,235,.35);border-color:#2563eb}
.ctl-btn{border:1px solid var(--line,#dce5f2);background:#fff;color:#17243b;border-radius:12px;padding:9px 14px;font:600 12px inherit;font-family:inherit;cursor:pointer;transition:.2s}
.ctl-btn:hover{border-color:#2563eb;color:#2563eb}
.ctl-group{margin-top:14px}.ctl-group>h4{margin:0 0 8px;font-size:12px;color:#2563eb;letter-spacing:.2px;display:flex;align-items:center;gap:8px}
.ctl-group>h4:after{content:"";flex:1;height:1px;background:#e3eaf5}
.ctl-item{display:flex;align-items:flex-start;gap:14px;justify-content:space-between;padding:12px 14px;border-radius:14px;background:#f5f8fd;border:1px solid #e8eef8;margin-bottom:8px;transition:.2s}
.ctl-item .ctl-txt{min-width:0;flex:1}
.ctl-item .ctl-t{font-size:13px;color:#17243b;line-height:1.8;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ctl-item.open .ctl-t{-webkit-line-clamp:unset;display:block}
.ctl-more{border:0;background:none;color:#2563eb;font:600 12px inherit;font-family:inherit;cursor:pointer;padding:2px 0}
.ctl-item .ctl-state{font-size:11px;color:#10b981;margin-top:2px}.ctl-item.off{background:#fff6f0;border-color:#fde0cc}.ctl-item.off .ctl-state{color:#f97316}
.ctl-item .ctl-t{opacity:1}.ctl-item.off .ctl-t{opacity:.7}
.ctl-bar{position:sticky;bottom:0;z-index:20;display:flex;gap:12px;align-items:center;justify-content:space-between;margin:22px -4px 0;padding:14px 18px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border:1px solid var(--line,#dce5f2);border-radius:16px;box-shadow:0 -6px 30px rgba(15,30,60,.1)}
.ctl-bar .ctl-dirty{font-size:12px;color:#64748b}.ctl-bar .ctl-dirty.on{color:#f97316;font-weight:600}
@media(max-width:640px){.ctl-body{padding:6px 14px 14px}.ctl-head{padding:14px}.ctl-line{align-items:flex-start}.ctl-tools input[type=search]{min-width:100%}.ctl-bar{margin-inline:0;padding:12px 14px;flex-wrap:wrap}.ctl-bar .btn{width:100%}.ctl-item{padding:11px}}`;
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
  panel.innerHTML = `<div class="view-intro"><div><span class="eyebrow">SITE CONTROLS</span><h2>التحكم والملاحظات</h2><p>تحكم في ما يظهر للزوار: الملاحظات، الأقسام، والحركة. «حفظ المسودة» يعطي معاينة في هذا المتصفح، ثم انشر من تبويب «النشر على GitHub» ليراها كل الزوار.</p></div></div>
  <section class="ctl-card"><div class="ctl-head"><div><h3>الملاحظات</h3><small>فقرات التنبيه والتوضيح داخل الموقع</small></div><span class="ctl-badge" id="ctlNoteCount"></span></div>
    <div class="ctl-body">
      <div class="ctl-line"><div><b>إخفاء جميع الملاحظات</b><small>يخفي كل الملاحظات دفعة واحدة، بغض النظر عن إعدادات كل ملاحظة.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlHideAll"><span></span></label></div>
      <div class="ctl-tools"><input type="search" id="ctlSearch" placeholder="ابحث في الملاحظات…"><button type="button" class="ctl-btn" id="ctlHideEvery">إخفاء الكل على حدة</button><button type="button" class="ctl-btn" id="ctlShowEvery">إظهار الكل</button></div>
      <div id="ctlNotes"></div></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>الأقسام</h3><small>إخفاء قسم يزيله من الصفحة ومن وضع العرض</small></div><span class="ctl-badge" id="ctlSecCount"></span></div><div class="ctl-body" id="ctlSections"></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>المظهر والتفاعل</h3><small>الحركة والأزرار العائمة</small></div></div><div class="ctl-body">
    <div class="ctl-line"><div><b>الحركة والتأثيرات</b><small>شريط التقدم، الحركة عند التمرير، وتأثيرات البطاقات.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlAnim"><span></span></label></div>
    <div class="ctl-line"><div><b>زر «جرّب MailForge الآن»</b><small>الزر العائم أسفل الصفحة.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlCta"><span></span></label></div>
    <div class="ctl-line"><div><b>زر «وضع العرض»</b><small>يفتح الأقسام كشرائح بملء الشاشة.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlPres"><span></span></label></div></div></section>
  <div class="ctl-bar"><span class="ctl-dirty" id="ctlDirty">لا توجد تغييرات غير محفوظة</span><button type="button" class="btn btn-primary" id="saveControls">حفظ المسودة</button></div>`;
  wrap.insertBefore(panel, $('#view-media') || null);

  btn.addEventListener('click', () => {
    $$('.nav-item').forEach(b => b.classList.toggle('active', b === btn));
    $$('.view-panel').forEach(p => p.classList.toggle('active', p === panel));
    const t = $('#pageTitle'); if (t) t.textContent = 'التحكم والملاحظات';
    $('#sidebar')?.classList.remove('open'); scrollTo({ top: 0, behavior: 'smooth' });
  });

  const mark = () => { const d = $('#ctlDirty'); if (d) { d.textContent = 'توجد تغييرات غير محفوظة'; d.classList.add('on'); } counts(); };
  const counts = () => {
    const nh = $$('#ctlNotes input:not(:checked)').length, sh = $$('#ctlSections input:not(:checked)').length;
    $('#ctlNoteCount').textContent = $('#ctlHideAll').checked ? 'الكل مخفي' : `${notes.length - nh} ظاهرة · ${nh} مخفية`;
    $('#ctlSecCount').textContent = `${sections.length - sh} ظاهر · ${sh} مخفي`;
  };
  const row = (id, title, sub, hidden, long) => {
    const l = document.createElement('div'); l.className = 'ctl-item' + (hidden ? ' off' : ''); l.dataset.q = (title + ' ' + sub).toLowerCase();
    const t = document.createElement('div'); t.className = 'ctl-txt';
    const b = document.createElement('div'); b.className = 'ctl-t'; b.textContent = title; t.append(b);
    if (sub) { const s = document.createElement('small'); s.style.cssText = 'display:block;color:#64748b;font-size:11px'; s.textContent = sub; t.append(s); }
    const st = document.createElement('div'); st.className = 'ctl-state'; st.textContent = hidden ? 'مخفية' : 'ظاهرة';
    if (long) { const m = document.createElement('button'); m.type = 'button'; m.className = 'ctl-more'; m.textContent = 'عرض النص كاملًا'; m.addEventListener('click', () => { const o = l.classList.toggle('open'); m.textContent = o ? 'طيّ' : 'عرض النص كاملًا'; }); t.append(m); }
    t.append(st);
    const sw = document.createElement('label'); sw.className = 'ctl-switch'; const i = document.createElement('input'); i.type = 'checkbox'; i.dataset.id = id; i.checked = !hidden;
    i.addEventListener('change', () => { l.classList.toggle('off', !i.checked); st.textContent = i.checked ? (long !== undefined ? 'ظاهرة' : 'ظاهر') : (long !== undefined ? 'مخفية' : 'مخفي'); mark(); });
    sw.append(i, document.createElement('span')); l.append(t, sw); return l;
  };
  const render = () => {
    $('#ctlHideAll').checked = !!ctl.hideAllNotes; $('#ctlAnim').checked = ctl.animations !== false; $('#ctlCta').checked = ctl.floatingCta !== false; $('#ctlPres').checked = ctl.presentButton !== false;
    const groups = {}; notes.forEach(n => (groups[n.sec || 'عام'] = groups[n.sec || 'عام'] || []).push(n));
    const frag = Object.entries(groups).map(([g, list]) => { const w = document.createElement('div'); w.className = 'ctl-group'; const h = document.createElement('h4'); h.textContent = g; w.append(h, ...list.map(n => row(n.id, n.text, '', (ctl.hiddenNotes || []).includes(n.id), n.text.length > 90))); return w; });
    $('#ctlNotes').replaceChildren(...frag);
    if (!notes.length) $('#ctlNotes').textContent = 'تعذر تحميل قائمة الملاحظات. افتح اللوحة عبر الموقع وليس file://.';
    $('#ctlSections').replaceChildren(...sections.map(n => { const r = row(n.id, n.title, '#' + n.id, (ctl.hiddenSections || []).includes(n.id), undefined); r.style.marginTop = '8px'; return r; }));
    counts();
  };
  const get = () => ({ hideAllNotes: $('#ctlHideAll').checked, hiddenNotes: $$('#ctlNotes input:not(:checked)').map(i => i.dataset.id), hiddenSections: $$('#ctlSections input:not(:checked)').map(i => i.dataset.id), animations: $('#ctlAnim').checked, floatingCta: $('#ctlCta').checked, presentButton: $('#ctlPres').checked });
  window.__mfGetControls = () => (notes.length ? get() : { ...ctl });
  $('#saveControls').addEventListener('click', () => { ctl = get(); localStorage.setItem(KEY, JSON.stringify(ctl)); toast('تم حفظ المسودة. افتح الموقع للمعاينة، ثم انشر من تبويب النشر.'); const d = $('#ctlDirty'); d.textContent = 'تم حفظ المسودة في هذا المتصفح (لم تُنشر بعد)'; d.classList.remove('on'); });
  $('#ctlHideEvery').addEventListener('click', () => $$('#ctlNotes input').forEach(i => { i.checked = false; i.dispatchEvent(new Event('change')); }));
  ['ctlHideAll', 'ctlAnim', 'ctlCta', 'ctlPres'].forEach(id => $('#' + id).addEventListener('change', mark));
  $('#ctlSearch').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); $$('#ctlNotes .ctl-item').forEach(r => r.hidden = !!q && !r.dataset.q.includes(q)); $$('#ctlNotes .ctl-group').forEach(g => g.hidden = !$$('.ctl-item', g).some(r => !r.hidden)); });
  $('#ctlShowEvery').addEventListener('click', () => { $('#ctlHideAll').checked = false; $$('#ctlNotes input').forEach(i => { i.checked = true; i.dispatchEvent(new Event('change')); }); });

  (async () => {
    let pub = {};
    try {
      const [pr, cr] = await Promise.all([fetch('index.html', { cache: 'no-store' }), fetch('portfolio-content.json', { cache: 'no-store' })]);
      if (cr.ok) pub = (await cr.json()).controls || {};
      if (pr.ok) {
        const doc = new DOMParser().parseFromString(await pr.text(), 'text/html');
        notes = [...doc.querySelectorAll(NOTE_SEL)].map((n, i) => ({ id: 'n' + String(i + 1).padStart(2, '0'), text: n.textContent.replace(/\s+/g, ' ').trim(), sec: (n.closest('section')?.querySelector('h2')?.textContent || '').trim().slice(0, 40) }));
        sections = [...doc.querySelectorAll('main > section[id]')].map(s => ({ id: s.id, title: (s.querySelector('h1,h2')?.textContent || s.id).replace(/\s+/g, ' ').trim().slice(0, 60) }));
        if (!sections.some(s => s.id === 'experience')) sections.unshift({ id: 'experience', title: 'شاهد رحلة الحملة خطوة بخطوة' });
      }
    } catch (_) {}
    notes.push({ id: 'x04', text: 'عروض Gmail توضيحية بمحتوى تجريبي. مكان الوصول الفعلي يقرره Gmail وقد يختلف.', sec: 'كيف تصل الرسالة في Gmail' }, { id: 'x05', text: 'شكل الحقل في عرض المتغيرات توضيحي، والأسماء تجريبية.', sec: 'التخصيص والمتغيرات' }, { id: 'x03', text: 'لقطة المكوّنات من المنصة الحقيقية بدون بيانات شخصية. أرقام المكوّنات (34 مكوّنًا و11 فئة) قُرئت من الصفحة بتاريخ 2 ديسمبر 2026.', sec: 'المكوّنات وصفحات المنصة' }, { id: 'x01', text: 'بطاقات «من مواصفات المنتج» تعني معلومة من صاحب المنتج لم تُراجع داخل الواجهة.', sec: 'ما قد لا تعرفه عن MailForge' }, { id: 'x02', text: 'تقدير فقط. أسعار المنافسين من صفحاتهم العامة بتاريخ القراءة وقد تتغير.', sec: 'حاسبة السعة ومرجع الأسعار' });
    ['highlights', 'components', 'gmail-arrival', 'variables-demo', 'demos', 'cost-reference'].forEach(id => { if (!sections.some(s => s.id === id)) sections.push({ id, title: { highlights: 'ما قد لا تعرفه عن MailForge', components: 'المكوّنات وصفحات المنصة', 'gmail-arrival': 'كيف تصل الرسالة في Gmail', 'variables-demo': 'التخصيص والمتغيرات', demos: 'عروض توضيحية متحركة', 'cost-reference': 'حاسبة السعة ومرجع الأسعار' }[id] }); });
    ctl = { ...ctl, ...pub, ...read() }; render();
  })();
})();
