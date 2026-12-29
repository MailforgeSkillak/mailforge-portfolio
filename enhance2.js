// MailForge portfolio layer 2: jump bar, platform highlights, animated demos, cost reference, one-pager link, English toggle.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('main'); if (!main) return;
  const E = (ar, en) => `data-en="${en.replace(/"/g, '&quot;')}">${ar}`;

  // ---------- sections ----------
  const gems = `
  <section class="section gems-section" id="highlights" data-present-title="مميزات تقنية">
    <div class="section-head center reveal"><div class="eyebrow">Under the hood</div>
      <h2 data-en="Five details that are easy to miss">خمس تفاصيل تقنية تستحق الانتباه</h2>
      <p data-en="Small engineering choices that matter for deliverability, data privacy and daily work.">اختيارات هندسية صغيرة تؤثر على الوصول والخصوصية وسهولة العمل اليومي.</p></div>
    <div class="gem-grid">
      <article class="gem reveal"><h3 data-en="One-click unsubscribe (RFC 8058)">إلغاء الاشتراك بنقرة (RFC 8058)</h3><p data-en="Messages carry a List-Unsubscribe One-Click header, in line with Google and Yahoo bulk sender requirements, besides the visible unsubscribe link.">تحمل الرسائل ترويسة List-Unsubscribe بنقرة واحدة بما يتوافق مع متطلبات Google وYahoo للمرسلين، إضافة إلى رابط الإلغاء الظاهر.</p></article>
      <article class="gem reveal"><h3 data-en="Import from Sheets, CSV and Word">استيراد من Sheets وCSV وWord</h3><p data-en="Bring contacts from a Google Sheets link, a CSV file or a Word table. Columns are detected, leading zeros are kept and duplicates are skipped.">استورد جهات الاتصال من رابط Google Sheets أو ملف CSV أو جدول Word. تُكتشف الأعمدة وتُحفظ الأصفار الأولى وتُتجاهل المكررات.</p></article>
      <article class="gem reveal"><h3 data-en="Clean resend">إعادة الإرسال النظيف</h3><p data-en="Messages flagged as probable spam show a resend button in the send log. Per the product spec, the old record is removed only after the new send succeeds.">تظهر على الرسائل المصنفة «سبام محتمل» زر إعادة إرسال في سجل الإرسال. حسب مواصفات المنتج لا يُحذف السجل القديم إلا بعد نجاح الإرسال الجديد.</p></article>
      <article class="gem reveal"><h3 data-en="Privacy-first AI">ذكاء اصطناعي يحافظ على الخصوصية</h3><p data-en="For audience suggestions, the AI only produces filter criteria. Contact data is not sent to the model; matching happens inside the system.">في اقتراح الجمهور ينتج الذكاء الاصطناعي معايير الفلترة فقط. لا تُرسل بيانات جهات الاتصال إلى النموذج، وتتم المطابقة داخل النظام.</p></article>
      <article class="gem reveal"><h3 data-en="Arabic dialect adaptation">تكييف اللهجات العربية</h3><p data-en="The writing assistant adapts message tone to the target audience: Gulf, Egyptian, Levantine or formal business Arabic.">يكيّف مساعد الكتابة صياغة الرسالة حسب الجمهور: الخليجية أو المصرية أو الشامية أو الفصحى التجارية الرسمية.</p></article>
    </div>
  </section>

  <section class="section demos-section" id="demos" data-present-title="عروض متحركة">
    <div class="section-head center reveal"><div class="eyebrow">Animated demos</div>
      <h2 data-en="See two workflows in motion">شاهد سير عمل في حركة</h2>
      <p data-en="Illustrative animations with sample data. They are not screen recordings of the live product.">رسوم متحركة توضيحية ببيانات تجريبية. ليست تسجيل شاشة للمنتج الحي.</p></div>
    <div class="demo-grid reveal">
      <div class="demo-card"><div class="demo-title"><b data-en="Drag and drop email editor">محرر الرسائل بالسحب والإفلات</b><span class="live-pill">Demo</span></div>
        <div class="dd-stage" id="ddStage"><div class="dd-palette"><span data-k="img">▣ صورة</span><span data-k="txt">¶ نص</span><span data-k="btn">▭ زر</span></div>
          <div class="dd-canvas" id="ddCanvas"><div class="dd-block dd-head">MailForge</div></div><div class="dd-hand" id="ddHand">☝</div></div>
        <button type="button" class="btn btn-ghost demo-replay" data-replay="dd"><span data-en="Replay">أعد التشغيل</span> ↻</button></div>
      <div class="demo-card"><div class="demo-title"><b data-en="Lead discovery in one click">استكشاف الشركات بضغطة</b><span class="live-pill">Demo</span></div>
        <div class="ld-stage" id="ldStage"><div class="ld-form"><span>نشاط: مراكز تدريب</span><span>المدينة: القاهرة</span><span>العدد: 3</span><b class="ld-go" id="ldGo">استكشف</b></div>
          <div class="ld-bar"><i id="ldBar"></i></div><div class="ld-results" id="ldRes"></div></div>
        <p class="demo-cap" data-en="Sample company names. The real tool shows only publicly published business emails.">أسماء شركات تجريبية. الأداة الفعلية تعرض فقط البريد المنشور علنًا للأعمال.</p>
        <button type="button" class="btn btn-ghost demo-replay" data-replay="ld"><span data-en="Replay">أعد التشغيل</span> ↻</button></div>
    </div>
  </section>`;

  const calc = `
  <section class="section calc-section" id="cost-reference" data-present-title="مرجع التكلفة">
    <div class="section-head center reveal"><div class="eyebrow">Cost reference</div>
      <h2 data-en="Sending capacity and market price reference">سعة الإرسال ومرجع أسعار السوق</h2>
      <p data-en="Approximate prices in Egyptian pounds, editable. An estimate, not an official quote or a savings promise.">أسعار تقريبية بالجنيه المصري وقابلة للتعديل. تقدير وليس عرض سعر رسميًا ولا وعدًا بالتوفير.</p>
      <p class="mf-local-note" data-en="Every competitor here is priced in US dollars. MailForge is priced in Egyptian pounds only, and payment is a manual local transfer (InstaPay, Fawry, Orange Cash, Banque Misr) confirmed by the admin. No dollar subscription and no card payment.">كل المنافسين هنا بالدولار. MailForge بالجنيه المصري فقط، والدفع محلي يدوي بالتحويل (إنستاباي، فوري، أورانج كاش، بنك مصر) بتأكيد من الإدارة. لا يوجد اشتراك بالدولار ولا دفع بالبطاقة.</p></div>
    <div class="calc-shell reveal">
      <div class="calc-in"><label for="calcVol"><b data-en="Emails per month">عدد الرسائل شهريًا</b><output id="calcOut">10,000</output></label>
        <input type="range" id="calcVol" min="1000" max="150000" step="1000" value="10000">
        <div class="calc-cap"><span data-en="Sending days needed at the configured daily limit">أيام الإرسال اللازمة وفق الحد اليومي المضبوط</span><strong id="calcBoxes">25</strong></div>
        <small data-en="The daily sending limit is set by the platform admin (the default is 500 messages per workspace per 24 hours, independent for each workspace; the value is editable in this site's admin). Days = messages / limit. Gmail and Outlook may enforce lower limits.">الحد اليومي للإرسال تضبطه إدارة المنصة (الافتراضي 500 رسالة لكل مساحة عمل خلال 24 ساعة، مستقل لكل مساحة، وقيمته قابلة للتعديل من لوحة الأدمن هنا). الأيام = عدد الرسائل ÷ الحد. وقد تفرض Gmail وOutlook حدودًا أقل.</small></div>
      <div class="calc-table" id="priceRoot"></div>
    </div>
    <p class="mf-note reveal" data-note="x02" data-en="Estimate only. Competitor prices were read from the public pages on December 2, 2026 and change often; check the official pages before comparing: mailchimp.com/pricing/marketing and brevo.com/pricing. Contact tiers and taxes differ by plan and region.">تقدير فقط. أسعار المنافسين قُرئت من صفحاتهم العامة بتاريخ 2 ديسمبر 2026 وتتغير كثيرًا؛ راجع الصفحات الرسمية قبل المقارنة: <a href="https://mailchimp.com/pricing/marketing/" target="_blank" rel="noopener">mailchimp.com/pricing/marketing</a> و<a href="https://www.brevo.com/pricing/" target="_blank" rel="noopener">brevo.com/pricing</a>. تختلف الشرائح والضرائب حسب الخطة والمنطقة.</p>
    <div class="onepager reveal"><div><b data-en="One-page summary">ملخص من صفحة واحدة</b><p data-en="Open a print-ready summary and save it as PDF to share.">افتح ملخصًا جاهزًا للطباعة واحفظه كملف PDF للمشاركة.</p></div><a class="btn btn-primary" href="one-pager.html" target="_blank" rel="noopener"><span data-en="Open summary / Save as PDF">فتح الملخص / حفظ PDF</span> ⬇</a></div>
  </section>`;
  const tpl = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content; };
  const place = (html, before) => { const a = $(before); if (a) a.before(tpl(html)); else main.append(tpl(html)); };
  if (!$('#highlights')) place(gems, '#journey');
  if (!$('#cost-reference')) place(calc, '#roadmap');
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } }), { threshold: .1 });
  $$('#highlights .reveal,#demos .reveal,#cost-reference .reveal').forEach(el => ro.observe(el));

  // ---------- calculator + price panel ----------
  const CK = 'mailforgePortfolioControls';
  const DEF_PRICING = { cap: 500, fx: { rate: 53.99, date: '2026-12-02', source: 'CBE average client rate (sell)', url: 'https://www.cbe.org.eg/en/' },
    note: { ar: 'أسعار قابلة للتعديل. أسعار المنافسين بالدولار من صفحاتهم الرسمية بتاريخ 2 ديسمبر 2026 وتُحوَّل بسعر صرف مؤرَّخ (تقدير). أسعار MailForge هي أسعار المنصة الفعلية بتاريخ 5 ديسمبر 2026.', en: 'Editable prices. Competitor USD prices come from their official pages on December 2, 2026 and are converted at a dated exchange rate (estimate). MailForge prices are the real platform prices as of December 5, 2026.' },
    plans: [
      { id: 'mc1', prov: 'Mailchimp', plan: 'Standard · 500 contacts', inc: 6000, price: 20, cur: 'USD', est: 1 },
      { id: 'mc2', prov: 'Mailchimp', plan: 'Standard · 10,000 contacts', inc: 120000, price: 350, cur: 'USD', est: 1 },
      { id: 'bv1', prov: 'Brevo', plan: 'Starter · from 5,000 emails', inc: 5000, price: 9, cur: 'USD' },
      { id: 'bv2', prov: 'Brevo', plan: 'Standard', inc: 20000, price: 18, cur: 'USD', est: 1 },
      { id: 'bv3', prov: 'Brevo', plan: 'Professional · from 150,000 emails', inc: 150000, price: 499, cur: 'USD' },
      { id: 'mf1', prov: 'MailForge', plan: 'Monthly subscription (200 EGP)', inc: 12000, price: 200, cur: 'EGP', mf: 1, ver: 1 },
      { id: 'mf2', prov: 'MailForge', plan: '6 months, 1,080 EGP total (10% off), per-month equivalent', inc: 12000, price: 180, cur: 'EGP', mf: 1, ver: 1 }, { id: 'mf3', prov: 'MailForge', plan: '12 months, 1,920 EGP total (20% off), per-month equivalent', inc: 12000, price: 160, cur: 'EGP', mf: 1, ver: 1 }],
    packs: [{ ar: 'الشركات الأساسية · 10 تصميمات', en: 'B2B Essentials · 10 designs', price: 199 }, { ar: 'الشركات الاحترافية · 25 تصميمًا', en: 'B2B Pro · 25 designs', price: 399 }, { ar: 'الشاملة · 60 تصميمًا + 20 رسالة متابعة', en: 'Enterprise & Sequences · 60 designs + 20 follow-ups', price: 699 }] };
  window.__mfDefaultPricing = DEF_PRICING;
  let ctl = {}; const rdCtl = () => { try { return JSON.parse(localStorage.getItem(CK) || 'null') || {}; } catch (_) { return {}; } };
  let AUTO = null, LIVEFX = null; const P = () => { const c = ctl.pricing || {}; const mfp = (c.plans || DEF_PRICING.plans).filter(r => r.mf); const comp = ((AUTO && AUTO.plans) || DEF_PRICING.plans.filter(r => !r.mf)).map(r => ({ ...r })); return { ...DEF_PRICING, ...c, fx: LIVEFX || (AUTO && AUTO.fx) || DEF_PRICING.fx, note: { ...DEF_PRICING.note, ...(c.note || {}) }, plans: [...comp, ...mfp], packs: c.packs || DEF_PRICING.packs }; };
  window.__mfCap = () => P().cap;
  const isEn = () => document.documentElement.lang === 'en';
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const vol = $('#calcVol');
  const render = () => {
    const root = $('#priceRoot'); if (!root) return; const p = P(), v = +(vol?.value || 10000), en = isEn(), rate = +p.fx.rate || 0;
    const egp = r => r.cur === 'USD' ? r.price * rate : +r.price;
    const tp = p.plans.filter(r => r.inc && r.price != null && !r.once); const provs = [...new Set(tp.map(r => r.prov))];
    const pick = pr => { const rows = tp.filter(r => r.prov === pr).sort((a, b) => a.inc - b.inc); let r = rows.find(x => x.inc >= v), units = 1; if (!r) { r = rows[rows.length - 1]; units = Math.ceil(v / r.inc); } return { r, units, total: egp(r) * units }; };
    const T = { h1: en ? 'Service / plan' : 'الخدمة / الخطة', h2: en ? 'Monthly price (EGP)' : 'السعر الشهري (جنيه)', h3: en ? 'Included emails' : 'الرسائل المشمولة', tot: en ? 'Approximate total' : 'الإجمالي التقريبي', mo: en ? 'per month' : 'شهريًا', yr: en ? 'per year' : 'سنويًا', ap: en ? 'Approximate' : 'أسعار تقريبية', vf: en ? 'From the platform billing page, Dec 4, 2026' : 'من صفحة الاشتراك في المنصة، 4 ديسمبر 2026', est: en ? 'estimate' : 'تقدير', pk: en ? 'MailForge template packs (one-time, EGP)' : 'حزم قوالب MailForge (دفعة واحدة، جنيه)', vol: en ? 'for' : 'لحجم', em: en ? 'emails/month' : 'رسالة شهريًا' };
    const totals = provs.map(pr => ({ pr, ...pick(pr) }));
    const best = Math.min(...totals.map(t => t.total));
    let h = `<div class="ct-h"><span>${T.h1}</span><span>${T.h2}</span></div>`;
    h += p.plans.map(r => { const sel = totals.find(t => t.r.id === r.id); return `<div class="${r.mf ? 'ct-mf' : ''}${sel ? ' ct-sel' : ''}"><span>${r.prov} · ${r.plan}${r.est ? ' <em>(' + T.est + ')</em>' : ''}<small>${r.inc ? fmt(r.inc) + ' ' + (en ? 'emails/month' : 'رسالة/شهر') : (r.once ? (en ? 'one-time license, self-hosted' : 'ترخيص مرة واحدة، استضافة ذاتية') : (en ? 'send cap set by your Gmail/Outlook account' : 'حد الإرسال من حساب Gmail/Outlook لديك'))}${r.note_en && en ? ' · ' + r.note_en : ''}</small></span><b>${r.cur === 'USD' && r.price != null ? `<span class="ct-u">$${r.price % 1 ? (+r.price).toFixed(2) : fmt(r.price)}</span><i>≈</i>` : ''}<span class="ct-e">${r.price == null ? (en ? 'price not read automatically, see official page' : 'السعر غير مقروء تلقائيًا، راجع الصفحة الرسمية') : fmt(egp(r)) + ' EGP'}</span>${r.date && !r.mf ? `<small>${en ? 'read' : 'قُرئ'} ${r.date}${r.ok === false ? (en ? ' · last good value' : ' · آخر قيمة سليمة') : ''}</small>` : ''}${r.ver ? `<small class="vf">${T.vf}</small>` : r.mf ? `<small class="ap">${T.ap}</small>` : ''}</b></div>`; }).join('');
    h += `<div class="ct-total"><div class="ct-th"><b>${T.tot}</b><span>${T.vol} ${fmt(v)} ${T.em}</span></div>` + totals.map(t => `<div class="${t.r.mf ? 'ct-mf ' : ''}${t.total === best ? 'ct-best' : ''}"><span>${t.pr}${t.units > 1 ? ' × ' + t.units : ''}<small>${t.r.plan}</small></span><b>${t.r.cur === 'USD' ? `<span class="ct-u">$${fmt(t.total / rate)}</span><i>≈</i>` : ''}<span class="ct-e">${fmt(t.total)} EGP</span> <small>${T.mo}</small><small>${t.r.cur === 'USD' ? '$' + fmt(t.total * 12 / rate) + ' ≈ ' : ''}${fmt(t.total * 12)} EGP ${T.yr}</small></b></div>`).join('') + `</div>`;
    h += `<div class="ct-packs"><b>${T.pk}</b>` + p.packs.map(k => `<div><span>${en ? (k.en || k.ar) : k.ar}</span><b>${fmt(k.price)} EGP</b></div>`).join('') + `</div>`;
    h += `<p class="ct-fx">${en ? 'Exchange rate' : 'سعر الصرف'}: 1 USD = ${(+p.fx.rate).toFixed(2)} EGP · ${p.fx.date} · <a href="${p.fx.url}" target="_blank" rel="noopener">${p.fx.source}</a> (${LIVEFX ? (en ? 'live on page load' : 'مباشر عند فتح الصفحة') : AUTO ? (en ? 'automatic, last committed value' : 'تلقائي، آخر قيمة محفوظة') : T.est}). ${AUTO ? (en ? 'Competitor prices and the rate are read automatically from their public pages once a day (last update ' + AUTO.updated + '). If a page cannot be read, the last good value is kept and its date is shown. Included-email counts marked estimate are ours.' : 'أسعار المنافسين وسعر الصرف تُقرأ تلقائيًا من صفحاتهم العامة مرة يوميًا (آخر تحديث ' + AUTO.updated + '). إذا تعذّر قراءة صفحة نبقي آخر قيمة سليمة ونعرض تاريخها. أعداد الرسائل المشمولة المكتوب عليها «تقدير» تقديرنا نحن.') : ''} ${en ? p.note.en : p.note.ar}</p>`;
    root.innerHTML = h;
    window.__mfCompare && window.__mfCompare(p, en);
  };
  const upd = () => { const v = +vol.value; $('#calcOut').textContent = v.toLocaleString('en-US'); $('#calcBoxes').textContent = Math.ceil(v / (+P().cap || 400)); render(); };
  window.__mfRenderPrices = () => { ctl = { ...rdCtl() }; upd(); };
  (async () => { try { const a = await fetch('auto-prices.json', { cache: 'no-store' }); if (a.ok) AUTO = await a.json(); } catch (_) {} try { const f = await fetch('https://open.er-api.com/v6/latest/USD'); if (f.ok) { const j = await f.json(); if (j.rates && j.rates.EGP > 0) LIVEFX = { rate: +j.rates.EGP, date: (j.time_last_update_utc || '').replace(/ \+0000$/, ' UTC'), source: 'ExchangeRate-API (open access, mid-market)', url: 'https://www.exchangerate-api.com', live: 1 }; } } catch (_) {} try { const r = await fetch('portfolio-content.json', { cache: 'no-store' }); if (r.ok) { const j = await r.json(); ctl = { ...(j.controls || {}) }; } } catch (_) {} ctl = { ...ctl, ...rdCtl() }; upd(); try { window.__mfApplyColors && window.__mfApplyColors(ctl.colors); } catch (e) { console.error(e); } try { const lm = ctl.linkMap || {}; const ap = () => { if (!Object.keys(lm).length) return; document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (lm[h] && lm[h] !== h) a.setAttribute('href', lm[h]); }); }; ap(); setTimeout(ap, 1500); setTimeout(ap, 4000); } catch (e) { console.error(e); } try { if (ctl.defaultLang === 'en' && !localStorage.getItem('mfLang') && !/[?&]lang=/.test(location.search)) window.__mfSetLang && window.__mfSetLang(true); } catch (_) {} })();
  try { const sv = localStorage.getItem('mfCalcVol'); if (sv && vol) vol.value = sv; } catch (_) {}
  vol?.addEventListener('input', () => { try { localStorage.setItem('mfCalcVol', vol.value); } catch (_) {} upd(); }); upd();
  new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  // ---------- colors (admin-controlled CSS variables) ----------
  const CMAP = { primary: ['--blue'], secondary: ['--blue-2', '--violet'], accent: ['--cyan'], success: ['--green'], warning: ['--orange'], bg: ['--bg'], panel: ['--panel'], panel2: ['--panel-2'], text: ['--text'], muted: ['--muted'] };
  const OLD = { primary: ['#2563eb', '#3b82f6'], secondary: ['#457ef7', '#3987ff'], accent: ['#00a6f4', '#38bdf8'], success: ['#00bc7d'], warning: ['#fe9a00', '#fb923c'], bg: ['#0d1321', '#0c1527'], panel: ['#181f2f', '#111e38'], panel2: ['#1f293a', '#162648'] };
  const h2r = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const origC = new WeakMap();
  const buildRe = c => { const hex = {}, rgb = {}; Object.entries(OLD).forEach(([k, arr]) => { if (!/^#[0-9a-f]{6}$/i.test((c || {})[k] || '')) return; arr.forEach(o => { hex[o] = c[k]; rgb[h2r(o).join(',')] = h2r(c[k]).join(','); }); }); return { hex, rgb }; };
  const remap = (v, m) => v.replace(/#[0-9a-f]{6}\b/gi, x => m.hex[x.toLowerCase()] || x).replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/gi, (x, r, g, b) => { const t = m.rgb[`${r},${g},${b}`]; return t ? x.replace(/\(.*/, '(' + t.replace(/,/g, ', ')) : x; });
  const walk = (rules, fn) => { for (const r of rules) { if (r.style) fn(r); if (r.cssRules) walk(r.cssRules, fn); } };
  window.__mfApplyColors = c => {
    const r = document.documentElement.style; Object.entries(CMAP).forEach(([k, vars]) => vars.forEach(v => { if (c && /^#[0-9a-f]{6}$/i.test(c[k] || '')) r.setProperty(v, c[k], 'important'); else r.removeProperty(v); })); if (c && c.secondary && c.accent) r.setProperty('--grad', `linear-gradient(120deg,${c.secondary},${c.accent})`, 'important'); else r.removeProperty('--grad');
    const m = buildRe(c), on = Object.keys(m.hex).length > 0;
    [...document.styleSheets].forEach(sh => { let rules; try { rules = sh.cssRules; } catch (_) { return; } if (!rules) return; walk(rules, rule => { const st = rule.style; let o = origC.get(rule); for (let i = 0; i < st.length; i++) { const p = st[i]; const val = st.getPropertyValue(p); if (!/#[0-9a-f]{6}|rgba?\(/i.test(val) && !(o && o[p])) continue; if (!o) { o = {}; origC.set(rule, o); } if (o[p] === undefined) o[p] = val; const nv = on ? remap(o[p], m) : o[p]; if (nv !== val) st.setProperty(p, nv, st.getPropertyPriority(p)); } }); });
    document.querySelectorAll('[style*="#"]').forEach(el => { if (el.closest('.brand-kit')) return; const o0 = el.dataset.mfOrig || (el.dataset.mfOrig = el.getAttribute('style')); el.setAttribute('style', on ? remap(o0, m) : o0); });
    document.querySelectorAll('svg [stroke^="#"],svg [fill^="#"],svg stop[stop-color]').forEach(el => ['stroke', 'fill', 'stop-color'].forEach(a => { const v = el.getAttribute(a); if (!v) return; const k = 'data-mfo-' + a; const o0 = el.getAttribute(k) || (el.setAttribute(k, v), v); el.setAttribute(a, on ? remap(o0, m) : o0); }));
  };

  // ---------- demos ----------
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let ddRun = 0, ldRun = 0;
  async function runDD() { const id = ++ddRun, cv = $('#ddCanvas'), hand = $('#ddHand'), st = $('#ddStage'); if (!cv) return;
    cv.innerHTML = '<div class="dd-block dd-head">MailForge</div>';
    const steps = [['img', '<div class="dd-block dd-img">▣</div>'], ['txt', '<div class="dd-block dd-txt"><i></i><i></i><i class="s"></i></div>'], ['btn', '<div class="dd-block dd-btn">ابدأ الآن</div>']];
    for (const [k, html] of steps) { if (id !== ddRun) return; const src = $(`.dd-palette [data-k="${k}"]`), a = src.getBoundingClientRect(), b = cv.getBoundingClientRect(), s = st.getBoundingClientRect();
      hand.style.opacity = 1; hand.style.transition = 'none'; hand.style.transform = `translate(${a.left - s.left + 8}px,${a.top - s.top + 6}px)`; await sleep(60); hand.style.transition = 'transform .9s ease';
      src.classList.add('grab'); hand.style.transform = `translate(${b.left - s.left + b.width / 2}px,${b.bottom - s.top - 60}px)`; await sleep(950); src.classList.remove('grab');
      cv.insertAdjacentHTML('beforeend', html); cv.lastElementChild.classList.add('drop'); await sleep(500); }
    hand.style.opacity = 0; }
  async function runLD() { const id = ++ldRun, bar = $('#ldBar'), res = $('#ldRes'), go = $('#ldGo'); if (!bar) return; res.innerHTML = ''; bar.style.transition = 'none'; bar.style.width = '0'; await sleep(700); if (id !== ldRun) return;
    go.classList.add('press'); await sleep(300); go.classList.remove('press'); bar.style.transition = 'width 1.6s ease'; bar.style.width = '100%'; await sleep(1700);
    for (const r of [['Nile Skills Academy', 'info@example-nile.test'], ['Delta Training Hub', 'sales@example-delta.test'], ['Cairo Learning Co.', 'info@example-cairo.test']]) { if (id !== ldRun) return; res.insertAdjacentHTML('beforeend', `<div class="ld-row"><b>${r[0]}</b><em>${r[1]}</em></div>`); await sleep(450); } }
  $$('[data-replay]').forEach(b => b.addEventListener('click', () => b.dataset.replay === 'dd' ? runDD() : runLD()));
  const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.id === 'ddStage' ? runDD() : runLD(); } }), { threshold: .5 });
  ['#ddStage', '#ldStage'].forEach(s => { const el = $(s); el && dio.observe(el); });

  // ---------- jump bar ----------
  const jumps = [['story', 'المشكلة', 'Problem'], ['market', 'السوق', 'Market'], ['solution', 'الحل', 'Solution'], ['platform', 'المنصة', 'Platform'], ['ai', 'الأدوات', 'Tools'], ['business', 'التسعير', 'Pricing'], ['evidence', 'الأدلة', 'Evidence'], ['roadmap', 'خارطة الطريق', 'Roadmap']]
  const jb = document.createElement('nav'); jb.className = 'jump-bar'; jb.setAttribute('aria-label', 'انتقال سريع');
  jb.innerHTML = jumps.map(j => `<a href="#${j[0]}" data-en="${j[2]}">${j[1]}</a>`).join('');
  const hdr = $('.site-header'); hdr?.after(jb);
  // scroll the active pill into view horizontally WITHOUT touching page scroll
  // (Element.scrollIntoView with block:'nearest' still scrolled the page and
  // canceled the smooth anchor scroll to top - the back-to-start bug, 3 Dec)
  const centerPill = a => {
    if (jb.scrollWidth <= jb.clientWidth) return;
    const max = jb.scrollWidth - jb.clientWidth;
    const start = Math.min(Math.max(a.offsetLeft - (jb.clientWidth - a.offsetWidth) / 2, 0), max);
    const rtl = getComputedStyle(jb).direction === 'rtl';
    jb.scrollTo({ left: rtl ? start - max : start });
  };
  // reveal only after the hero: fixed, so it reserves no space under the header
  const heroEl = $('.hero'); let jbRaf = 0;
  const jbSync = () => { jbRaf = 0; const hh = ($('.site-header') || {}).offsetHeight || 82;
    const lim = heroEl ? heroEl.offsetTop + heroEl.offsetHeight - hh - 8 : 400;
    jb.classList.toggle('jb-on', window.scrollY > lim); };
  const jbOnScroll = () => { if (!jbRaf) jbRaf = requestAnimationFrame(jbSync); };
  addEventListener('scroll', jbOnScroll, { passive: true }); addEventListener('resize', jbOnScroll); jbSync();
  const jio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('a', jb).forEach(a => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); if (on) centerPill(a); }); }), { rootMargin: '-35% 0px -55% 0px' });
  jumps.forEach(j => { const s = $('#' + j[0]); s && jio.observe(s); });

  // ---------- English toggle (full dictionary translation) ----------
  let DICT = null; fetch('en-dict.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { DICT = j || {}; if (document.body.classList.contains('is-en')) { applyLang(true); window.__mfSyncChips && window.__mfSyncChips(); window.__mfBuildDots && window.__mfBuildDots(); } }).catch(() => { DICT = {}; });
  const origT = new Map(), origA = new Map();
  const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  const origD = new Map();
  const applyDataEn = en => { $$('[data-en]').forEach(el => { if (!origD.has(el)) origD.set(el, el.innerHTML); el.innerHTML = en ? el.dataset.en : origD.get(el); }); };
  const applyLang = en => {
    if (!DICT) return;
    applyDataEn(en);
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = []; let n; while ((n = tw.nextNode())) nodes.push(n);
    nodes.forEach(nd => {
      const v = nd.nodeValue; if (!v) return;
      const t = v.replace(/\s+/g, ' ').trim(); if (!t) return;
      if (en) { const tr = DICT[t]; if (tr && tr !== t) { if (!origT.has(nd)) origT.set(nd, v); nd.nodeValue = v.replace(t, tr); } }
      else if (origT.has(nd)) { nd.nodeValue = origT.get(nd); origT.delete(nd); }
    });
    $$('*').forEach(el => { if (el.closest('.pres-tools')) return; ATTRS.forEach(a => { const v = el.getAttribute && el.getAttribute(a); if (!v) return; const t = v.trim();
      if (en) { const tr = DICT[t]; if (tr && tr !== t) { const k = el.tagName + '#' + (el.id || '') + '.' + a + '|' + t; if (!origA.has(el)) origA.set(el, {}); const o = origA.get(el); if (!(a in o)) o[a] = v; el.setAttribute(a, tr); } }
      else if (origA.has(el) && a in origA.get(el)) { el.setAttribute(a, origA.get(el)[a]); delete origA.get(el)[a]; } }); });
    const tt = $('title'); if (tt) { const t = tt.textContent.trim(); if (en) { const tr = DICT[t]; if (tr) { if (!origA.has(tt)) origA.set(tt, {}); origA.get(tt).text = tt.textContent; tt.textContent = tr; } } else if (origA.has(tt) && origA.get(tt).text) { tt.textContent = origA.get(tt).text; delete origA.get(tt).text; } }
  };
  window.__mfRetranslate = () => { if (document.body.classList.contains('is-en')) applyLang(true); };
  window.__mfT = t => { if (!DICT || !document.body.classList.contains('is-en')) return t; const tr = DICT[String(t).replace(/\s+/g, ' ').trim()]; return tr || t; };
  window.__mfArabicLeft = () => { const out = []; const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { const p = n.parentElement; if (!p || p.closest('[hidden],.pres-panel,.pres-tools')) continue; if (p.closest('[style]') && /display:\s*none/.test(p.closest('[style]').getAttribute('style') || '')) continue; const t = (n.nodeValue || '').replace(/\s+/g, ' ').trim(); if (/[\u0600-\u06FF]/.test(t)) out.push(t); } return out; };
  const tgl = document.createElement('div'); tgl.className = 'lang-switch'; tgl.setAttribute('role', 'group'); tgl.setAttribute('aria-label', 'اللغة / Language');
  tgl.innerHTML = '<button type="button" data-lang="ar" aria-label="العربية">AR</button><i aria-hidden="true">|</i><button type="button" data-lang="en" aria-label="English">EN</button>';
  (hdr || document.body).append(tgl);
  const syncTgl = () => { const en = document.body.classList.contains('is-en'); $$('button', tgl).forEach(b => { const on = (b.dataset.lang === 'en') === en; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); };
  function setLang(en) { const html = document.documentElement;
    if (en) applyLang(true); else applyLang(false);
    html.lang = en ? 'en' : 'ar'; html.dir = en ? 'ltr' : 'rtl'; document.body.classList.toggle('is-en', en); syncTgl();
    $$('.pp10-open.present-btn').forEach(b => { b.textContent = en ? 'Presentation mode' : 'وضع العرض'; });
    if (en) { const tt = $('title'); if (tt && !origA.get(tt)?.text) { if (!origA.has(tt)) origA.set(tt, {}); origA.get(tt).text = tt.textContent; } document.title = 'MailForge by Skillak — Email Campaigns & Smart Automation Platform'; }
    try { localStorage.setItem('mfLang', en ? 'en' : 'ar'); } catch (_) {} window.__mfSyncChips && window.__mfSyncChips(); window.__mfBuildDots && window.__mfBuildDots(); }
  tgl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setLang(b.dataset.lang === 'en'); });
  syncTgl();
  window.__mfSetLang = setLang;
  try { if (localStorage.getItem('mfLang') === 'en') setLang(true); } catch (_) {}
  if (/[?&]lang=en/.test(location.search)) setLang(true);
  window.__mfApplyControls && window.__mfApplyControls({});
})();

/* layer 3: real platform palette kit + presentation fit-to-screen */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const addKit = () => {
    const hp = $('.how-present'); if (!hp || $('.brand-kit')) return;
    const sw = [['Primary', '#2563EB'], ['Secondary', '#1F41AC'], ['Accent', '#00A6F4'], ['Success', '#00BC7D'], ['Warning', '#FE9A00'], ['Dark', '#0D1321']];
    const d = document.createElement('div'); d.className = 'brand-kit reveal visible'; d.setAttribute('aria-label', 'ألوان واجهة MailForge');
    d.innerHTML = '<div class="bk-head"><img src="assets/mailforge-logo.png" alt="" loading="lazy" width="512" height="512"><div><b>ألوان واجهة MailForge</b><small>القيم الفعلية من منصة MailForge. اضغط أي لون لنسخه</small></div></div><div class="bk-swatches">' +
      sw.map(([n, h]) => `<button type="button" data-hex="${h}" style="--c:${h}"><i></i>${n}<small>${h}</small></button>`).join('') + '</div>';
    hp.before(d);
    $$('.bk-swatches button', d).forEach(b => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.dataset.hex).catch(() => {}); const s = $('small', b), o = s.textContent; s.textContent = 'تم النسخ ✓'; setTimeout(() => s.textContent = o, 1200); }));
  };
  addKit(); setTimeout(addKit, 800);

  // presentation: each slide fills the screen at full size; long slides scroll inside themselves (no scaling, no sub-slides)
  let cur = null;
  const bar = () => $('.pres-bar');
  const reset = () => { if (cur) { [...cur.children].forEach(k => k.style.zoom = ''); cur.classList.remove('pres-center'); cur.removeAttribute('data-scroll'); } cur = null; };
  const layout = sec => {
    cur = sec; if (!sec) return;
    [...sec.children].forEach(k => k.style.zoom = '');
    sec.style.overflowY = 'auto';
    const hidden = document.body.classList.contains('pres-bar-hidden');
    const b = bar(); const bh = hidden ? 0 : ((b && b.offsetHeight) || 56);
    const top = document.body.classList.contains('pres-dock-top');
    sec.style.removeProperty('padding-top'); sec.style.removeProperty('padding-bottom');
    if (bh) { if (top) sec.style.setProperty('padding-top', (bh + 14) + 'px', 'important'); else sec.style.setProperty('padding-bottom', (bh + 14) + 'px', 'important'); }
    const fits = sec.scrollHeight <= sec.clientHeight + 2;
    sec.classList.toggle('pres-center', fits);
    sec.dataset.scroll = fits ? '0' : '1';
  };
  const run = () => { if (document.body.classList.contains('presenting')) requestAnimationFrame(() => setTimeout(() => layout($('main > section.pres-cur')), 400)); else reset(); };
  new MutationObserver(m => { if (m.some(x => x.target.classList?.contains('pres-cur') || x.target === document.body || x.target.tagName === 'SECTION')) run(); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  addEventListener('resize', run); addEventListener('orientationchange', () => setTimeout(run, 300));
  let tx = null; addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { capture: true, passive: true });
  addEventListener('touchend', e => { tx = null; }, true);
})();

/* layer 4: platform pages coverage (Components etc.), verified read-only on the live platform */
(() => {
  const hl = document.querySelector('#highlights'); if (!hl || document.querySelector('#components')) return;
  const s = document.createElement('section'); s.className = 'section components-section'; s.id = 'components'; s.dataset.presentTitle = 'المكوّنات وصفحات المنصة';
  const card = (t, p) => `<article class="gem"><h3>${t}</h3><p>${p}</p></article>`;
  s.innerHTML = `<div class="section-head center"><span class="eyebrow">PLATFORM PAGES / COMPONENTS</span><h2>المكوّنات: صمّم الجزء مرة واحدة وأعد استخدامه</h2><p>صفحة «المكوّنات» في المنصة تحفظ الأجزاء المتكررة من الرسالة (الرأس والتذييل والزر والتوقيع) لتدرجها في أي قالب بضغطة واحدة.</p></div>
  <div class="comp-wrap"><figure class="comp-shot"><img src="assets/components-shot.svg" alt="صفحة المكوّنات المشتركة في منصة MailForge" loading="lazy" width="1000" height="604"><figcaption>لقطة حقيقية من صفحة /components في المنصة (بدون بيانات شخصية).</figcaption></figure>
  <ul class="comp-list"><li><b>34 مكوّنًا جاهزًا</b> من فريق MailForge، مصنفة في 11 فئة: Branding وArabic وEvents وNewsletter وContent وMarketing وTransactional وActions وSignatures وCompliance وLayout.</li><li><b>6 أنواع:</b> رأس الرسالة، تذييل، بطاقة، زر، توقيع، ومكوّن مخصص.</li><li>أضف أي مكوّن جاهز إلى «مكوّناتي» ثم عدّله كما تريد، أو احفظ أي عنصر من المحرر كمكوّن.</li><li>المكوّنات المقفلة لا تُحذف ولا يتغير اسمها بالخطأ، ومكوّنات الفريق تظهر لكل أعضاء مساحة العمل.</li><li>عدّادات في أعلى الصفحة: المكوّنات، المشتركة مع الفريق، المقفلة، وإجمالي العناصر.</li></ul></div>
  <div class="gem-grid comp-more">${card('هويات الإرسال', 'أنشئ أكثر من هوية (اسم مُرسِل واسم تجاري وشعار) على نفس حساب Gmail المربوط، واختر الهوية عند إنشاء كل رسالة. تغيير الاسم لا يضمن الوصول إلى Inbox.')}${card('الوسائط', 'صور وملفات PDF أقل من 15 ميجابايت مع نسخة PNG شفافة اختيارية. رفع الفيديو غير متاح حاليًا.')}${card('نسخة احتياطية للمستلمين', 'جهات الاتصال محفوظة على الجهاز، وتوجد نسخة احتياطية واستعادة لنقلها إلى جهاز آخر، مع تصدير CSV.')}${card('اختبار A/B للعناوين', 'نصف المجموعة يستلم العنوان A والنصف الآخر B، ثم تقارن الفتح والنقرات. وتنقل نماذج الاشتراك المشتركين إلى سلاسل ترحيب حتى 10 رسائل.')}</div><p class="mf-note reveal" data-note="x03" data-en="The Components screenshot is from the real platform, with no personal data. Figures (34 components, 11 categories) were read from the page on December 2, 2026.">لقطة المكوّنات من المنصة الحقيقية بدون بيانات شخصية. أرقام المكوّنات (34 مكوّنًا و11 فئة) قُرئت من الصفحة بتاريخ 2 ديسمبر 2026.</p>`;
  hl.after(s);
})();

/* layer 5: Gmail arrival (mock-up) + variables demo */
(() => {
  const anchor = document.querySelector('#components'); if (!anchor || document.querySelector('#gmail-arrival')) return;
  const ver = '';
  const g = document.createElement('section'); g.className = 'section gmail-section'; g.id = 'gmail-arrival'; g.dataset.presentTitle = 'كيف تصل الرسالة في Gmail';
  g.innerHTML = `<div class="section-head center"><span class="eyebrow">GMAIL ARRIVAL</span><h2 data-en="How a MailForge message arrives in Gmail">كيف تصل رسالة MailForge في Gmail</h2><p data-en="Two message types, two typical looks: a personal (transactional) message and a promotional one. Illustrative mock-ups with dummy content, not a screenshot of a real inbox.">نوعان من الرسائل ومظهران معتادان: رسالة شخصية (معاملات) ورسالة ترويجية. التصاميم أدناه توضيحية بمحتوى تجريبي، وليست لقطة من صندوق بريد حقيقي.</p></div>
  <div class="gm-tabs" role="tablist"><button class="gm-tab on" data-gm="personal" data-en="Personal message">رسالة شخصية</button><button class="gm-tab" data-gm="promo" data-en="Promotional message">رسالة ترويجية</button></div>
  <div class="gm-stage">
    <div class="gm-mock gm-inbox" aria-label="Inbox mock-up"><div class="gm-top"><b>Gmail</b><span class="gm-demo" data-en="Illustrative mock-up">توضيحي</span></div>
      <div class="gm-cats"><span class="gm-cat" data-cat="primary"><i></i><span data-en="Primary">الرئيسية</span></span><span class="gm-cat" data-cat="promotions"><i></i><span data-en="Promotions">العروض الترويجية</span></span><span class="gm-cat dim"><i></i><span data-en="Social">الشبكات الاجتماعية</span></span></div>
      <div class="gm-rows"><div class="gm-row" data-for="personal"><span class="gm-av">م</span><div><b>MailForge Demo</b><small data-en="Your registration is confirmed">تأكيد تسجيلك في البرنامج</small></div><time>9:12</time></div>
        <div class="gm-row" data-for="promo"><span class="gm-av promo">%</span><div><b>MailForge Demo</b><small data-en="25% off, this week only (demo)">خصم 25% هذا الأسبوع فقط (تجريبي)</small></div><time>9:12</time><em class="gm-tag" data-en="Promotions tab">تبويب العروض</em></div>
        <div class="gm-row ghost"><span class="gm-av ghost"></span><div><b></b><small></small></div></div><div class="gm-row ghost"><span class="gm-av ghost"></span><div><b></b><small></small></div></div></div></div>
    <div class="gm-mock gm-open" aria-label="Opened message mock-up"><div class="gm-top"><b data-en="Opened message">الرسالة مفتوحة</b><span class="gm-demo" data-en="Illustrative mock-up">توضيحي</span></div>
      <div class="gm-hd"><span class="gm-av big">م</span><div><b>MailForge Demo</b><small>&lt;sender@example.com&gt; <span class="gm-unsub" data-for="promo" data-en="· Unsubscribe">· إلغاء الاشتراك</span></small><small data-en="to: Sara (demo recipient)">إلى: سارة (مستلمة تجريبية)</small></div></div>
      <div class="gm-body" data-for="personal"><h4 data-en="Your registration is confirmed">تأكيد تسجيلك في البرنامج</h4><p data-en="Hello Sara, we confirm your seat in the program starting next week. Details are below.">مرحبًا سارة، نؤكد لك مقعدك في البرنامج الذي يبدأ الأسبوع القادم. التفاصيل أدناه.</p><div class="gm-btn" data-en="View details">عرض التفاصيل</div><small class="gm-foot" data-en="Unsubscribe link at the bottom of the message">رابط إلغاء الاشتراك في أسفل الرسالة</small></div>
      <div class="gm-body promo" data-for="promo"><div class="gm-hero" data-en="25% OFF">خصم 25%</div><h4 data-en="This week only: new templates for your team">هذا الأسبوع فقط: قوالب جديدة لفريقك</h4><p data-en="Hello Sara, use the code DEMO25 before Friday. Demo text, not a real offer.">مرحبًا سارة، استخدمي الكود DEMO25 قبل يوم الجمعة. نص تجريبي وليس عرضًا حقيقيًا.</p><div class="gm-btn" data-en="Shop now">تسوّقي الآن</div><small class="gm-foot" data-en="Unsubscribe link at the bottom of the message">رابط إلغاء الاشتراك في أسفل الرسالة</small></div></div>
  </div>
  <div class="gem-grid gm-facts">
    <article class="gem">${ver}<h3 data-en="Personal vs promotional">شخصية أم ترويجية؟</h3><p data-en="In Compose and Campaigns you choose the type. Personal adds no bulk-mail headers and keeps the unsubscribe link inside the message. Promotional adds bulk-mail headers and a signed one-click unsubscribe in Gmail.">في «إنشاء رسالة» و«الحملات» تختار النوع. الشخصية لا تضيف ترويسات البريد الجماعي وتُبقي رابط إلغاء الاشتراك داخل الرسالة. الترويجية تضيف ترويسات البريد الجماعي وإلغاء اشتراك موقّعًا بنقرة واحدة في Gmail.</p></article>
    <article class="gem">${ver}<h3 data-en="Promotions tab is normal">تبويب العروض طبيعي</h3><p data-en="Gmail decides where a message lands. A promotional message may appear in the Promotions tab instead of Primary. That is normal and it is not spam. MailForge cannot guarantee a tab or the inbox, and provider acceptance does not confirm inbox delivery.">يقرر Gmail أين تصل الرسالة. قد تظهر الرسالة الترويجية في تبويب «العروض الترويجية» بدل «الرئيسية»، وهذا طبيعي وليس سبامًا. لا تستطيع MailForge ضمان تبويب معيّن أو الوارد، وقبول المزوّد ليس تأكيدًا بوصول الرسالة للوارد.</p></article>
    <article class="gem">${ver}<h3 data-en="What MailForge does to help">ما تفعله MailForge للمساعدة</h3><p data-en="A pre-send check scores the content out of 100 (inbox-ready, medium risk or high spam risk) with a fix for every warning, and sends a test copy to your own connected mailbox so you can see where it landed. The platform does not read your mailbox, so you check the folder yourself.">فحص ما قبل الإرسال يمنح المحتوى درجة من 100 (جاهز للوارد، خطر متوسط، أو خطر سبام مرتفع) مع حل لكل تنبيه، ويرسل نسخة اختبار إلى بريدك المربوط لترى أين وصلت. المنصة لا تقرأ صندوق بريدك، فتتأكد من المجلد بنفسك.</p></article>
    <article class="gem">${ver}<h3 data-en="Sender and unsubscribe">المُرسِل وإلغاء الاشتراك</h3><p data-en="The sender address is your own connected Gmail or Outlook address and cannot be faked. Every send includes open and click tracking and a one-click unsubscribe link.">عنوان المُرسِل هو بريد Gmail أو Outlook المربوط ولا يمكن تزييفه. يتضمن كل إرسال تتبع الفتح والنقر ورابط إلغاء اشتراك بضغطة.</p></article></div>
  <p class="mf-note reveal" data-note="x04" data-en="The Gmail views are labelled mock-ups with dummy content. Real placement (Primary, Promotions or Spam) is decided by Gmail and can differ.">عروض Gmail أعلاه تصميمات توضيحية بمحتوى تجريبي. مكان الوصول الفعلي (الرئيسية أو العروض أو السبام) يقرره Gmail وقد يختلف.</p>`;
  anchor.after(g);
  const setGm = k => { g.querySelectorAll('.gm-tab').forEach(b => b.classList.toggle('on', b.dataset.gm === k)); g.querySelectorAll('[data-for]').forEach(e => e.hidden = e.dataset.for !== k && !e.classList.contains('ghost')); g.querySelectorAll('.gm-cat').forEach(c => c.classList.toggle('active', c.dataset.cat === (k === 'promo' ? 'promotions' : 'primary'))); g.dataset.gm = k; };
  g.querySelectorAll('.gm-tab').forEach(b => b.addEventListener('click', () => setGm(b.dataset.gm))); setGm('personal');

  const v = document.createElement('section'); v.className = 'section variables-section'; v.id = 'variables-demo'; v.dataset.presentTitle = 'التخصيص والمتغيرات';
  v.innerHTML = `<div class="section-head center"><span class="eyebrow">VARIABLES</span><h2 data-en="Personalization: one template, every name">التخصيص: قالب واحد، وكل مستلم باسمه</h2><p data-en="Insert a recipient field in the text, subject, button label or link. When you send, each recipient gets their own value, and the fallback value fills any gap.">أدرج حقل اسم المستلم في النص أو الموضوع أو نص الزر أو الرابط، وعند الإرسال يحصل كل مستلم على قيمته، وتملأ القيمة الافتراضية أي فراغ.</p></div>
  <div class="vr-wrap"><div class="vr-demo" aria-live="polite"><div class="vr-label" data-en="Template (illustrative field)">القالب (حقل توضيحي)</div><div class="vr-line"><span data-en="Hello">مرحبًا</span> <span class="vr-chip">{<span data-en="recipient name">اسم المستلم</span>}</span><span>،</span></div>
    <div class="vr-arrow">↓</div><div class="vr-label" data-en="What each recipient receives">ما يصل لكل مستلم</div><div class="vr-line out"><span data-en="Hello">مرحبًا</span> <b id="vrName">سارة</b><span>،</span></div><div class="vr-fb"><small id="vrFb" data-en="Value found in the recipient table">القيمة موجودة في جدول المستلمين</small></div></div>
    <ul class="vr-list"><li>${ver}<b data-en="13 field types">13 نوع حقل</b> <span data-en="(text, number, date, email, link, image, color, rich text…) with categories and favorites.">(نص، رقم، تاريخ، بريد، رابط، صورة، لون، نص منسّق…) مع تصنيفات ومفضلة.</span></li><li>${ver}<b data-en="Sample and fallback values">قيم تجريبية وافتراضية</b> <span data-en="so the preview is realistic and “Dear ,” never appears.">لمعاينة واقعية ولتجنّب ظهور «عزيزي ،» فارغة.</span></li><li>${ver}<b data-en="Real usage counter and JSON import/export">عدّاد استخدام حقيقي واستيراد/تصدير JSON</b></li><li>${ver}<b data-en="Individual privacy mode">وضع الخصوصية «فردي»</b> <span data-en="sends a separate message to each person and is required when using variables.">يرسل رسالة منفصلة لكل شخص وهو مطلوب عند استخدام المتغيرات.</span></li><li>${ver}<b data-en="Fields from recipient data">حقول من بيانات المستلم</b> <span data-en="name, organization, track, program, week, city, governorate, free tags and custom data.">الاسم والمؤسسة والمسار والبرنامج والأسبوع والمدينة والمحافظة ووسوم وبيانات مخصصة.</span></li></ul></div>
  <p class="mf-note reveal" data-note="x05" data-en="The field chip is illustrative: the exact placeholder syntax was not read on the platform, and the names in the demo are dummy data.">شكل الحقل في العرض توضيحي: لم تُقرأ صيغة الحقل الدقيقة على المنصة، والأسماء في العرض تجريبية.</p>`;
  g.after(v);
  const names = [['سارة', 'Sara', 0], ['أحمد', 'Ahmed', 0], ['ليلى', 'Laila', 0], ['عزيزي العميل', 'Dear customer', 1]];
  let i = 0; const nm = v.querySelector('#vrName'), fb = v.querySelector('#vrFb');
  const tick = () => { i = (i + 1) % names.length; const n = names[i], en = document.documentElement.lang === 'en'; nm.classList.add('swap'); setTimeout(() => { nm.textContent = en ? n[1] : n[0]; fb.dataset.en = n[2] ? 'No value for this recipient, the fallback is used' : 'Value found in the recipient table'; fb.textContent = en ? fb.dataset.en : (n[2] ? 'لا توجد قيمة لهذا المستلم، تُستخدم القيمة الافتراضية' : 'القيمة موجودة في جدول المستلمين'); nm.classList.remove('swap'); }, 260); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(tick, 2200);
})();

/* layer 6: every platform page (coverage from the live audit, 2 Dec 2026) */
(() => {
  const anchor = document.querySelector('#variables-demo'); if (!anchor || document.querySelector('#platform-pages')) return;
  const PG = [
    ['لوحة التحكم', 'Dashboard', 'نشاط الإرسال الفعلي وجهات الاتصال والقوالب المحفوظة، دون أرقام وهمية، مع «طريق الخمس دقائق» لأول رسالة.', 'Real sending activity, contacts and saved templates, no fake numbers, plus a five-minute path to the first message.'],
    ['القوالب', 'Templates', '146 قالبًا بالعربية والإنجليزية بستة تنسيقات، قائمة بدء سريع (فارغ، مصمم ذكي، استيراد HTML أو Word أو JSON، مكوّنات محفوظة)، مجلدات ومفضلة، مشاركة بالبريد (مشاهد أو معلّق أو معدّل)، نشر للفريق، قفل القالب، وحتى 30 نسخة محفوظة، وشارات لنوع الرسالة (شخصي أو خدمي) وفلتر جاهزية وترتيب حسب عدد الأقسام وتبويب للقوالب المشتراة.', '146 Arabic and English templates in six layouts, a quick-start menu (blank, AI designer, import HTML, Word or JSON, saved components), folders and favorites, sharing by email (viewer, commenter, editor), publish to team, template lock, and up to 30 saved versions, plus a message-type badge (personal or service), a readiness filter, sorting by section count and a purchased-templates tab.'],
    ['المكوّنات', 'Components', '34 مكوّنًا جاهزًا في 11 فئة و6 أنواع، تُضاف إلى «مكوّناتي» وتُعدَّل، مع مكوّنات مقفلة ومشتركة مع الفريق.', '34 ready-made components in 11 categories and 6 types, added to “my components” and editable, with locked and team-shared components.'],
    ['إنشاء رسالة', 'Compose', 'اختيار المستلمين أو الوسوم، الجدولة، القالب والعنوان مع مؤشر جودة العنوان وكلمات السبام، مرفقات حتى 10 ملفات (24 ميجابايت)، نسخ CC وBCC، هوية الإرسال، نوع الحملة، نوع الرسالة (شخصية أو ترويجية)، ووضع الخصوصية (فردي أو نسخة مخفية).', 'Pick recipients or tags, schedule, choose template and subject with a subject-quality and spam-word indicator, up to 10 attachments (24 MB), CC and BCC, sending identity, campaign type, message type (personal or promotional) and privacy mode (individual or hidden copy).'],
    ['الرسائل', 'Messages log', 'سجل كل رسالة حسب المنصة (Gmail أو Outlook) مع أُرسلت وفشلت والفتح والنقر، المجدولة المعلقة، المعاينة، وإعادة الإرسال. حالة «سبام محتمل» تقدير بعد ثلاث ساعات دون فتح وليست تأكيدًا.', 'A log of every message by platform (Gmail or Outlook) with sent, failed, opens and clicks, pending scheduled messages, preview and resend. “Possible spam” is an estimate after three hours without an open, not a confirmation.'],
    ['الحملات', 'Campaigns', 'قائمة تجهيز الحملة، رسائل فردية مجدولة بحالات (مسودة، مجدولة، مرسلة، فاشلة)، إعادة الإرسال لمن لم يفتح، سجل التسليم، وصفحة نتائج لكل حملة.', 'A campaign prep checklist, scheduled individual messages with statuses (draft, scheduled, sent, failed), resend to non-openers, delivery log and a results page per campaign.'],
    ['الأتمتة', 'Automation', 'أربعة أقسام: رسائل متتابعة بفواصل زمنية، ردود تلقائية عند أول فتح أو نقر، اختبار عنوانين A/B، ورسائل ترحيب لنماذج الاشتراك. كل رسالة تختار لها قالبًا من مكتبتك ولا يُقبل محتوى حر خارج القوالب المصممة، مع بطاقات إحصاء لكل قسم وثمانية سيناريوهات جاهزة وتنبيه واضح قبل التشغيل عند غياب حساب إرسال مربوط. واسم المستلم يُستبدل بقيمته في اختبارات العنوانين A/B.', 'Four sections: sequences with time gaps, automatic replies on the first open or click, A/B tests of two subject lines, and welcome messages for signup forms. Every message picks a template from your library and content outside the designed templates is not accepted, with stat cards per section, eight ready blueprints and a clear warning before launch when no sending account is connected. The recipient name is substituted in A/B subject tests too.'],
    ['المستلمون', 'Recipients', 'جهات اتصال ومجموعات ووسوم وحقول مخصصة، تصدير CSV، نسخة احتياطية واستعادة، استيراد من CSV أو Excel أو Google Sheets، ومساعد جمهور بالذكاء الاصطناعي.', 'Contacts, groups, tags and custom fields, CSV export, backup and restore, import from CSV, Excel or Google Sheets, and an AI audience assistant.'],
    ['المتغيرات', 'Variables', 'مكتبة حقول التخصيص: 13 نوعًا وتصنيفات ومفضلة وقيم تجريبية وافتراضية وعدّاد استخدام واستيراد وتصدير JSON.', 'The personalization field library: 13 types, categories, favorites, sample and fallback values, a usage counter and JSON import and export.'],
    ['التحليلات', 'Analytics', 'فترات 7 و14 و30 و90 يومًا، تصدير CSV، ملخص تنفيذي، نشاط الإرسال اليومي، توزيع حالات التسليم، أكثر نطاقات المستلمين، أفضل العناوين، وأكثر الروابط نقرًا. تستثني رسائل الاختبار، والفتح تقديري.', '7, 14, 30 and 90 day periods, CSV export, an executive summary, daily sending activity, delivery status split, top recipient domains, top subjects and most-clicked links. Test messages are excluded, and opens are an estimate.'],
    ['الوسائط', 'Media', 'صور وملفات PDF أقل من 15 ميجابايت مع نسخة PNG شفافة اختيارية وروابط قابلة للنسخ. رفع الفيديو غير متاح، وقد يتمكن من يملك الرابط من فتح الملف.', 'Images and PDFs under 15 MB with an optional transparent PNG copy and copyable links. Video upload is not available, and anyone with the link may open the file.'],
    ['السجل', 'Activity log', 'سجل النشاط والتدقيق لمساحة العمل. عرضه وتصديره صلاحيتان في مصفوفة الأدوار. لم تُعرض محتوياته هنا لأنها تحوي عناوين حقيقية.', 'The workspace activity and audit log. Viewing and exporting it are permissions in the roles matrix. Its contents are not shown here because they contain real addresses.'],
    ['الإرسال', 'Sending', 'ربط Gmail أو Outlook، سعة الإرسال المتبقية في آخر 24 ساعة (حد مشترك)، هويات إرسال متعددة باسم وبريد رد وشعار، رسالة اختبار، وفصل الاتصال بسحب الصلاحية.', 'Connect Gmail or Outlook, remaining send capacity over the last 24 hours (a shared limit), multiple sending identities with name, reply-to and logo, a test message, and disconnect to revoke access.'],
    ['الفريق والصلاحيات', 'Team and permissions', 'مساحات عمل متعددة، خمسة أدوار ومصفوفة صلاحيات كاملة، دعوات (اختُبرت بإيميل مؤكد في 5 ديسمبر وتعمل)، وتغيير أدوار ونقل ملكية.', 'Multiple workspaces, five roles with a full permissions matrix, invitations (tested with a verified email on 5 December and working), role changes and ownership transfer.'],
    ['الدليل', 'Guide', '16 قسمًا مرتّبة على هيئة رحلة متدرجة من الخطوة الأولى إلى ما بعد الإرسال، ويُفتح للمستخدم المسجّل فقط. ويضم التكاملات: WooCommerce وZapier وMake وGoogle Sheets وإضافة WordPress وإضافة Gmail وWebhooks وواجهة برمجية، ودليل الاستخدام على الموبايل.', '16 sections ordered as a staged journey from the first step to what comes after sending, open to signed-in users only. It covers integrations: WooCommerce, Zapier, Make, Google Sheets, a WordPress plugin, a Gmail add-on, webhooks and an API, plus a mobile usage guide.'],
    ['الدعم', 'Support', 'مركز دعم بطلبات جديدة ومتابعة المحادثة، مع عدّاد الطلبات النشطة والردود غير المقروءة، وتصفية الكل والنشطة والمغلقة، وإشعار عند رد الفريق.', 'A support center with new requests and conversation follow-up, counters for active requests and unread replies, All, Active and Closed filters, and a notification when the team replies.'],
    ['البيانات والخصوصية', 'Data and privacy', 'جدول احتفاظ بالبيانات، وصف ما يُخزَّن، جهات استقبال الأحداث (Zapier وMake وWebhooks)، وتعهد بعدم بيع قوائم المستلمين أو تأجيرها.', 'A data retention table, what is stored, event receivers (Zapier, Make, webhooks), and a pledge not to sell or rent recipient lists.'],
    ['الاشتراك والدفع', 'Subscription and payment', 'الاشتراكات المدفوعة مفعّلة: 200 جنيه شهريًا، و1,080 جنيهًا لستة شهور (180 شهريًا، خصم 10%)، و1,920 جنيهًا لسنة كاملة (160 شهريًا، خصم 20%). الدفع يدوي حاليًا: إنستاباي وفوري وأورانج كاش وتحويل بنكي (بنك مصر)، مع سجل مدفوعات وتأكيد من الإدارة. الدفع بالبطاقة غير متاح.', 'Paid subscriptions are active: 200 EGP per month, 1,080 EGP for 6 months (180 per month, 10% off) and 1,920 EGP for a full year (160 per month, 20% off). Payment is manual for now: InstaPay, Fawry, Orange Cash and bank transfer (Banque Misr), with a payment history and admin confirmation. Card payment is not available.'],
    ['الإعدادات', 'Settings', 'خمسة تبويبات: الملف الشخصي، الإرسال، اللغة والواجهة، التكاملات، الأمان والبيانات. تبويب الأمان والبيانات يضم تنزيل بيانات الحساب (أول 5000 سجل)، وتنظيف البيانات بحسب الفترة (الإشعارات وسجل الإرسال والحملات وجهات الاتصال وطلبات الاشتراك)، وحذف كل بيانات الخادم؛ وتبويب التكاملات يضم ربط Zapier وMake ومفتاح الواجهة البرمجية. التبويب المفتوح يظهر في رابط الصفحة، مع شريط للتغييرات غير المحفوظة.', 'Five tabs: profile, sending, language and interface, integrations, and security and data. Security and data holds downloading account data (first 5,000 records), cleaning data by period (notifications, send log, campaigns, contacts, signup requests) and deleting all server data; integrations holds the Zapier and Make connections and an API key. The open tab sits in the page URL, with an unsaved-changes bar.'],
    ['المحذوفات', 'Trash', 'القوالب وجهات الاتصال المحذوفة تظهر هنا للاستعادة، ولا ضمان للمسح الآلي بعد 30 يومًا.', 'Deleted templates and contacts appear here for restore, with no guarantee of automatic wipe after 30 days.']
  ];
  const s = document.createElement('section'); s.className = 'section pages-section'; s.id = 'platform-pages'; s.dataset.presentTitle = 'كل صفحات المنصة';
  s.innerHTML = `<div class="section-head center"><span class="eyebrow">ALL PLATFORM PAGES</span><h2 data-en="Every page in the platform">كل صفحة في المنصة</h2><p data-en="The 20 sidebar pages, reordered around the daily workflow; each one was read on the live platform on December 2, 2026.">صفحات القائمة الجانبية العشرون، وقد أُعيد ترتيبها حول سير العمل اليومي؛ كل صفحة قُرئت على المنصة الحية بتاريخ 2 ديسمبر 2026.</p></div>
  <div class="pg-grid">${PG.map((p, i) => `<article class="pg-card"><span class="pg-n">${String(i + 1).padStart(2, '0')}</span><h3 data-en="${p[1]}">${p[0]}</h3><p data-en="${p[3]}">${p[2]}</p></article>`).join('')}</div>
  <p class="mf-note reveal" data-note="x06" data-en="Facts on this list were read from the platform pages and its Guide on December 2, 2026. The platform changes, so features and prices may differ later. The admin panel link in the sidebar is for platform admins and is not described here.">معلومات هذه القائمة قُرئت من صفحات المنصة ودليلها بتاريخ 2 ديسمبر 2026. المنصة تتطور، فقد تختلف الميزات والأسعار لاحقًا. رابط لوحة الإدارة في القائمة الجانبية مخصص لمسؤولي المنصة ولا يُشرح هنا.</p>`;
  anchor.after(s);
})();

/* layer 7: templates store, rebuilt against the platform Guide (2 Dec 2026) */
(() => {
  const sec = document.querySelector('#template-store'); if (!sec || sec.dataset.v7) return; sec.dataset.v7 = 1; sec.dataset.presentTitle = 'متجر القوالب';
  const D = (ar, en) => `data-en="${en.replace(/"/g, '&quot;')}">${ar}`;
  const pk = [['حزمة الشركات الأساسية', 'B2B Essentials Bundle', '10 تصميمات', '10 designs', 199, 'B2B ESSENTIALS'], ['حزمة الشركات الاحترافية', 'B2B Pro Templates Suite', '25 تصميمًا', '25 designs', 399, 'B2B PRO · MOST CHOSEN'], ['الحزمة الشاملة وسلاسل المتابعة', 'B2B Enterprise & Sequences Mega Pack', '60 تصميمًا + 20 رسالة جاهزة لسلاسل المتابعة', '60 designs + 20 ready follow-up series emails', 699, 'B2B ENTERPRISE & SEQUENCES']];
  const steps = [['افتح «الاشتراك والدفع» ثم انزل إلى قسم «متجر القوالب». المتجر جزء من MailForge نفسها، بلا متجر خارجي.', 'Open “Billing” and scroll to “Template store”. The store is part of MailForge itself, with no external shop.'], ['قارن الحزم الثلاث. كل تصميم موجود بالعربية والإنجليزية.', 'Compare the three packs. Every design exists in Arabic and English.'], ['«معاينة»: نموذج بعلامة مائية بالعربية أو الإنجليزية مع قائمة التصميمات داخل الحزمة.', '“Preview”: a watermarked sample in Arabic or English, with the list of designs inside the pack.'], ['«اشترِ»: اختر طريقة الدفع الظاهرة في النافذة (إنستاباي أو فوري أو أورانج كاش أو تحويل بنكي عبر بنك مصر) وانسخ بيانات الحساب.', '“Buy”: pick a payment method shown in the window (InstaPay, Fawry, Orange Cash or a bank transfer to Banque Misr) and copy the account details.'], ['حوّل المبلغ بالضبط، اكتب اسمك ورقم العملية أو الإيصال، واضغط «دفعت — ابعت الطلب». تظهر لك رقم الطلب والحزمة «قيد المراجعة».', 'Transfer the exact amount, enter your name and the transfer or receipt number, and press “I paid, send the order”. You get an order number and the pack shows “under review”.'], ['الإدارة تراجع التحويل وتؤكده، ثم يصلك إشعار. تظهر الحزمة في «القوالب ← قوالبك المشتراة» ويظهر زر «حمّل الآن» في «طلباتي من المتجر».', 'The admin reviews and confirms the transfer, then you get a notification. The pack appears in “Templates, your purchased templates” and a “Download now” button appears in “My store orders”.']];
  sec.innerHTML = `<div class="section-head mf-section-head reveal"><div class="eyebrow">Template Store · EGP</div>
    <h2 ${D('متجر القوالب داخل MailForge، <span>من الشراء إلى التحميل.</span>', 'The template store inside MailForge, <span>from purchase to download.</span>')}</h2>
    <p ${D('متجر القوالب يعمل الآن على صفحة الاشتراك والدفع في المنصة. حزم قوالب بالعربية والإنجليزية تشتريها بالتحويل المحلي، ثم تحمّلها بعد موافقة الإدارة.', 'The template store is now live on the platform Billing page. Arabic and English template packs you buy by local transfer, then download after the admin approves.')}</p></div>
    <div class="mf-store-grid">${pk.map((k, i) => `<article class="mf-card mf-plan${i === 1 ? ' featured' : ''} reveal"><span class="mf-plan-label">${k[5]}</span><h3 ${D(k[0], k[1])}</h3><div class="mf-price"><strong>${k[4]}</strong><span ${D('ج.م · دفعة واحدة', 'EGP · one-time')}</span></div><small class="usd-line" data-egp="${k[4]}"></small><p ${D(k[2] + '. كل تصميم بالعربية والإنجليزية، قابل للتعديل داخل MailForge مع ملفات للتحميل.', k[3] + '. Each design in Arabic and English, editable inside MailForge, with downloadable files.')}</p></article>`).join('')}</div>
    <div class="mf-card reveal" style="margin-top:16px">
      <div class="mf-card-top"><span class="mf-card-kicker">B2B · COMMERCIAL USE · 490 / 890 EGP</span></div>
      <h3 ${D('حزم B2B للاستخدام التجاري: 490 ج.م و890 ج.م', 'B2B commercial-use packs: 490 EGP and 890 EGP')}</h3>
      <p ${D('حزمتا B2B في المتجر بسعر 490 ج.م و890 ج.م، وأسماء الطلبات تحمل «ترخيص تجاري كامل» و«استخدام غير محدود داخل نشاط المشتري».', 'Two B2B packs in the store at 490 EGP and 890 EGP; the order names carry «ترخيص تجاري كامل» (full commercial licence) and «استخدام غير محدود داخل نشاط المشتري» (unlimited use within the buyer&apos;s own business).')}</p>
      <p ${D('«الترخيص التجاري يسمح للمشتري باستخدام القوالب في الرسائل التي يرسلها لعملائه أو لعملاء شركته، وتسليم التصميم النهائي للعميل كجزء من خدمة. ولا يسمح بإعادة بيع القوالب نفسها، ولا بتوزيعها كملفات أو كمكتبة، ولا باستخدامها من أطراف أخرى غير المشتري وفريقه.»', '«The commercial licence lets the buyer use the templates in the messages they send to their own customers or their company&apos;s customers, and hand the final design to a client as part of a service. It does not allow reselling the templates themselves, distributing them as files or as a library, or use by parties other than the buyer and their team.»')}</p>
      <p ${D('الحزم المشتراة بملكية دائمة فور تفعيلها، دون اشتراك شهري لتلك القوالب، وتظل متاحة للاستخدام والتنزيل داخل حساب المشتري.', 'Purchased packs come with permanent ownership as soon as they are activated: no monthly subscription for those templates, and they stay available to use and download inside the buyer&apos;s account.')}</p>
    </div>
    <div class="gem-grid" style="display:grid;gap:12px;margin-top:18px"><article class="gem reveal"><h3 ${D('كيف تحصل المستخدم على القوالب', 'How a user gets the templates')}</h3><ol style="margin:8px 0 0;padding-inline-start:20px;display:grid;gap:8px;line-height:1.8">${steps.map(t => `<li ${D(t[0], t[1])}</li>`).join('')}</ol></article>
    <article class="gem reveal"><h3 ${D('حدود وضمانات', 'Limits and protections')}</h3><ul style="margin:8px 0 0;padding-inline-start:20px;display:grid;gap:8px;line-height:1.8"><li ${D('الدفع يدوي حاليًا: إنستاباي وفوري وأورانج كاش وتحويل بنكي (بنك مصر). الدفع بالبطاقة غير متاح.', 'Payment is manual for now: InstaPay, Fawry, Orange Cash and bank transfer (Banque Misr). Card payment is not available.')}</li><li ${D('القوالب التي تشتريها تبقى ملكًا لك لاستخدامك الخاص حتى بعد انتهاء اشتراكك (متحقق باختبار فعلي على المنصة).', 'Templates you buy stay yours for your own use even after your subscription ends (verified by a real test on the platform).')}</li><li ${D('حساب المشتري فقط يفتح الحزمة أو يحمّلها، والطلبات المعلّقة أو المرفوضة لا تفتح شيئًا.', 'Only the buyer’s account can open or download a pack, and pending or rejected orders unlock nothing.')}</li><li ${D('النسخ المعدّلة تُحفظ في متصفحك، فصدّرها قبل تغيير الجهاز.', 'Edited copies are saved in your browser, so export them before changing device.')}</li><li ${D('المتجر لا يضيف المشترين إلى جهات اتصالك.', 'The store does not add buyers to your contacts.')}</li></ul></article></div>
    <p class="mf-note reveal" data-note="x07" ${D('تم التحقق من المتجر على صفحة «الاشتراك والدفع» في المنصة في 6 ديسمبر 2026، وخطوات الشراء الموضحة هنا مأخوذة من دليل المنصة. الأسعار بالجنيه المصري ويمكن تعديلها من لوحة الأدمن.', 'The store was checked live on the platform Billing page on 6 Dec 2026; the purchase steps shown here come from the platform Guide. Prices are in EGP and editable in the admin panel.')}</p>`;
})();

/* layer 8: full comparison, platform vs competitors and other ways (sourced, 2 Dec 2026) */
(() => {
  const anchor = document.querySelector('#business') || document.querySelector('#template-store'); if (!anchor || document.querySelector('#compare-all')) return;
  const sec = document.createElement('section'); sec.className = 'section deep-section'; sec.id = 'compare-all'; sec.dataset.presentTitle = 'مقارنة كاملة';
  anchor.after(sec);
  const NV = ['غير موثّق', 'not verified'];
  const cols = ['MailForge', 'Mailchimp', 'Brevo', 'MailerLite', 'ActiveCampaign', 'GMass', 'Mailmeteor', 'YAMM', 'Sendy', 'Sheets + Apps Script'];
  const src = { MailForge: 'mailforge-skillak.com (checked signed in)', Mailchimp: 'mailchimp.com/pricing/marketing', Brevo: 'brevo.com/pricing', MailerLite: 'mailerlite.com/pricing', ActiveCampaign: 'activecampaign.com/pricing', GMass: 'gmass.co/pricing', Mailmeteor: 'mailmeteor.com/pricing', YAMM: 'yamm.com/pricing', Sendy: 'sendy.co', 'Sheets + Apps Script': 'developers.google.com/apps-script/guides/services/quotas' };
  const rows = [
    [['يرسل من', 'Sends from'], [['صندوق Gmail أو Outlook المربوط (OAuth)', 'Your connected Gmail or Outlook mailbox (OAuth)'], NV, NV, NV, NV, ['داخل Gmail', 'Inside Gmail'], NV, ['Gmail / Google Workspace', 'Gmail / Google Workspace'], ['Amazon SES (استضافة ذاتية)', 'Amazon SES (self-hosted)'], ['Gmail عبر MailApp', 'Gmail through MailApp']]],
    [['الحد اليومي/الشهري', 'Sending limit'], [['افتراضي 500 لكل مساحة عمل/24 ساعة (يضبطه الأدمن)', 'Default 500 per workspace per 24h (admin-set)'], NV, NV, ['المجاني: 2,500 رسالة/شهر', 'Free plan: 2,500 emails/month'], ['Starter: 10,000 رسالة/شهر', 'Starter: 10,000 sends/month'], NV, ['Starter 5,000 وPremium 30,000 رسالة/شهر', 'Starter 5,000 and Premium 30,000 emails/month'], ['20 مجانًا، 400 (Gmail) أو 1,500 (Workspace) في اليوم', '20 free; 400 (Gmail) or 1,500 (Workspace) per day'], ['حدود Amazon SES', 'Amazon SES limits'], ['100 يوميًا (حساب عادي)، 1,500 (Workspace)', '100/day (consumer), 1,500/day (Workspace)']]],
    [['واجهة عربية وRTL', 'Arabic UI and RTL'], [['نعم: عربي/إنجليزي، RTL/LTR (صفحة الإعدادات)', 'Yes: Arabic/English, RTL/LTR (Settings page)'], NV, NV, NV, NV, NV, NV, NV, NV, ['لا توجد واجهة', 'No interface']]],
    [['القوالب والمحرر', 'Templates and editor'], [['146+ قالبًا عربيًا/إنجليزيًا، محرر مرئي، مكوّنات (34)', '146+ AR/EN templates, visual editor, 34 components'], NV, NV, ['3 محررات: سحب وإفلات وHTML ومبسّط', '3 editors: drag and drop, custom HTML, simple'], NV, NV, ['قوالب مشتركة (Starter)', 'Shared templates (Starter)'], ['مسودات Gmail كقوالب', 'Gmail drafts as templates'], NV, ['تكتب HTML بنفسك', 'You write the HTML yourself']]],
    [['دمج من Google Sheets', 'Mail merge from Sheets'], [['استيراد ومزامنة Sheets (حسب gid)', 'Sheets import and sync (by gid)'], NV, NV, NV, NV, ['نعم: تخصيص Mail merge', 'Yes: mail merge personalization'], ['أتمتة Sheets (Premium)', 'Sheet automations (Premium)'], NV, NV, ['نعم بكود تكتبه', 'Yes, with a script you write']]],
    [['التتبع', 'Tracking'], [['فتح ونقر', 'Opens and clicks'], NV, NV, NV, NV, ['روابط تتبع مخصّصة', 'Custom tracking links'], NV, ['فتح ونقر ورد، وإلغاء اشتراك وارتداد', 'Open, click and response, unsubscribe and bounce'], NV, ['لا يوجد جاهز', 'Nothing built in']]],
    [['الأتمتة والمتابعة', 'Automation and follow-ups'], [['صفحة أتمتة بتسلسلات وفواصل زمنية', 'Automation page with sequences and time gaps'], NV, NV, ['أتمتة ضمن المجاني', 'Automations included in Free'], ['أتمتة متعددة الخطوات (Starter)', 'Multi-step automation (Starter)'], NV, ['متابعات (Premium)', 'Follow-ups (Premium)'], NV, NV, ['بكود خاص', 'With your own code']]],
    [['الاستضافة', 'Hosting'], [['خدمة سحابية', 'Hosted service'], ['خدمة سحابية', 'Hosted service'], ['خدمة سحابية', 'Hosted service'], ['خدمة سحابية', 'Hosted service'], ['خدمة سحابية', 'Hosted service'], ['إضافة داخل Gmail', 'Gmail add-on'], NV, ['إضافة Google', 'Google add-on'], ['استضافة ذاتية على خادمك', 'Self-hosted on your server'], ['Google', 'Google']]]
  ];
  const fmt = n => Math.round(n).toLocaleString('en-US');
  window.__mfCompare = (p, en) => {
    const rate = +p.fx.rate || 0, t = en ? 1 : 0, sel = i => i;
    const usd = (v, cur) => cur === 'USD' ? `<span dir="ltr" style="display:inline-block"><b>$${v < 100 ? (+v).toFixed(v % 1 ? 2 : 0) : fmt(v)}</b> ≈ <b>${fmt(v * rate)} EGP</b></span>` : `<span dir="ltr" style="display:inline-block"><b>${fmt(v)} EGP</b></span>`;
    const from = pr => { const r = p.plans.filter(x => x.prov === pr && x.price > 0).sort((a, b) => (a.cur === 'USD' ? a.price * rate : a.price) - (b.cur === 'USD' ? b.price * rate : b.price))[0]; return r ? `${en ? 'from ' : 'من '}${usd(r.price, r.cur)}${r.once ? (en ? ' once' : ' مرة واحدة') : (en ? '/month' : '/شهر')}<small>${r.date ? (en ? 'read ' : 'قُرئ ') + r.date : ''}</small>` : null; };
    const free = { MailForge: ['200 جنيه شهريًا (باقات معروضة على المنصة)', '200 EGP per month (plans offered on the platform)'], Mailchimp: ['مجاني حتى 250 جهة اتصال', 'Free up to 250 contacts'], MailerLite: ['مجاني: 250 مشتركًا', 'Free: 250 subscribers'], YAMM: ['مجاني: 20 مستلمًا يوميًا', 'Free: 20 recipients/day'], 'Sheets + Apps Script': ['مجاني', 'Free'], Mailmeteor: ['توجد خطة مجانية', 'A free plan exists'] };
    const priceRow = cols.map(c => { const f = from(c); const fr = free[c]; return `<td>${f || (c === 'ActiveCampaign' ? (en ? 'price not read automatically, see official page' : 'السعر غير مقروء تلقائيًا، راجع الصفحة الرسمية') : (fr ? '' : NV[t]))}${fr ? `<small>${fr[t]}</small>` : ''}</td>`; });
    const groups = [[0, 1, 2, 3], [0, 4, 5, 6], [0, 7, 8, 9]];
    groups.forEach((g, gi) => {
      const head = `<tr><th>${en ? 'Feature' : 'الميزة'}</th>${g.map(i => `<th class="${i ? '' : 'cmp-mf'}">${cols[i]}</th>`).join('')}</tr>`;
      const body = `<tr><th>${en ? 'Price (USD ≈ EGP)' : 'السعر (دولار ≈ جنيه)'}</th>${g.map(i => priceRow[i]).join('')}</tr>` + rows.map(r => `<tr><th>${r[0][t]}</th>${g.map(i => { const c = r[1][i]; return `<td class="${c === NV ? 'nv' : ''}${i ? '' : ' cmp-mf'}">${c[t]}</td>`; }).join('')}</tr>`).join('');
      const box = document.querySelector('#cmpTable' + (gi ? gi + 1 : '')); if (box) box.innerHTML = `<table class="cmp-t"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    });
    const fx = document.querySelector('#cmpFx'); if (fx) fx.textContent = `${en ? 'Rate' : 'سعر الصرف'}: 1 USD = ${rate.toFixed(2)} EGP · ${p.fx.date}`;
  };
  const D = (ar, en) => `data-en="${en.replace(/"/g, '&quot;')}">${ar}`;
  sec.innerHTML = `<div class="section-head reveal"><div class="eyebrow">Full comparison</div><h2 ${D('مقارنة كاملة: المنصة والمنافسون والبدائل', 'Full comparison: the platform, competitors and other ways')}</h2><p ${D('ما توفره MailForge (بعد التحقق على المنصة) مقابل أدوات أخرى وطرق بديلة مثل دمج Gmail عبر Sheets والاستضافة الذاتية. كل خلية مصدرها الصفحة الرسمية المذكورة، وأي خلية بلا مصدر مكتوب عليها «غير موثّق».', 'What MailForge offers (checked on the platform) against other tools and alternative ways such as Gmail mail merge with Sheets and self-hosting. Every cell comes from the official page listed below, and any cell without a source says “not verified”.')}</p></div>
    <div class="cmp-wrap reveal"><div id="cmpTable"></div></div>
    <p class="mf-note reveal" id="cmpFx"></p>
    <p class="mf-note reveal" ${D('المصادر: ' + Object.values(src).join(' · '), 'Sources: ' + Object.values(src).join(' · '))}</p>`;
  [2, 3].forEach(n => { const x = document.createElement('section'); x.className = 'section deep-section'; x.id = 'compare-all-' + n; x.dataset.presentTitle = 'مقارنة كاملة ' + n; x.innerHTML = `<div class="section-head reveal"><div class="eyebrow">Full comparison ${n} / 3</div><h2 ${D('المقارنة الكاملة (' + n + ' من 3)', 'Full comparison (' + n + ' of 3)')}</h2></div><div class="cmp-wrap reveal"><div id="cmpTable${n}"></div></div><p class="mf-note reveal" ${D('«غير موثّق» تعني أننا لم نتحقق. الأسعار تُقرأ تلقائيًا من الصفحات الرسمية وتُحوَّل بسعر صرف مؤرَّخ.', '“Not verified” means we did not check. Prices are read automatically from official pages and converted at a dated rate.')}</p>`; (n === 2 ? sec : document.querySelector('#compare-all-2')).after(x); });
  sec.querySelector('h2').setAttribute('data-en', 'Full comparison (1 of 3)'); sec.querySelector('h2').innerHTML = 'المقارنة الكاملة (1 من 3): المنصة والمنافسون والبدائل';
  // page order is owned by order.js (one list, 12 Dec 2026); this script only builds sections
  if (window.__mfRenderPrices) window.__mfRenderPrices();
})();
/* brand-kit colours strip removed from the public page (admin Colors tab keeps the platform defaults) */
(() => { const rm = () => document.querySelectorAll('.brand-kit').forEach(e => e.remove()); rm(); [300, 1200, 3000].forEach(t => setTimeout(rm, t)); })();
/* more headline numbers: components, variable field types, store packs */
(() => {
  const g = document.querySelector('.mf-metric-grid'); if (!g || g.dataset.v2) return; g.dataset.v2 = 1;
  const M = [['34', 'مكوّنًا جاهزًا في 11 فئة', '34 ready-made components in 11 categories', 'رأس وتذييل وبطاقة وزر وتوقيع ومكوّن مخصص', 'Header, footer, card, button, signature and custom'], ['13', 'نوع حقل للمتغيرات', '13 variable field types', 'قيم تجريبية وبديلة واستيراد/تصدير JSON', 'Sample and fallback values, JSON import and export'], ['3', 'حزم قوالب في المتجر', '3 template packs in the store', '199 / 399 / 699 جنيه، دفعة واحدة', '199 / 399 / 699 EGP, one-time'], ['20', 'صفحة في المنصة', '20 pages in the platform', 'كل صفحات القائمة الجانبية مغطاة في الموقع', 'Every sidebar page is covered on this site']];
  g.insertAdjacentHTML('beforeend', M.map(m => `<article class="mf-metric"><strong>${m[0]}</strong><span data-en="${m[2]}">${m[1]}</span><small data-en="${m[4]}">${m[3]}</small></article>`).join(''));
  const chips = document.querySelector('.hero-chips, .hero-proof, [class*="hero"] .chips');
  const c1 = [...document.querySelectorAll('span')].find(x => x.textContent.trim() === '146+ Bilingual Templates'); if (c1) c1.insertAdjacentHTML('afterend', '<span>34 Components</span>');
  const st = document.createElement('style'); st.textContent = '@media(min-width:901px){.mf-metric-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}@media(max-width:900px){.mf-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}'; document.head.appendChild(st);
})();

/* layer 9: how to use MailForge, right after "what MailForge does" (steps checked against the platform Guide, 2 Dec 2026) */
(() => {
  const ref = document.getElementById('solution'); if (!ref || document.getElementById('how-to-use')) return;
  const sec = document.createElement('section'); sec.className = 'section deep-section'; sec.id = 'how-to-use'; sec.dataset.presentTitle = 'طريقة الاستخدام'; ref.after(sec);
  const D = (ar, en) => `data-en="${en.replace(/"/g, '&quot;')}">${ar}`;
  const S = [
    ['⎆', 'سجّل الدخول', 'Sign in', 'تابع باستخدام Google أو سجّل ببريد إلكتروني وكلمة مرور، ثم اضبط لغتك.', 'Continue with Google or sign up with an email and password, then set your language.', 'Google · Email'],
    ['✉', 'اربط Gmail أو Outlook', 'Connect Gmail or Outlook', 'عبر OAuth من صفحة «الإرسال»، دون إدخال كلمة مرور بريدك داخل MailForge.', 'Through OAuth from the “Sending” page, without typing your mailbox password into MailForge.', 'OAuth 2.0'],
    ['⇪', 'استورد المستلمين', 'Import recipients', 'من CSV أو Excel أو Google Sheets أو قائمة ملصوقة، واختر المجموعة.', 'From CSV, Excel, Google Sheets or a pasted list, and choose the group.', 'CSV · Excel · Sheets'],
    ['▦', 'اختر قالبًا وعدّله', 'Pick a template and edit it', 'من مكتبة 146 قالبًا أو قالب فارغ أو المصمم الذكي، وعدّل في المحرر المرئي مع حفظ تلقائي.', 'From the 146-template library, a blank template or the smart designer, then edit in the visual editor with autosave.', '146+ · Editor'],
    ['{ }', 'أضف المتغيرات', 'Add variables', 'ضع اسم المستلم وحقوله في النص أو العنوان أو الزر أو الرابط، وتُستبدل عند الإرسال بقيم كل مستلم.', 'Put the recipient name and fields in the text, subject, button or link, and they are replaced with each recipient’s values at send time.', '13 field types'],
    ['✓', 'افحص قبل الإرسال', 'Check before sending', 'درجة من 100 وملاحظات للتحسين، ويمكنك إرسال نسخة اختبار إلى بريدك.', 'A score out of 100 with improvement notes, and you can send a test copy to your own mailbox.', 'Score /100'],
    ['➤', 'أرسل أو جدول', 'Send or schedule', 'أرسل الآن أو حدّد موعدًا؛ الجدولة مصممة للإرسال من الخادم حتى مع إغلاق المنصة، دون ضمان للتنفيذ أو التوقيت.', 'Send now or pick a time; scheduling is designed to send from the server even if the platform is closed, with no promise of execution or timing.', 'Now · Scheduled'],
    ['↗', 'تابع النتائج', 'Track results', 'صفحة نتائج لكل حملة: مرسل ومفتوح ومنقور وفاشل ومعلّق، مع بحث وتصدير CSV. تتبع الفتح تقديري.', 'A results page for each campaign: sent, opened, clicked, failed and pending, with search and CSV export. Open tracking is an estimate.', 'CSV export']
  ];
  sec.innerHTML = `<div class="section-head reveal"><div class="eyebrow">How to use</div><h2 ${D('طريقة الاستخدام: <span>من الحساب إلى النتيجة في 8 خطوات.</span>', 'How to use it: <span>from account to result in 8 steps.</span>')}</h2><p ${D('اضغط أي خطوة أو دعها تتحرك تلقائيًا.', 'Tap any step, or let it play automatically.')}</p></div>
  <div class="how-use reveal"><div class="hu-rail">${S.map((x, i) => `<button type="button" class="hu-dot${i ? '' : ' on'}" data-i="${i}"><b>${i + 1}</b><span ${D(x[1], x[2])}</span></button>`).join('')}</div>
  <div class="hu-card" id="huCard"></div><div class="hu-bar"><i id="huBar"></i></div></div>
  <p class="mf-note reveal" data-note="x09" ${D('الخطوات من «دليل المنصة» وتم التحقق منها عليه بتاريخ 2 ديسمبر 2026. تتبع الفتح تقديري، ولا يوجد ضمان لمكان وصول الرسالة في Gmail.', 'The steps come from the platform Guide and were checked against it on 2 Dec 2026. Open tracking is an estimate, and there is no guarantee where a message lands in Gmail.')}</p>`;
  let cur = 0, timer = null; const card = sec.querySelector('#huCard'), bar = sec.querySelector('#huBar');
  const show = i => { cur = (i + S.length) % S.length; const x = S[cur], en = document.documentElement.lang === 'en'; sec.querySelectorAll('.hu-dot').forEach((d, k) => d.classList.toggle('on', k === cur)); card.innerHTML = `<div class="hu-ico">${x[0]}</div><div class="hu-txt"><small>${en ? 'Step' : 'الخطوة'} ${cur + 1} / ${S.length}</small><h3>${en ? x[2] : x[1]}</h3><p>${en ? x[4] : x[3]}</p><span class="hu-tag">${x[5]}</span></div>`; card.classList.remove('hu-in'); void card.offsetWidth; card.classList.add('hu-in'); bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; bar.style.transition = 'width 4.5s linear'; bar.style.width = '100%'; };
  const play = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) show(cur + 1); }, 4600); };
  sec.querySelectorAll('.hu-dot').forEach(d => d.addEventListener('click', () => { show(+d.dataset.i); play(); }));
  new MutationObserver(() => show(cur)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  show(0); play();
  const st = document.createElement('style'); st.textContent = '.how-use{max-width:1000px;margin:20px auto 0}.hu-rail{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.hu-dot{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:var(--muted);font:inherit;font-size:12.5px;cursor:pointer;transition:.25s}.hu-dot b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);font-size:11px}.hu-dot.on{color:#fff;border-color:var(--blue);background:rgba(37,99,235,.2)}.hu-dot.on b{background:var(--blue)}.hu-card{display:flex;gap:22px;align-items:center;margin-top:18px;padding:28px;border:1px solid rgba(255,255,255,.12);border-radius:20px;background:linear-gradient(135deg,rgba(37,99,235,.18),rgba(0,166,244,.06));min-height:170px}.hu-card.hu-in{animation:huIn .5s ease}.hu-ico{flex:0 0 84px;height:84px;border-radius:22px;display:grid;place-items:center;font-size:38px;color:#fff;background:linear-gradient(135deg,var(--blue),var(--cyan));box-shadow:0 14px 40px rgba(37,99,235,.35)}.hu-txt h3{margin:4px 0 8px;font-size:clamp(20px,2.6vw,28px)}.hu-txt p{margin:0;color:#c5d2e8;line-height:1.9}.hu-txt small{color:var(--cyan)}.hu-tag{display:inline-block;margin-top:12px;padding:4px 12px;border-radius:999px;background:rgba(0,188,125,.14);color:#6ee7b7;font-size:12px}.hu-bar{height:3px;background:rgba(255,255,255,.08);border-radius:3px;margin-top:14px;overflow:hidden}.hu-bar i{display:block;height:100%;width:0;background:var(--cyan)}@keyframes huIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@media(max-width:600px){.hu-card{flex-direction:column;text-align:center;padding:20px}.hu-dot span{display:none}.hu-dot{padding:6px}}';
  document.head.appendChild(st);
})();

/* layer 10: core story vs deeper details - collapsible "learn more" groups, admin-switchable (2 Dec 2026) */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('main'); if (!main) return;
  const CORE_DEFAULT = ['experience', 'story', 'solution', 'how-to-use', 'platform', 'gmail-arrival', 'templates', 'template-store', 'cost-reference', 'product-tour', 'roadmap', 'faq', 'closing'];
  const CTRL_KEY = 'mailforgePortfolioControls';
  const openGroups = new Set(); window.__mfLmOpen = openGroups;
  let groups = [];
  const detailsSet = () => {
    const ctl = window.__mfControlsCurrent || {};
    if (Array.isArray(ctl.detailsSections)) return new Set(ctl.detailsSections);
    try { const l = JSON.parse(localStorage.getItem(CTRL_KEY) || 'null'); if (l && Array.isArray(l.detailsSections)) return new Set(l.detailsSections); } catch (_) {}
    return new Set($$('main > section[id]').map(s => s.id).filter(id => id !== 'pres-combo' && !CORE_DEFAULT.includes(id)));
  };
  const keyOf = secs => secs.map(s => s.id).join(',');
  const setGroup = (g, state) => {
    g.secs.forEach(s => { s.classList.toggle('lm-hidden', !state); if (state) { s.classList.add('lm-just-opened'); s.querySelectorAll('.reveal').forEach(r => r.classList.add('visible')); setTimeout(() => s.classList.remove('lm-just-opened'), 700); } });
    g.div.classList.toggle('lm-open', state);
    g.div.querySelector('.lm-btn').setAttribute('aria-expanded', String(state));
    if (state) openGroups.add(g.key); else openGroups.delete(g.key);
    window.__mfBuildDots && window.__mfBuildDots();
  };
  const chipText = h => {
    const en = document.body.classList.contains('is-en');
    const t = (en && h.dataset.en) ? h.dataset.en : h.textContent;
    return t.replace(/\s+/g, ' ').trim().slice(0, 44);
  };
  const syncChips = () => groups.forEach(g => g.chipSecs.forEach((s, i) => { const h = s.querySelector('h1,h2'); if (h && g.chips[i]) g.chips[i].textContent = chipText(h); }));
  const build = () => {
    $$('.lm-divider').forEach(d => d.remove());
    $$('main > section.lm-hidden').forEach(s => s.classList.remove('lm-hidden'));
    groups = [];
    const det = detailsSet();
    let run = [];
    const flush = () => {
      if (!run.length) return;
      const secs = run; run = [];
      const div = document.createElement('div'); div.className = 'lm-divider';
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'lm-btn'; btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M12 15.5 4.5 8l1.4-1.4L12 12.7l6.1-6.1L19.5 8z"/></svg><span data-en="Deeper details">تفاصيل أعمق</span><b>' + secs.length + '</b>';
      const chips = document.createElement('div'); chips.className = 'lm-chips';
      const chipSecs = [], chipEls = [];
      secs.forEach(s => { const h = s.querySelector('h1,h2'); if (!h) return; const c = document.createElement('span'); if (h.dataset.en) c.dataset.en = h.dataset.en; c.textContent = chipText(h); chips.append(c); chipSecs.push(s); chipEls.push(c); });
      div.append(btn, chips);
      secs[0].before(div);
      const g = { key: keyOf(secs), div, secs, chipSecs, chips: chipEls };
      btn.addEventListener('click', () => setGroup(g, !div.classList.contains('lm-open')));
      groups.push(g);
      setGroup(g, openGroups.has(g.key));
    };
    $$('main > section[id]').forEach(s => { if (s.id === 'pres-combo') return; if (det.has(s.id)) run.push(s); else flush(); });
    flush();
    window.__mfBuildDots && window.__mfBuildDots();
  };
  window.__mfRebuildLM = build; window.__mfSyncChips = syncChips;
  window.__mfLmAll = state => groups.forEach(g => setGroup(g, state));
  window.__mfLmSnapshot = () => new Set(openGroups);
  window.__mfLmRestore = snap => { openGroups.clear(); [...snap].forEach(k => openGroups.add(k)); groups.forEach(g => setGroup(g, openGroups.has(g.key))); };
  // in-page links (nav, jump bar, CTAs) auto-open a collapsed group before jumping to a details section
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1); const t = id && document.getElementById(id);
    // back-to-start: drive the scroll in JS (3 Dec) - the native anchor scroll was a
    // no-op when #top sat on the sticky header, and a long smooth ride gets canceled
    // by scroll-anchoring layout shifts on very long pages (mobile). Jump instantly
    // for long distances, smooth for short ones.
    if (id === 'top') {
      e.preventDefault();
      if (window.scrollY > 15000) {
        // long jump: truly instant (CSS smooth would still animate 'auto' and can
        // be canceled by scroll anchoring) - force it off for this one jump
        const de = document.documentElement, prev = de.style.scrollBehavior;
        de.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); de.style.scrollBehavior = prev;
      } else window.scrollTo({ top: 0, behavior: 'smooth' });
      try { history.replaceState(null, '', '#top'); } catch (_) {}
      return;
    }
    if (!t || !t.classList || !t.classList.contains('lm-hidden')) return;
    const g = groups.find(g => g.secs.includes(t)); if (!g) return;
    e.preventDefault(); setGroup(g, true);
    setTimeout(() => { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch (_) {} }, 60);
  });
  // keep chip labels in sync with the language toggle
  let langT; new MutationObserver(() => { clearTimeout(langT); langT = setTimeout(syncChips, 120); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  build();
})();

/* layer 11: platform activity (3 Dec 2026) - what the platform does day to day, demo data only */
(() => {
  if (document.getElementById('platform-activity')) return;
  const ref = document.getElementById('sending-lifecycle') || document.getElementById('smart-followups');
  if (!ref) return;
  const D = (ar, en) => `data-en="${en.replace(/"/g, '&quot;')}">${ar}`;
  const FEED = [
    ['10:00', 'sched', 'المجدول السحابي يلتقط رسالة مجدولة (مصمم لدورة كل 5 دقائق تقريبًا)', 'Cloud scheduler picks up a scheduled message (designed for a cycle of about every 5 minutes)', 'sent', 'أُرسلت', 'Sent'],
    ['10:05', 'bounce', 'فحص تلقائي لتقارير ارتداد Outlook مع نفس الدورة', 'Automatic Outlook bounce-report scan on the same cycle', 'ok', 'لا ارتدادات', 'No bounces'],
    ['10:12', 'open', 'مستلم فتح الرسالة (إشارة تقديرية)', 'A recipient opened the message (estimated signal)', 'open', 'فتح', 'Opened'],
    ['10:20', 'click', 'نقرة على الزر الرئيسي داخل الرسالة', 'A click on the main button inside the message', 'click', 'نقرة', 'Clicked'],
    ['10:31', 'spam', 'رسالة لم تُفتح بعد 3 ساعات تُوسم «سبام محتمل»', 'A message unopened after 3 hours is flagged "possible spam"', 'warn', 'سبام محتمل', 'Possible spam'],
    ['10:32', 'resend', 'إعادة إرسال نظيف: النسخة الجديدة تحل محل الأصلية بعد نجاحها', 'Clean resend: the new copy replaces the original once it succeeds', 'sent', 'أُرسلت', 'Sent'],
    ['11:00', 'export', 'تصدير نتائج الحملة CSV من صفحة النتائج', 'Campaign results exported to CSV from the results page', 'ok', 'اكتمل', 'Done']
  ];
  const STATS = [
    ['24', 'رسالة في سجل اليوم', 'messages in today\'s log'],
    ['3', 'مجدولة في الانتظار', 'scheduled and pending'],
    ['58%', 'فتح تقديري', 'estimated opens'],
    ['1', 'مرتدة', 'bounced']
  ];
  const sec = document.createElement('section');
  sec.className = 'section deep-section'; sec.id = 'platform-activity'; sec.dataset.presentTitle = 'نشاط المنصة';
  sec.innerHTML = `<div class="section-head reveal"><div class="eyebrow">Platform activity</div><h2 ${D('نشاط المنصة: <span>ما يحدث داخل MailForge بعد الضغط على «إرسال».</span>', 'Platform activity: <span>what happens inside MailForge after you press “send”.</span>')}</h2><p ${D('الجدولة السحابية، فحص الارتداد، تتبع الفتح والنقر، ومعالجة السبام المحتمل — كلها تدور في الخلفية. السجل التالي ببيانات تجريبية.', 'Cloud scheduling, bounce scanning, open and click tracking and possible-spam handling all run in the background. The log below uses demo data.')}</p></div>
  <div class="act-wrap reveal"><div class="act-feed"><div class="act-live"><i></i><span ${D('سجل نشاط تجريبي — مباشر', 'Demo activity log - live')}</span></div>${FEED.map((r, i) => `<div class="act-row" style="--d:${i * .12}s"><time>${r[0]}</time><div class="act-body"><b ${D(r[2], r[3])}</b></div><span class="act-chip act-${r[4]}" ${D(r[5], r[6])}</span></div>`).join('')}</div>
  <div class="act-side">${STATS.map(s => `<div class="act-stat"><strong>${s[0]}</strong><span ${D(s[1], s[2])}</span></div>`).join('')}<p class="act-cap" ${D('أرقام توضيحية لشكل الصفحة، وليست نتائج حساب حقيقي.', 'Illustrative numbers showing the page shape, not a real account\'s results.')}</p></div></div>
  <p class="mf-note reveal" data-note="x10" ${D('سجل النشاط هنا ببيانات تجريبية لتوضيح شكل المتابعة داخل المنصة. تتبع الفتح تقديري، ولا يوجد ضمان لمكان وصول الرسالة في Gmail.', 'The activity log here uses demo data to show what tracking looks like inside the platform. Open tracking is an estimate, and there is no guarantee where a message lands in Gmail.')}</p>`;
  ref.after(sec);
  const st = document.createElement('style');
  st.textContent = '.act-wrap{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;max-width:1060px;margin:0 auto}.act-feed{border:1px solid rgba(255,255,255,.12);border-radius:18px;background:rgba(255,255,255,.03);padding:16px 18px}.act-live{display:flex;align-items:center;gap:8px;color:var(--cyan);font-size:12px;margin-bottom:12px}.act-live i{width:8px;height:8px;border-radius:50%;background:var(--success,#00BC7D);animation:actPulse 1.6s infinite}.act-row{display:flex;align-items:center;gap:14px;padding:9px 0;border-top:1px solid rgba(255,255,255,.07);opacity:0;animation:actIn .5s ease forwards;animation-delay:var(--d)}.act-row time{color:var(--muted);font:600 12px var(--latin);direction:ltr;flex:0 0 40px}.act-row b{font-weight:600;font-size:13.5px;color:#dce7f7}.act-body{flex:1}.act-chip{flex:0 0 auto;padding:3px 11px;border-radius:999px;font-size:11.5px;font-weight:700}.act-sent{background:rgba(0,188,125,.16);color:#6ee7b7}.act-ok{background:rgba(37,99,235,.16);color:#8dc1ff}.act-open{background:rgba(34,211,238,.14);color:#67e8f9}.act-click{background:rgba(249,115,22,.16);color:#fdba74}.act-warn{background:rgba(254,154,0,.16);color:#fcd34d}.act-side{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:start}.act-stat{border:1px solid rgba(255,255,255,.12);border-radius:16px;background:linear-gradient(135deg,rgba(37,99,235,.14),rgba(0,166,244,.05));padding:16px;text-align:center}.act-stat strong{display:block;font:800 26px/1.2 var(--latin);color:#fff}.act-stat span{color:var(--muted);font-size:12px}.act-cap{grid-column:1/-1;margin:0;color:var(--muted);font-size:11.5px;text-align:center}@keyframes actPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,188,125,.5)}50%{box-shadow:0 0 0 6px rgba(0,188,125,0)}}@keyframes actIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media(max-width:800px){.act-wrap{grid-template-columns:1fr}.act-row b{font-size:12.5px}}';
  document.head.appendChild(st);
})();

/* USD estimate next to EGP prices on the plan cards and template packs (live rate, fallback dated 2 Dec 2026) */
(() => {
  let rate = 53.99, live = false;
  const en = () => document.documentElement.lang === 'en';
  const fill = () => document.querySelectorAll('[data-egp]').forEach(el => { const v = +el.dataset.egp; if (!v) return; const u = v / rate; const t = u >= 100 ? Math.round(u) : u.toFixed(2).replace(/\.00$/, ''); el.textContent = en() ? `≈ $${t} (estimate at ${rate.toFixed(2)} EGP/USD${live ? ', live' : ''})` : `≈ ${t} دولار (تقدير بسعر ${rate.toFixed(2)} ج.م/دولار${live ? '، مباشر' : ''})`; });
  fill();
  fetch('https://open.er-api.com/v6/latest/USD').then(r => r.ok ? r.json() : null).then(j => { if (j && j.rates && j.rates.EGP > 0) { rate = +j.rates.EGP; live = true; fill(); } }).catch(() => {});
  new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setTimeout(fill, 1500);
})();
