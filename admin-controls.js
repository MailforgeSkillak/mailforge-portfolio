// Site controls tab: hide all notes or specific notes, hide sections, toggle effects.
(() => {
  const KEY = 'mailforgePortfolioControls';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOTE_SEL = '.ai-honesty,.business-caveat,.catalog-footnote,.console-note,.focus-note,.mf-note,.position-footnote,.sending-caveat,.sending-note';
  const CORE_DEFAULT = ['experience', 'story', 'solution', 'how-to-use', 'platform', 'gmail-arrival', 'templates', 'template-store', 'cost-reference', 'product-tour', 'roadmap', 'faq', 'closing'];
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

  let ctl = { hideAllNotes: false, hiddenNotes: [], hiddenSections: [], animations: true, floatingCta: true, presentButton: true, deckQrEnabled: false, deckQrUrl: '' };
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
  <section class="ctl-card"><div class="ctl-head"><div><h3>الأقسام</h3><small>إخفاء قسم يزيله من الصفحة ومن وضع العرض. «تفصيلي» يضع القسم داخل زر «تفاصيل أعمق» حتى تبقى القصة الأساسية قصيرة. «بلا عرض» يخرج القسم من شرائح العرض فقط ويبقى في الصفحة.</small></div><span class="ctl-badge" id="ctlSecCount"></span></div><div class="ctl-body" id="ctlSections"></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>المظهر والتفاعل</h3><small>الحركة والأزرار العائمة</small></div></div><div class="ctl-body">
    <div class="ctl-line"><div><b>الحركة والتأثيرات</b><small>شريط التقدم، الحركة عند التمرير، وتأثيرات البطاقات.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlAnim"><span></span></label></div>
    <div class="ctl-line"><div><b>زر «جرّب MailForge الآن»</b><small>الزر العائم أسفل الصفحة.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlCta"><span></span></label></div>
    <div class="ctl-line"><div><b>زر «وضع العرض»</b><small>يفتح الأقسام كشرائح بملء الشاشة.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlPres"><span></span></label></div>
    <div class="ctl-line"><div><b>اللغة الافتراضية للموقع</b><small>تُطبَّق على الزائر الجديد فقط؛ يبقى بإمكانه التبديل بزر اللغة أعلى الصفحة.</small></div><select id="ctlLang" style="border:1px solid #dce5f2;border-radius:10px;padding:8px 10px;font:inherit;font-size:12px"><option value="ar">العربية</option><option value="en">English</option></select></div></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>QR أول شريحة في وضع العرض</h3><small>الكود الذي يظهر أسفل شريحة البداية في وضع العرض فقط</small></div><span class="ctl-badge" id="ctlQrBadge"></span></div><div class="ctl-body"><div class="ctl-line"><div><b>إظهار الـQR</b><small>مغلق افتراضيًا. عند التشغيل يظهر الكود في أول شريحة من وضع العرض، وعند الإيقاف لا يظهر إطلاقًا.</small></div><label class="ctl-switch"><input type="checkbox" id="ctlQrOn"><span></span></label></div><div class="ctl-line"><div style="flex:1;min-width:0"><b>الرابط الذي يفتحه الـQR</b><small>أي رابط http أو https. الكود يُرسم من هذا الرابط تلقائيًا داخل الموقع.</small><input id="ctlQrUrl" type="url" dir="ltr" placeholder="https://" style="margin-top:8px;width:100%;box-sizing:border-box;border:1px solid #dce5f2;border-radius:10px;padding:9px 11px;font:12px sans-serif;direction:ltr"></div><div id="ctlQrPrev" style="flex:none;width:104px;height:104px;border:1px solid #e8eef8;border-radius:12px;background:#fff;display:grid;place-items:center;overflow:hidden"><span style="font-size:10px;color:#94a3b8">معاينة</span></div></div><div class="ctl-tools"><button type="button" class="ctl-btn" id="ctlQrDefault">الرابط الأصلي (نموذج التسجيل)</button><button type="button" class="ctl-btn" id="ctlQrTest">فتح الرابط في تبويب جديد</button></div></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>الأسعار والإجمالي</h3><small>عدّل الأسعار والخطط وسعر الصرف والحد اليومي. العرض بالجنيه المصري دائمًا.</small></div><span class="ctl-badge">EGP</span></div><div class="ctl-body" id="ctlPrice"></div></section>
  <section class="ctl-card"><div class="ctl-head"><div><h3>الألوان</h3><small>تُطبَّق على الموقع ووضع العرض وشريط الهوية وصفحة الملخص.</small></div><span class="ctl-badge" id="ctlColBadge"></span></div><div class="ctl-body" id="ctlColors"></div></section>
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
    const nh = $$('#ctlNotes input:not(:checked)').length, sh = $$('#ctlSections input.ctl-vis:not(:checked)').length, dn = $$('#ctlSections input.ctl-det:checked').length;
    $('#ctlNoteCount').textContent = $('#ctlHideAll').checked ? 'الكل مخفي' : `${notes.length - nh} ظاهرة · ${nh} مخفية`;
    $('#ctlSecCount').textContent = `${sections.length - sh} ظاهر · ${sh} مخفي · ${dn} تفصيلي`;
  };
  const row = (id, title, sub, hidden, long) => {
    const l = document.createElement('div'); l.className = 'ctl-item' + (hidden ? ' off' : ''); l.dataset.q = (title + ' ' + sub).toLowerCase();
    const t = document.createElement('div'); t.className = 'ctl-txt';
    const b = document.createElement('div'); b.className = 'ctl-t'; b.textContent = title; t.append(b);
    if (sub) { const s = document.createElement('small'); s.style.cssText = 'display:block;color:#64748b;font-size:11px'; s.textContent = sub; t.append(s); }
    const st = document.createElement('div'); st.className = 'ctl-state'; st.textContent = hidden ? 'مخفية' : 'ظاهرة';
    if (long) { const m = document.createElement('button'); m.type = 'button'; m.className = 'ctl-more'; m.textContent = 'عرض النص كاملًا'; m.addEventListener('click', () => { const o = l.classList.toggle('open'); m.textContent = o ? 'طيّ' : 'عرض النص كاملًا'; }); t.append(m); }
    t.append(st);
    const sw = document.createElement('label'); sw.className = 'ctl-switch'; const i = document.createElement('input'); i.type = 'checkbox'; i.className = 'ctl-vis'; i.dataset.id = id; i.checked = !hidden;
    i.addEventListener('change', () => { l.classList.toggle('off', !i.checked); st.textContent = i.checked ? (long !== undefined ? 'ظاهرة' : 'ظاهر') : (long !== undefined ? 'مخفية' : 'مخفي'); mark(); });
    sw.append(i, document.createElement('span')); l.append(t, sw); return l;
  };
  const DEF_QR_URL = 'https://mailforge-skillak.com/f/7a728b4d-f55e-4b4b-985d-3a2ca4faf419';
  const qrPreview = () => {
    const box = $('#ctlQrPrev'); if (!box) return;
    const url = ($('#ctlQrUrl').value || '').trim();
    box.replaceChildren();
    const msg = t => { const s2 = document.createElement('span'); s2.style.cssText = 'font-size:10px;color:#94a3b8;padding:6px;text-align:center'; s2.textContent = t; box.append(s2); };
    if (!url) return msg('لا يوجد رابط');
    const data = window.mfQrDataUrl ? window.mfQrDataUrl(url) : '';
    if (!data) return msg('تعذر رسم الكود');
    const img = new Image(); img.src = data; img.alt = 'QR'; img.style.cssText = 'width:96px;height:96px;display:block'; box.append(img);
  };
  const qrBadge = () => { const b = $('#ctlQrBadge'); if (b) b.textContent = $('#ctlQrOn').checked ? 'ظاهر في وضع العرض' : 'موقوف'; };
  const qrInit = () => {
    if (!$('#ctlQrOn')) return;
    $('#ctlQrOn').checked = ctl.deckQrEnabled === true;
    $('#ctlQrUrl').value = ctl.deckQrUrl || '';
    $('#ctlQrUrl').placeholder = DEF_QR_URL;
    qrBadge(); qrPreview();
  };
  const render = () => {
    const lg = $('#ctlLang'); if (lg && !lg.dataset.init) { lg.dataset.init = '1'; lg.value = ctl.defaultLang === 'en' ? 'en' : 'ar'; lg.addEventListener('change', mark); }
    $('#ctlHideAll').checked = !!ctl.hideAllNotes; $('#ctlAnim').checked = ctl.animations !== false; $('#ctlCta').checked = ctl.floatingCta !== false; $('#ctlPres').checked = ctl.presentButton !== false;
    qrInit();
    const groups = {}; notes.forEach(n => (groups[n.sec || 'عام'] = groups[n.sec || 'عام'] || []).push(n));
    const frag = Object.entries(groups).map(([g, list]) => { const w = document.createElement('div'); w.className = 'ctl-group'; const h = document.createElement('h4'); h.textContent = g; w.append(h, ...list.map(n => row(n.id, n.text, '', (ctl.hiddenNotes || []).includes(n.id), n.text.length > 90))); return w; });
    $('#ctlNotes').replaceChildren(...frag);
    if (!notes.length) $('#ctlNotes').textContent = 'تعذر تحميل قائمة الملاحظات. افتح اللوحة عبر الموقع وليس file://.';
    const detList = Array.isArray(ctl.detailsSections) ? ctl.detailsSections : sections.filter(x => !CORE_DEFAULT.includes(x.id)).map(x => x.id);
    const ord = Array.isArray(ctl.sectionOrder) ? ctl.sectionOrder : [];
    const secs = ord.length ? [...sections].sort((a, b2) => { const i = ord.indexOf(a.id), j = ord.indexOf(b2.id); return (i < 0 ? 999 : i) - (j < 0 ? 999 : j); }) : sections;
    const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'ctl-btn'; rb.textContent = 'استعادة الترتيب الافتراضي للأقسام'; rb.style.marginBottom = '6px'; rb.addEventListener('click', () => { ctl.sectionOrder = null; render(); mark(); });
    $('#ctlSections').replaceChildren(rb, ...secs.map(n => { const r = row(n.id, n.title, '#' + n.id, (ctl.hiddenSections || []).includes(n.id), undefined); r.style.marginTop = '8px';
      const di = document.createElement('input'); di.type = 'checkbox'; di.className = 'ctl-det'; di.dataset.id = n.id; di.checked = detList.includes(n.id); di.addEventListener('change', mark);
      const dl = document.createElement('label'); dl.className = 'ctl-switch'; dl.title = 'قسم تفصيلي: يظهر داخل زر «تفاصيل أعمق» بين أقسام القصة'; dl.append(di, document.createElement('span'));
      const dt = document.createElement('small'); dt.textContent = 'تفصيلي'; dt.style.cssText = 'font-size:10px;color:#64748b';
      const dw = document.createElement('div'); dw.style.cssText = 'display:grid;gap:3px;justify-items:center;flex:none'; dw.append(dl, dt);
      const si = document.createElement('input'); si.type = 'checkbox'; si.className = 'ctl-skip'; si.dataset.id = n.id; si.checked = (ctl.skipSlides || []).includes(n.id); si.addEventListener('change', mark);
      const sl = document.createElement('label'); sl.className = 'ctl-switch'; sl.title = 'بلا عرض: يُستبعد من شرائح وضع العرض ويبقى ظاهرًا في الصفحة'; sl.append(si, document.createElement('span'));
      const st2 = document.createElement('small'); st2.textContent = 'بلا عرض'; st2.style.cssText = 'font-size:10px;color:#64748b';
      const sw2 = document.createElement('div'); sw2.style.cssText = 'display:grid;gap:3px;justify-items:center;flex:none'; sw2.append(sl, st2);
      const mw = document.createElement('div'); mw.style.cssText = 'display:grid;gap:3px;flex:none;align-content:center';
      [['↑', -1], ['↓', 1]].forEach(([tt, d]) => { const mb = document.createElement('button'); mb.type = 'button'; mb.className = 'ctl-btn'; mb.textContent = tt; mb.style.cssText = 'padding:2px 9px;font-size:13px'; mb.title = 'نقل القسم في ترتيب الصفحة والعرض'; mb.addEventListener('click', () => { const ids = $$('#ctlSections .ctl-item').map(x => $('.ctl-vis', x).dataset.id); const i = ids.indexOf(n.id), j = i + d; if (j < 0 || j >= ids.length) return; const arr = ids.slice(); [arr[i], arr[j]] = [arr[j], arr[i]]; ctl.sectionOrder = arr; render(); mark(); }); mw.append(mb); });
      r.insertBefore(mw, r.lastElementChild); r.insertBefore(dw, r.lastElementChild); r.insertBefore(sw2, r.lastElementChild); return r; }));
    counts();
  };

  // ---- pricing + colors editors ----
  const DEFP0 = { cap: 400, fx: { rate: 53.99, date: '2026-12-02', source: 'CBE average client rate (sell)', url: 'https://www.cbe.org.eg/en/' }, note: { ar: 'أسعار تقريبية قابلة للتعديل. أسعار المنافسين بالدولار من صفحاتهم الرسمية بتاريخ 2 ديسمبر 2026 وتُحوَّل بسعر صرف مؤرَّخ (تقدير). أسعار MailForge تقريبية.', en: 'Approximate, editable prices. Competitor USD prices come from their official pages on December 2, 2026 and are converted at a dated exchange rate (estimate). MailForge prices are approximate.' },
    plans: [{ id: 'mc1', prov: 'Mailchimp', plan: 'Standard · 500 contacts', inc: 6000, price: 20, cur: 'USD', est: 1 }, { id: 'mc2', prov: 'Mailchimp', plan: 'Standard · 10,000 contacts', inc: 120000, price: 350, cur: 'USD', est: 1 }, { id: 'bv1', prov: 'Brevo', plan: 'Starter · from 5,000 emails', inc: 5000, price: 9, cur: 'USD' }, { id: 'bv2', prov: 'Brevo', plan: 'Standard', inc: 20000, price: 18, cur: 'USD', est: 1 }, { id: 'bv3', prov: 'Brevo', plan: 'Professional · from 150,000 emails', inc: 150000, price: 499, cur: 'USD' }, { id: 'mf1', prov: 'MailForge', plan: 'Monthly subscription (200 EGP)', inc: 12000, price: 200, cur: 'EGP', mf: 1, ver: 1 }, { id: 'mf2', prov: 'MailForge', plan: '6 months, 1,080 EGP total (10% off), per-month equivalent', inc: 12000, price: 180, cur: 'EGP', mf: 1, ver: 1 }, { id: 'mf3', prov: 'MailForge', plan: '12 months, 1,920 EGP total (20% off), per-month equivalent', inc: 12000, price: 160, cur: 'EGP', mf: 1, ver: 1 }],
    packs: [{ ar: 'الأساسية · 10 تصميمات', en: 'Basic · 10 designs', price: 199 }, { ar: 'الاحترافية · 25 تصميمًا', en: 'Professional · 25 designs', price: 399 }, { ar: 'الشاملة · 60 تصميمًا مع سلاسل متابعة', en: 'Complete · 60 designs with follow-up series', price: 699 }] };
  const DEFC = { primary: '#2563EB', secondary: '#457EF7', accent: '#00A6F4', success: '#00BC7D', warning: '#FE9A00', bg: '#0D1321', panel: '#181F2F', panel2: '#1F293A', text: '#F8FAFC', muted: '#99A6B8' };
  const CLAB = { primary: 'الأساسي', secondary: 'الثانوي', accent: 'التمييز', success: 'النجاح', warning: 'التحذير', bg: 'خلفية الصفحة', panel: 'خلفية البطاقات', panel2: 'خلفية ثانوية', text: 'لون النص', muted: 'نص خافت' };
  const DEFP = DEFP0; DEFP.plans = DEFP.plans.filter(r => r.mf); delete DEFP.fx;
  let ext = { pricing: null, colors: null };
  const clone = o => JSON.parse(JSON.stringify(o));
  const mkIn = (v, type, cb, w) => { const i = document.createElement('input'); i.type = type || 'text'; i.value = v; if (type === 'number') i.step = 'any'; i.style.cssText = 'border:1px solid #dce5f2;border-radius:10px;padding:8px 10px;font:inherit;font-size:12px;min-width:0;width:' + (w || '100%'); i.addEventListener('input', () => { cb(i.value); mark(); applyPreview(); }); return i; };
  const lab = (t, el) => { const l = document.createElement('label'); l.style.cssText = 'display:grid;gap:4px;font-size:11px;color:#64748b'; l.append(t, el); return l; };
  const applyPreview = () => { try { document.documentElement.style.setProperty('--ctl-prev', '1'); } catch (_) {} };
  const buildExtra = () => {
    const P = ext.pricing = clone({ ...DEFP, ...(ctl.pricing || {}), fx: { ...DEFP.fx, ...((ctl.pricing || {}).fx || {}) }, note: { ...DEFP.note, ...((ctl.pricing || {}).note || {}) } });
    P.plans = clone((ctl.pricing || {}).plans || DEFP.plans).filter(r => r.mf); delete P.fx; P.packs = clone((ctl.pricing || {}).packs || DEFP.packs);
    const root = $('#ctlPrice'); root.replaceChildren();
    const grid = (n, ...els) => { const d = document.createElement('div'); d.style.cssText = `display:grid;grid-template-columns:repeat(auto-fit,minmax(${n}px,1fr));gap:10px;margin:12px 0`; d.append(...els); return d; };
    root.append(grid(220, lab('الحد اليومي للإرسال (افتراضي 500)', mkIn(P.cap, 'number', v => P.cap = +v)))); const inf = document.createElement('p'); inf.style.cssText = 'font-size:12px;color:#5b6b85;margin:4px 0 8px;line-height:1.8'; inf.textContent = 'أسعار المنافسين وسعر الدولار تتحدث تلقائيًا (سعر الدولار عند فتح الصفحة، وأسعار المنافسين من صفحاتهم العامة عبر GitHub Actions) ولا تُعدَّل من هنا. المعدّل هنا هو أسعار MailForge فقط.'; root.append(inf);
    const h = document.createElement('h4'); h.textContent = 'خطط MailForge'; h.style.cssText = 'margin:14px 0 6px;font-size:13px;color:#2563eb'; root.append(h);
    const list = document.createElement('div'); root.append(list);
    const rows = () => { list.replaceChildren(...P.plans.map((r, ix) => { const d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:1fr 1.4fr .8fr .7fr .6fr auto;gap:8px;align-items:end;margin-bottom:8px;padding:8px;border:1px solid #e8eef8;border-radius:12px;background:' + (r.mf ? '#eef4ff' : '#f8faff'); const cur = document.createElement('select'); ['USD', 'EGP'].forEach(c => cur.add(new Option(c, c, 0, c === r.cur))); cur.style.cssText = 'border:1px solid #dce5f2;border-radius:10px;padding:8px'; cur.addEventListener('change', () => { r.cur = cur.value; mark(); }); const del = document.createElement('button'); del.type = 'button'; del.className = 'ctl-btn'; del.textContent = 'حذف'; del.addEventListener('click', () => { P.plans.splice(ix, 1); rows(); mark(); }); d.append(lab('الخدمة', mkIn(r.prov, 'text', v => r.prov = v)), lab('الخطة', mkIn(r.plan, 'text', v => r.plan = v)), lab('رسائل مشمولة', mkIn(r.inc, 'number', v => r.inc = +v)), lab('السعر شهريًا', mkIn(r.price, 'number', v => r.price = +v)), lab('العملة', cur), del); return d; })); };
    rows(); const add = document.createElement('button'); add.type = 'button'; add.className = 'ctl-btn'; add.textContent = '+ إضافة خطة'; add.addEventListener('click', () => { P.plans.push({ id: 'p' + Date.now(), prov: 'MailForge', plan: 'خطة جديدة', inc: 10000, price: 100, cur: 'EGP', mf: 1 }); rows(); mark(); }); root.append(add);
    const h2 = h.cloneNode(); h2.textContent = 'حزم القوالب (جنيه، دفعة واحدة)'; root.append(h2);
    const pk = document.createElement('div'); root.append(pk);
    const prow = () => { pk.replaceChildren(...P.packs.map((k, ix) => { const d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:1.4fr 1.4fr .6fr auto;gap:8px;align-items:end;margin-bottom:8px'; const del = document.createElement('button'); del.type = 'button'; del.className = 'ctl-btn'; del.textContent = 'حذف'; del.addEventListener('click', () => { P.packs.splice(ix, 1); prow(); mark(); }); d.append(lab('الاسم (عربي)', mkIn(k.ar, 'text', v => k.ar = v)), lab('الاسم (English)', mkIn(k.en || '', 'text', v => k.en = v)), lab('السعر', mkIn(k.price, 'number', v => k.price = +v)), del); return d; })); };
    prow(); const ap = document.createElement('button'); ap.type = 'button'; ap.className = 'ctl-btn'; ap.textContent = '+ إضافة حزمة'; ap.addEventListener('click', () => { P.packs.push({ ar: 'حزمة جديدة', en: 'New pack', price: 0 }); prow(); mark(); }); root.append(ap);
    root.append(grid(260, lab('ملاحظة السعر (عربي)', mkIn(P.note.ar, 'text', v => P.note.ar = v)), lab('Price note (English)', mkIn(P.note.en, 'text', v => P.note.en = v))));
    const rs = document.createElement('button'); rs.type = 'button'; rs.className = 'ctl-btn'; rs.textContent = 'استعادة الأسعار الافتراضية'; rs.addEventListener('click', () => { ctl.pricing = null; buildExtra(); mark(); }); root.append(rs);
    const C = ext.colors = { ...DEFC, ...(ctl.colors || {}) }; const cr = $('#ctlColors'); cr.replaceChildren();
    const cg = document.createElement('div'); cg.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0';
    Object.keys(DEFC).forEach(k => { const i = document.createElement('input'); i.type = 'color'; i.value = C[k]; i.style.cssText = 'width:100%;height:40px;border:1px solid #dce5f2;border-radius:10px;padding:2px;background:#fff'; const hx = document.createElement('code'); hx.textContent = C[k]; hx.style.fontSize = '11px'; i.addEventListener('input', () => { C[k] = i.value.toUpperCase(); hx.textContent = C[k]; pv(); mark(); }); cg.append(lab(CLAB[k], i), (() => { const w = document.createElement('div'); w.style.display = 'none'; return w; })()); const l = cg.children[cg.children.length - 2]; l.append(hx); });
    const prev = document.createElement('div'); prev.style.cssText = 'border-radius:16px;padding:18px;margin-top:6px;border:1px solid #dce5f2'; prev.innerHTML = '<b id="pvT" style="font-size:15px">معاينة حية</b><p id="pvP" style="margin:6px 0 12px;font-size:12px">بطاقة بخلفية الصفحة والنص والنص الخافت.</p><div id="pvC" style="display:inline-block;border-radius:12px;padding:10px 14px;font-size:12px;margin-inline-end:8px">بطاقة</div><span id="pvB" style="display:inline-block;border-radius:10px;padding:8px 16px;color:#fff;font-size:12px;font-weight:700">زر أساسي</span> <span id="pvS" style="color:#fff;border-radius:8px;padding:4px 10px;font-size:11px">نجاح</span> <span id="pvW" style="color:#111;border-radius:8px;padding:4px 10px;font-size:11px">تحذير</span> <span id="pvA" style="color:#fff;border-radius:8px;padding:4px 10px;font-size:11px">تمييز</span>';
    const pv = () => { prev.style.background = C.bg; $('#pvT', prev).style.color = C.text; $('#pvP', prev).style.color = C.muted; const c = $('#pvC', prev); c.style.background = C.panel; c.style.color = C.text; c.style.border = '1px solid ' + C.panel2; $('#pvB', prev).style.background = `linear-gradient(120deg,${C.primary},${C.secondary})`; $('#pvS', prev).style.background = C.success; $('#pvW', prev).style.background = C.warning; $('#pvA', prev).style.background = C.accent; $('#ctlColBadge').textContent = 'معاينة حية'; };
    const rc = document.createElement('button'); rc.type = 'button'; rc.className = 'ctl-btn'; rc.textContent = 'إعادة ألوان المنصة الافتراضية'; rc.addEventListener('click', () => { ctl.colors = null; buildExtra(); mark(); }); cr.append(cg, prev, rc); pv();
  };
  setTimeout(() => { if (!ext.pricing) buildExtra(); }, 1200);
  // ---- one-pager order + link editor ----
  const OPT = ['ما الذي تقدمه المنصة', 'الذكاء الاصطناعي', 'الإرسال', 'حزم القوالب', 'المقارنة المختصرة'];
  let opState = (Array.isArray(ctl.onePagerOrder) && ctl.onePagerOrder.length === 5) ? ctl.onePagerOrder.slice() : [0, 1, 2, 3, 4];
  let lmState = { ...(ctl.linkMap || {}) };
  const opOrder = () => opState.join() === '0,1,2,3,4' ? null : opState;
  const lmOut = () => Object.keys(lmState).length ? lmState : null;
  const extra = document.createElement('section'); extra.className = 'ctl-card';
  extra.innerHTML = '<div class="ctl-head"><div><h3>الصفحة الواحدة والروابط</h3><small>رتّب كتل صفحة one-pager، وعدّل روابط الموقع الخارجية</small></div></div><div class="ctl-body"><h4 style="margin:4px 0 8px;font-size:13px;color:#2563eb">ترتيب كتل الصفحة الواحدة</h4><div id="ctlOP"></div><button type="button" class="ctl-btn" id="ctlOPReset" style="margin-top:8px">استعادة الترتيب الافتراضي</button><h4 style="margin:18px 0 8px;font-size:13px;color:#2563eb">الروابط الخارجية</h4><small style="display:block;color:#64748b;margin-bottom:8px">اكتب رابطًا جديدًا ليحل محل القديم في كل مكان بالموقع. اترك الحقل فارغًا أو اضغط «الأصل» للعودة.</small><div id="ctlLinks">جارٍ تحميل الروابط…</div></div>';
  const secCard = $('#ctlSections').closest('.ctl-card'); (secCard || $('#ctlSections')).after(extra);
  const renderOP = () => { $('#ctlOP').replaceChildren(...opState.map((id, pos) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid #dce5f2;border-radius:10px;margin-top:6px'; const t = document.createElement('span'); t.style.flex = '1'; t.textContent = (pos + 1) + '. ' + OPT[id]; r.append(t);
    [['↑', -1], ['↓', 1]].forEach(([tt, d]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ctl-btn'; b.textContent = tt; b.style.cssText = 'padding:2px 9px'; b.addEventListener('click', () => { const j = pos + d; if (j < 0 || j > 4) return; [opState[pos], opState[j]] = [opState[j], opState[pos]]; renderOP(); mark(); }); r.append(b); }); return r; })); };
  renderOP(); $('#ctlOPReset').addEventListener('click', () => { opState = [0, 1, 2, 3, 4]; renderOP(); mark(); });
  (async () => { const box = $('#ctlLinks'); try { const html = await (await fetch('index.html', { cache: 'no-store' })).text(); const doc = new DOMParser().parseFromString(html, 'text/html'); const hs = [...new Set([...doc.querySelectorAll('a[href]')].map(x => x.getAttribute('href')).filter(h => /^(https?:|mailto:|tel:)/i.test(h)))];
    box.replaceChildren(...hs.map(h => { const r = document.createElement('div'); r.style.cssText = 'display:grid;grid-template-columns:1fr 1.3fr auto;gap:8px;align-items:center;margin-top:6px'; const o = document.createElement('code'); o.textContent = h; o.style.cssText = 'font-size:11px;direction:ltr;word-break:break-all;color:#475569'; const i = document.createElement('input'); i.type = 'url'; i.placeholder = 'رابط جديد'; i.value = lmState[h] || ''; i.style.cssText = 'border:1px solid #dce5f2;border-radius:8px;padding:7px 9px;direction:ltr;font:12px sans-serif'; i.addEventListener('input', () => { const v = i.value.trim(); if (v && v !== h) lmState[h] = v; else delete lmState[h]; mark(); }); const b = document.createElement('button'); b.type = 'button'; b.className = 'ctl-btn'; b.textContent = 'الأصل'; b.addEventListener('click', () => { i.value = ''; delete lmState[h]; mark(); }); r.append(o, i, b); return r; }));
    if (!hs.length) box.textContent = 'لا توجد روابط خارجية.'; } catch (e) { box.textContent = 'تعذر تحميل الروابط. افتح اللوحة عبر الموقع وليس file://.'; } })();
  const get = () => ({ pricing: ext.pricing && JSON.stringify(ext.pricing) !== JSON.stringify(DEFP) ? ext.pricing : null, colors: ext.colors && JSON.stringify(ext.colors) !== JSON.stringify(DEFC) ? ext.colors : null, hideAllNotes: $('#ctlHideAll').checked, hiddenNotes: $$('#ctlNotes input:not(:checked)').map(i => i.dataset.id), hiddenSections: $$('#ctlSections input.ctl-vis:not(:checked)').map(i => i.dataset.id), detailsSections: $$('#ctlSections input.ctl-det:checked').map(i => i.dataset.id), skipSlides: $$('#ctlSections input.ctl-skip:checked').map(i => i.dataset.id), sectionOrder: (() => { const cur = $$('#ctlSections .ctl-item').map(r => $('.ctl-vis', r).dataset.id); return cur.join() === sections.map(s => s.id).join() ? null : cur; })(), onePagerOrder: opOrder(), linkMap: lmOut(), defaultLang: ($('#ctlLang') && $('#ctlLang').value === 'en') ? 'en' : null, animations: $('#ctlAnim').checked, floatingCta: $('#ctlCta').checked, presentButton: $('#ctlPres').checked, deckQrEnabled: !!($('#ctlQrOn') && $('#ctlQrOn').checked), deckQrUrl: (($('#ctlQrUrl') && $('#ctlQrUrl').value) || '').trim() || null });
  window.__mfGetControls = () => (notes.length ? get() : { ...ctl });
  $('#saveControls').addEventListener('click', () => { ctl = get(); localStorage.setItem(KEY, JSON.stringify(ctl)); toast('تم حفظ المسودة. افتح الموقع للمعاينة، ثم انشر من تبويب النشر.'); const d = $('#ctlDirty'); d.textContent = 'تم حفظ المسودة في هذا المتصفح (لم تُنشر بعد)'; d.classList.remove('on'); });
  $('#ctlHideEvery').addEventListener('click', () => $$('#ctlNotes input').forEach(i => { i.checked = false; i.dispatchEvent(new Event('change')); }));
  ['ctlHideAll', 'ctlAnim', 'ctlCta', 'ctlPres'].forEach(id => $('#' + id).addEventListener('change', mark));
  if ($('#ctlQrOn')) {
    $('#ctlQrOn').addEventListener('change', () => { qrBadge(); mark(); });
    $('#ctlQrUrl').addEventListener('input', () => { qrPreview(); mark(); });
    $('#ctlQrDefault').addEventListener('click', () => { $('#ctlQrUrl').value = DEF_QR_URL; qrPreview(); mark(); });
    $('#ctlQrTest').addEventListener('click', () => { const u = ($('#ctlQrUrl').value || '').trim(); if (u) window.open(u, '_blank', 'noopener'); });
  }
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
    notes.push({ id: 'x10', text: 'سجل نشاط المنصة بياناته تجريبية للتوضيح، وتتبع الفتح تقديري.', sec: 'نشاط المنصة' }, { id: 'x09', text: 'مصدر خطوات طريقة الاستخدام: دليل المنصة، وتتبع الفتح تقديري.', sec: 'طريقة الاستخدام' }, { id: 'x08', text: 'ملاحظة المقارنة الكاملة: الأسعار تُقرأ تلقائيًا و«غير موثّق» لا تعني غياب الميزة.', sec: 'مقارنة كاملة' }, { id: 'x07', text: 'ملاحظة متجر القوالب: تم التحقق منه على صفحة الاشتراك في المنصة في 4 ديسمبر 2026، وخطوات الشراء من دليل المنصة.', sec: 'متجر القوالب' }, { id: 'x06', text: 'معلومات قائمة صفحات المنصة قُرئت من المنصة ودليلها بتاريخ 2 ديسمبر 2026 وقد تتغير لاحقًا.', sec: 'كل صفحات المنصة' }, { id: 'x04', text: 'عروض Gmail توضيحية بمحتوى تجريبي. مكان الوصول الفعلي يقرره Gmail وقد يختلف.', sec: 'كيف تصل الرسالة في Gmail' }, { id: 'x05', text: 'شكل الحقل في عرض المتغيرات توضيحي، والأسماء تجريبية.', sec: 'التخصيص والمتغيرات' }, { id: 'x03', text: 'لقطة المكوّنات من المنصة الحقيقية بدون بيانات شخصية. أرقام المكوّنات (34 مكوّنًا و11 فئة) قُرئت من الصفحة بتاريخ 2 ديسمبر 2026.', sec: 'المكوّنات وصفحات المنصة' }, { id: 'x01', text: 'بطاقات «من مواصفات المنتج» تعني معلومة من صاحب المنتج لم تُراجع داخل الواجهة.', sec: 'ما قد لا تعرفه عن MailForge' }, { id: 'x02', text: 'تقدير فقط. أسعار المنافسين من صفحاتهم العامة بتاريخ القراءة وقد تتغير.', sec: 'حاسبة السعة ومرجع الأسعار' });
    ['highlights', 'components', 'gmail-arrival', 'variables-demo', 'platform-pages', 'how-to-use', 'compare-all', 'compare-all-2', 'compare-all-3', 'demos', 'cost-reference'].forEach(id => { if (!sections.some(s => s.id === id)) sections.push({ id, title: { 'how-to-use': 'طريقة الاستخدام', 'compare-all': 'مقارنة كاملة', 'compare-all-2': 'المقارنة الكاملة (2 من 3)', 'compare-all-3': 'المقارنة الكاملة (3 من 3)', highlights: 'ما قد لا تعرفه عن MailForge', components: 'المكوّنات وصفحات المنصة', 'gmail-arrival': 'كيف تصل الرسالة في Gmail', 'variables-demo': 'التخصيص والمتغيرات', 'platform-pages': 'كل صفحات المنصة', demos: 'عروض توضيحية متحركة', 'cost-reference': 'حاسبة السعة ومرجع الأسعار' }[id] }); });
    ctl = { ...ctl, ...pub, ...read() }; render(); buildExtra();
  })();
})();
