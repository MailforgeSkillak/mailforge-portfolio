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
      <p data-en="Small engineering choices that matter for deliverability, data privacy and daily work. Each card shows how it was checked.">اختيارات هندسية صغيرة تؤثر على الوصول والخصوصية وسهولة العمل اليومي. كل بطاقة توضح كيف تم التحقق منها.</p></div>
    <div class="gem-grid">
      <article class="gem reveal"><span class="gem-badge spec" data-en="From product spec">من مواصفات المنتج</span><h3 data-en="One-click unsubscribe (RFC 8058)">إلغاء الاشتراك بنقرة (RFC 8058)</h3><p data-en="Messages carry a List-Unsubscribe One-Click header, in line with Google and Yahoo bulk sender requirements, besides the visible unsubscribe link.">تحمل الرسائل ترويسة List-Unsubscribe بنقرة واحدة بما يتوافق مع متطلبات Google وYahoo للمرسلين، إضافة إلى رابط الإلغاء الظاهر.</p></article>
      <article class="gem reveal"><span class="gem-badge ver" data-en="Checked on the platform">تم التحقق على المنصة</span><h3 data-en="Import from Sheets, CSV and Word">استيراد من Sheets وCSV وWord</h3><p data-en="Bring contacts from a Google Sheets link, a CSV file or a Word table. Columns are detected, leading zeros are kept and duplicates are skipped.">استورد جهات الاتصال من رابط Google Sheets أو ملف CSV أو جدول Word. تُكتشف الأعمدة وتُحفظ الأصفار الأولى وتُتجاهل المكررات.</p></article>
      <article class="gem reveal"><span class="gem-badge ver" data-en="Button checked on the platform">الزر تم التحقق منه</span><h3 data-en="Clean resend">إعادة الإرسال النظيف</h3><p data-en="Messages flagged as probable spam show a resend button in the send log. Per the product spec, the old record is removed only after the new send succeeds.">تظهر على الرسائل المصنفة «سبام محتمل» زر إعادة إرسال في سجل الإرسال. حسب مواصفات المنتج لا يُحذف السجل القديم إلا بعد نجاح الإرسال الجديد.</p></article>
      <article class="gem reveal"><span class="gem-badge spec" data-en="From product spec">من مواصفات المنتج</span><h3 data-en="Privacy-first AI">ذكاء اصطناعي يحافظ على الخصوصية</h3><p data-en="For audience suggestions, the AI only produces filter criteria. Contact data is not sent to the model; matching happens inside the system.">في اقتراح الجمهور ينتج الذكاء الاصطناعي معايير الفلترة فقط. لا تُرسل بيانات جهات الاتصال إلى النموذج، وتتم المطابقة داخل النظام.</p></article>
      <article class="gem reveal"><span class="gem-badge spec" data-en="From product spec">من مواصفات المنتج</span><h3 data-en="Arabic dialect adaptation">تكييف اللهجات العربية</h3><p data-en="The writing assistant adapts message tone to the target audience: Gulf, Egyptian, Levantine or formal business Arabic.">يكيّف مساعد الكتابة صياغة الرسالة حسب الجمهور: الخليجية أو المصرية أو الشامية أو الفصحى التجارية الرسمية.</p></article>
    </div>
    <p class="mf-note reveal" data-note="x01" data-en="Cards marked “From product spec” describe the product as specified by its owner and were not independently checked in the interface. Cards marked “Checked on the platform” were seen working on the live platform.">البطاقات المعلّمة «من مواصفات المنتج» تصف المنتج كما حدده صاحبه ولم يُتحقق منها بصريًا من الواجهة. البطاقات المعلّمة «تم التحقق» شوهدت تعمل على المنصة الحية.</p>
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
      <p data-en="An estimate, not a savings promise. MailForge sending-plan pricing is not published on this page, so no savings figure is claimed.">تقدير وليس وعدًا بالتوفير. سعر خطة الإرسال في MailForge غير منشور في هذه الصفحة، لذلك لا نذكر رقم توفير.</p></div>
    <div class="calc-shell reveal">
      <div class="calc-in"><label for="calcVol"><b data-en="Emails per month">عدد الرسائل شهريًا</b><output id="calcOut">10,000</output></label>
        <input type="range" id="calcVol" min="1000" max="150000" step="1000" value="10000">
        <div class="calc-cap"><span data-en="Sending days needed at the platform's visible cap">أيام الإرسال اللازمة وفق سقف المنصة الظاهر</span><strong id="calcBoxes">20</strong></div>
        <small data-en="The platform's Sending page shows a cap of 500 messages per rolling 24 hours, shared between Gmail and Outlook. Days = messages / 500. Gmail and Outlook may enforce lower limits.">صفحة الإرسال في المنصة تعرض سقفًا قدره 500 رسالة خلال آخر 24 ساعة، مشتركًا بين Gmail وOutlook. الأيام = عدد الرسائل ÷ 500. وقد تفرض Gmail وOutlook حدودًا أقل.</small></div>
      <div class="calc-table"><div class="ct-h"><span data-en="Reference prices (USD)">أسعار مرجعية (دولار)</span><span data-en="Starting at">تبدأ من</span></div>
        <div><span>Mailchimp Standard · 500 contacts</span><b>$20 / mo</b></div>
        <div><span>Mailchimp Standard · 10,000 contacts</span><b>$350 / mo</b></div>
        <div><span>Brevo Starter · from 5,000 emails</span><b>$9 / mo</b></div>
        <div><span>Brevo Standard</span><b>$18 / mo</b></div>
        <div><span>Brevo Professional · from 150,000 emails</span><b>$499 / mo</b></div>
        <div class="ct-mf"><span data-en="MailForge template packs (one-time, per this site)">حزم قوالب MailForge (دفعة واحدة، حسب هذا الموقع)</span><b>199 / 399 / 699 EGP</b></div></div>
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

  // ---------- calculator ----------
  const vol = $('#calcVol'); const upd = () => { const v = +vol.value; $('#calcOut').textContent = v.toLocaleString('en-US'); $('#calcBoxes').textContent = Math.ceil(v / 500); };
  vol?.addEventListener('input', upd); upd();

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
  const jumps = [['story', 'القصة', 'Story'], ['audience', 'القطاعات', 'Sectors'], ['catalog', 'مميزات المنصة', 'Features'], ['ai', 'أدوات AI', 'AI tools'], ['highlights', 'تفاصيل تقنية', 'Highlights'], ['cost-reference', 'التكلفة', 'Cost'], ['template-store', 'متجر القوالب', 'Templates'], ['roadmap', 'خارطة الطريق', 'Roadmap']];
  const jb = document.createElement('nav'); jb.className = 'jump-bar'; jb.setAttribute('aria-label', 'انتقال سريع');
  jb.innerHTML = jumps.map(j => `<a href="#${j[0]}" data-en="${j[2]}">${j[1]}</a>`).join('');
  const hdr = $('.site-header'); hdr?.after(jb);
  const jio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('a', jb).forEach(a => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); if (on && jb.scrollWidth > jb.clientWidth) a.scrollIntoView({ inline: 'center', block: 'nearest' }); }); }), { rootMargin: '-35% 0px -55% 0px' });
  jumps.forEach(j => { const s = $('#' + j[0]); s && jio.observe(s); });

  // ---------- English toggle ----------
  const H2 = { story: 'The story began with an everyday problem.', solution: 'From scattered tools to one system.', 'problem-deep': 'The problem is not sending one email; it is running the whole system.', audience: 'One product, different workflows.', 'use-cases': 'Same features, a different journey for each sector.', platform: 'Each layer has a role in the campaign journey.', templates: 'A template library that speaks each business’s language.', blueprints: 'Start a campaign flow in one click.', 'smart-followups': 'Smarter follow-ups, fewer annoying emails.', catalog: 'What is inside MailForge? Section by section.', ai: 'AI does not live in a separate window; it works inside the workflow.', 'ai-details': 'Twelve AI tools, each where it is needed.', journey: 'The user journey from start to improvement.', 'product-tour': 'From the product interface, the idea is clear.', technology: 'A good experience starts with an operable admin.', pwa: 'A phone experience close to an app, from the first tap.', 'sending-lifecycle': 'From connecting an account to tracking results: how a message moves through the system.', positioning: 'We do not need to copy every platform; we serve a different context.', competition: 'Who competes with MailForge, and what space can it take?', market: 'A wide market, but the start must be specific.', moat: 'The hard-to-copy advantage is built with use.', business: 'Ongoing value, matched by an ongoing subscription.', 'template-store': 'The template store inside MailForge, no outside platforms.', roadmap: 'Where do we stand today, and where are we heading?', expansion: 'What can be added once the base is proven? A disciplined expansion map.', faq: 'Key questions about MailForge and what it actually offers.', closing: 'We make email communication simpler, smarter and better organized.' };
  const NAV = { '#story': 'Story', '#problem-deep': 'Problem & solution', '#catalog': 'Platform details', '#templates': 'Templates', '#blueprints': 'Automation', '#ai': 'AI', '#template-store': 'Store', '#competition': 'Competitors', '#roadmap': 'Future' };
  const MAP = [['[data-editable="heroTitleMain"]', 'Every message has a journey.'], ['[data-editable="heroTitleAccent"]', 'Every journey deserves a system.'], ['[data-editable="heroLead"]', 'From scattered tools to one bilingual workspace that helps stores, companies, service teams and agencies design email campaigns, organize audiences, automate follow-ups and read results.'],
    ['.hero-actions .btn-primary', 'Start the journey ↓'], ['.hero-actions .btn-ghost', 'Visit the live platform ↗'], ['.header-cta', 'Explore the platform ↗'], ['.mf-float-cta', 'Try MailForge now ↗'], ['.scroll-hint', 'Scroll to explore'], ['.present-btn', '▶ Presentation mode'], ['.back-to-top', '↑'],
    ['.mf-metric:nth-child(1) span', 'bilingual email templates'], ['.mf-metric:nth-child(2) span', 'AI helper tools'], ['.mf-metric:nth-child(3) span', 'ready automation scenarios'], ['.mf-metric:nth-child(4) span', 'supported email providers'],
    ['.mf-metric:nth-child(1) small', 'Arabic / English · six design styles'], ['.mf-metric:nth-child(2) small', 'from planning to analysis and improvement'], ['.mf-metric:nth-child(3) small', 'added as drafts for review'], ['.mf-metric:nth-child(4) small', 'Gmail and Outlook via OAuth 2.0'],
    ['.hero-lead + .hero-actions', null]];
  const orig = new Map(); const textTargets = () => { const out = [];
    MAP.forEach(([sel, en]) => { const el = $(sel); if (el && en) out.push([el, en]); });
    $$('#mainNav a').forEach(a => NAV[a.getAttribute('href')] && out.push([a, NAV[a.getAttribute('href')]]));
    Object.entries(H2).forEach(([id, en]) => { const h = $('#' + id + ' h2'); if (h) out.push([h, en]); });
    $$('[data-en]').forEach(el => out.push([el, el.dataset.en]));
    return out; };
  const banner = document.createElement('div'); banner.className = 'lang-banner'; banner.hidden = true; banner.textContent = 'English summary view: headings, key facts and the new sections are translated. Detailed body text stays in Arabic.';
  document.body.append(banner);
  const tgl = document.createElement('button'); tgl.type = 'button'; tgl.className = 'lang-toggle'; tgl.textContent = 'EN'; tgl.setAttribute('aria-label', 'Switch language'); (hdr || document.body).append(tgl);
  function setLang(en) { const html = document.documentElement;
    textTargets().forEach(([el, t]) => { if (!orig.has(el)) orig.set(el, el.innerHTML); el.innerHTML = en ? t : orig.get(el); });
    html.lang = en ? 'en' : 'ar'; html.dir = en ? 'ltr' : 'rtl'; document.body.classList.toggle('is-en', en); banner.hidden = !en; tgl.textContent = en ? 'AR' : 'EN';
    try { localStorage.setItem('mfLang', en ? 'en' : 'ar'); } catch (_) {} }
  tgl.addEventListener('click', () => setLang(!document.body.classList.contains('is-en')));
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
    d.innerHTML = '<div class="bk-head"><img src="assets/mailforge-logo.png" alt="" loading="lazy"><div><b>ألوان واجهة MailForge</b><small>القيم الفعلية من منصة MailForge. اضغط أي لون لنسخه</small></div></div><div class="bk-swatches">' +
      sw.map(([n, h]) => `<button type="button" data-hex="${h}" style="--c:${h}"><i></i>${n}<small>${h}</small></button>`).join('') + '</div>';
    hp.before(d);
    $$('.bk-swatches button', d).forEach(b => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.dataset.hex).catch(() => {}); const s = $('small', b), o = s.textContent; s.textContent = 'تم النسخ ✓'; setTimeout(() => s.textContent = o, 1200); }));
  };
  addKit(); setTimeout(addKit, 800);

  // presentation: fit each slide to the viewport (scale, then split dense slides into sub-slides)
  let pages = null, pg = 0, cur = null, units = [];
  const bar = () => $('.pres-bar');
  const subEl = () => { let e = $('.pres-sub'); if (!e && bar()) { e = document.createElement('span'); e.className = 'pres-sub'; $('.pres-count', bar())?.after(e); } return e; };
  const over = sec => sec.scrollHeight > sec.clientHeight + 2;
  const setPage = p => { pg = Math.max(0, Math.min(pages.length - 1, p)); units.forEach(u => u.style.display = pages[pg].includes(u) ? '' : 'none'); cur.scrollTop = 0; const e = subEl(); if (e) e.textContent = pages.length > 1 ? `${pg + 1}/${pages.length}` : ''; };
  const reset = () => { units.forEach(u => u.style.display = ''); units = []; pages = null; const e = $('.pres-sub'); if (e) e.textContent = ''; };
  const fit = sec => {
    reset(); cur = sec; if (!sec) return;
    const kids = [...sec.children]; kids.forEach(k => k.style.zoom = '');
    sec.style.overflowY = 'auto';
    const floor = .78; let z = 1;
    while (over(sec) && z > floor) { z = Math.round((z - .03) * 100) / 100; kids.forEach(k => k.style.zoom = z); }
    sec.dataset.fit = z;
    if (over(sec)) {
      const head = $('.section-head', sec); let list = kids.filter(k => k !== head && k.getBoundingClientRect().height > 0);
      const all = () => list.forEach(u => u.style.display = 'none');
      // expand units that do not fit alone
      for (let pass = 0; pass < 3; pass++) {
        const next = []; let changed = false;
        list.forEach(u => { all(); u.style.display = ''; const ch = [...u.children].filter(c => c.getBoundingClientRect().height > 0 || c.children.length); if (over(sec) && ch.length >= 2) { next.push(...ch); changed = true; } else next.push(u); });
        list.forEach(u => u.style.display = ''); list = next; if (!changed) break;
      }
      units = list; all(); const out = []; let cu = [];
      list.forEach(u => { u.style.display = ''; if (over(sec) && cu.length) { u.style.display = 'none'; out.push(cu); cu = []; u.style.display = ''; } cu.push(u); });
      if (cu.length) out.push(cu); pages = out; setPage(0);
    }
    sec.style.overflowY = over(sec) ? 'auto' : 'hidden';
  };
  const run = () => { if (document.body.classList.contains('presenting')) requestAnimationFrame(() => setTimeout(() => fit($('main > section.pres-cur')), 700)); else reset(); };
  new MutationObserver(m => { if (m.some(x => x.target.classList?.contains('pres-cur') || x.target === document.body || x.target.tagName === 'SECTION')) run(); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  addEventListener('resize', run); addEventListener('orientationchange', () => setTimeout(run, 300));
  const step = d => { if (pages && pages.length > 1 && pg + d >= 0 && pg + d < pages.length) { setPage(pg + d); return true; } return false; };
  const NEXT = ['ArrowLeft', 'PageDown', ' '], PREV = ['ArrowRight', 'PageUp'];
  addEventListener('keydown', e => { if (!document.body.classList.contains('presenting') || e.ctrlKey || e.metaKey) return; const d = NEXT.includes(e.key) ? 1 : PREV.includes(e.key) ? -1 : 0; if (d && step(d)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.addEventListener('click', e => { const b = e.target.closest('.pres-bar button'); const a = b?.dataset.a; if ((a === 'next' && step(1)) || (a === 'prev' && step(-1))) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  let tx = null; addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { capture: true, passive: true });
  addEventListener('touchend', e => { if (tx === null || !document.body.classList.contains('presenting')) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 70 && step(d < 0 ? 1 : -1)) { e.stopImmediatePropagation(); tx = null; } }, true);
})();

/* layer 4: platform pages coverage (Components etc.), verified read-only on the live platform */
(() => {
  const hl = document.querySelector('#highlights'); if (!hl || document.querySelector('#components')) return;
  const s = document.createElement('section'); s.className = 'section components-section'; s.id = 'components'; s.dataset.presentTitle = 'المكوّنات وصفحات المنصة';
  const card = (t, p) => `<article class="gem"><span class="gem-badge ver">تم التحقق على المنصة</span><h3>${t}</h3><p>${p}</p></article>`;
  s.innerHTML = `<div class="section-head center"><span class="eyebrow">PLATFORM PAGES / COMPONENTS</span><h2>المكوّنات: صمّم الجزء مرة واحدة وأعد استخدامه</h2><p>صفحة «المكوّنات» في المنصة تحفظ الأجزاء المتكررة من الرسالة (الرأس والتذييل والزر والتوقيع) لتدرجها في أي قالب بضغطة واحدة.</p></div>
  <div class="comp-wrap"><figure class="comp-shot"><img src="assets/components-shot.svg" alt="صفحة المكوّنات المشتركة في منصة MailForge" loading="lazy"><figcaption>لقطة حقيقية من صفحة /components في المنصة (بدون بيانات شخصية).</figcaption></figure>
  <ul class="comp-list"><li><b>34 مكوّنًا جاهزًا</b> من فريق MailForge، مصنفة في 11 فئة: Branding وArabic وEvents وNewsletter وContent وMarketing وTransactional وActions وSignatures وCompliance وLayout.</li><li><b>6 أنواع:</b> رأس الرسالة، تذييل، بطاقة، زر، توقيع، ومكوّن مخصص.</li><li>أضف أي مكوّن جاهز إلى «مكوّناتي» ثم عدّله كما تريد، أو احفظ أي عنصر من المحرر كمكوّن.</li><li>المكوّنات المقفلة لا تُحذف ولا يتغير اسمها بالخطأ، ومكوّنات الفريق تظهر لكل أعضاء مساحة العمل.</li><li>عدّادات في أعلى الصفحة: المكوّنات، المشتركة مع الفريق، المقفلة، وإجمالي العناصر.</li></ul></div>
  <div class="gem-grid comp-more">${card('هويات الإرسال', 'أنشئ أكثر من هوية (اسم مُرسِل واسم تجاري وشعار) على نفس حساب Gmail المربوط، واختر الهوية عند إنشاء كل رسالة. تغيير الاسم لا يضمن الوصول إلى Inbox.')}${card('الوسائط', 'صور وملفات PDF أقل من 15 ميجابايت مع نسخة PNG شفافة اختيارية. رفع الفيديو غير متاح حاليًا.')}${card('نسخة احتياطية للمستلمين', 'جهات الاتصال محفوظة على الجهاز، وتوجد نسخة احتياطية واستعادة لنقلها إلى جهاز آخر، مع تصدير CSV.')}${card('اختبار A/B للعناوين', 'نصف المجموعة يستلم العنوان A والنصف الآخر B، ثم تقارن الفتح والنقرات. وتنقل نماذج الاشتراك المشتركين إلى سلاسل ترحيب حتى 10 رسائل.')}</div><p class="mf-note reveal" data-note="x03" data-en="The Components screenshot is from the real platform, with no personal data. Figures (34 components, 11 categories) were read from the page on December 2, 2026.">لقطة المكوّنات من المنصة الحقيقية بدون بيانات شخصية. أرقام المكوّنات (34 مكوّنًا و11 فئة) قُرئت من الصفحة بتاريخ 2 ديسمبر 2026.</p>`;
  hl.after(s);
})();
