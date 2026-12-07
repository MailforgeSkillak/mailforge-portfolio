/* MailForge portfolio: cinematic presentation intro + playful email motion.
   Light: no libraries, Web Animations API, gated on prefers-reduced-motion. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;
  // also runs inside the newer presentation player (present-10.js sets .pp10-on)
  const isPres = () => document.body.classList.contains('presenting') || document.body.classList.contains('pp10-on');

  /* ---------- 1. dedicated presentation cover (opening page) ---------- */
  const BUILD = (() => {
    const sc = document.querySelector('script[src*="present-fx.js"]');
    const mm = sc && sc.src.match(/[?&]v=([^&]+)/);
    return mm ? mm[1] : 'dev';
  })();
  // mixed-cache self-heal: if the HTML expects a different build than the one loaded, refetch once
  try {
    if (window.__MF_BUILD && BUILD !== 'dev' && BUILD !== window.__MF_BUILD && !sessionStorage.getItem('mfBust')) {
      sessionStorage.setItem('mfBust', '1');
      const u = new URL(location.href);
      u.searchParams.set('cb', Date.now());
      location.replace(u);
    }
  } catch (_) {}

  let coverEl = null, coverKey = null, cineStop = null, loopTimer = null, rmPlayed = false;
  const playCine = (cv, cb) => {
    // 3D first; if WebGL fails up front, mid-film (blank frame) or the context
    // is lost (seen on a real phone 3 Dec), swap in a FRESH canvas (a canvas
    // that once held a WebGL context can never get a 2D one) and run the 2D film.
    if (window.__mfCine3D) {
      try {
        const s = window.__mfCine3D.play(cv, cb, null, () => {
          if (!cv.parentNode || !window.__mfCine) return;
          const c2 = document.createElement('canvas');
          c2.className = cv.className;
          cv.parentNode.replaceChild(c2, cv);
          try { cineStop = window.__mfCine.play(c2, cb, null); } catch (_) {}
        });
        if (s) return s;
      } catch (_) {}
    }
    try { return window.__mfCine ? window.__mfCine.play(cv, cb, null) : null; } catch (_) { return null; }
  };
  const playCover = () => {
    if (coverEl) return;
    const rm = reduced();
    const en = document.documentElement.lang === 'en';
    coverEl = document.createElement('div');
    coverEl.className = 'pfx-cover' + (rm ? ' pfx-rm' : '');
    coverEl.innerHTML =
      '<canvas class="pfx-cine"></canvas>' +
      '<div class="pfx-cv-final">' +
        '<img class="pfx-cv-logo" src="assets/mailforge-logo.png" alt="MailForge" width="512" height="512">' +
        '<div class="pfx-cv-brand">MAILFORGE</div>' +
        '<div class="pfx-cv-by">by SKILLAK</div>' +
        '<div class="pfx-cv-verbs">Create. Manage. Automate. Analyze.</div>' +
        '<div class="pfx-cv-ar">' + (en ? 'An integrated smart platform for email marketing' : 'منصة ذكية متكاملة للتسويق عبر البريد الإلكتروني') + '</div>' +
        '<div class="pfx-cv-finalmsg">One Platform. Every Email. Smarter Marketing.</div>' +
        '<button type="button" class="pfx-cv-start">' + (en ? 'Start the show ▶' : 'ابدأ العرض ▶') + '</button>' +
        '<div class="pfx-cv-hint">' + (en ? 'During the show: chase the envelope ✉️ and throw it into the tray to deliver it' : 'خلال العرض: طارد المغلف ✉️ وارمه نحو الصندوق لتوصيله') + '</div>' +
      '</div>' +
      '<button type="button" class="pfx-cv-skip">' + (en ? 'Skip intro ⏭' : 'تخطي المقدمة ⏭') + '</button>' +
      (rm ? '<div class="pfx-cv-rmplay"><button type="button" class="pfx-cv-play">' + (en ? 'Play the intro ▶' : 'تشغيل المقدمة ▶') + '</button><div class="pfx-cv-rmnote">' + (en ? 'Reduced motion is on for your device, so the intro waits for your tap' : 'وضع تقليل الحركة مفعّل في جهازك، لذلك المقدمة تنتظر ضغطتك') + '</div></div>' : '') +
      '<button type="button" class="pfx-cv-exit" aria-label="exit">✕</button>' +
      '<div class="pfx-cv-build">build ' + BUILD + '</div>';
    document.body.append(coverEl);
    coverEl.querySelector('.pfx-cv-start').addEventListener('click', startShow);
    const exitPres = () => { const b = document.querySelector('.pres-bar [data-a="exit"]'); b && b.click(); };
    coverEl.querySelector('.pfx-cv-exit').addEventListener('click', exitPres);
    const finNow = () => {
      if (cineStop) { cineStop(); cineStop = null; }
      if (coverEl) coverEl.classList.add('fin');
      setTimeout(maybePet, 500);
      if (!rm || rmPlayed) {
        clearTimeout(loopTimer);
        loopTimer = setTimeout(() => {
          if (!coverEl || (!window.__mfCine && !window.__mfCine3D)) return;
          coverEl.classList.remove('fin');
          cineStop = playCine(coverEl.querySelector('.pfx-cine'), finNow);
        }, 6000);
      }
    };
    coverEl.querySelector('.pfx-cv-skip').addEventListener('click', finNow);
    coverKey = e => { e.stopPropagation(); if (e.key === 'Escape') exitPres(); if (e.key === 'Enter' || e.key === ' ') { if (coverEl && coverEl.classList.contains('fin')) startShow(); else if (rm && !rmPlayed) { const pb = coverEl.querySelector('.pfx-cv-play'); pb ? pb.click() : finNow(); } else finNow(); } };
    addEventListener('keydown', coverKey, true);
    if (!window.__mfCine && !window.__mfCine3D) { finNow(); return; }
    if (rm) {
      const pb = coverEl.querySelector('.pfx-cv-play');
      if (pb) pb.addEventListener('click', () => {
        rmPlayed = true;
        coverEl.classList.add('pfx-playing');
        cineStop = playCine(coverEl.querySelector('.pfx-cine'), finNow);
      }); else finNow();
      return;
    }
    cineStop = playCine(coverEl.querySelector('.pfx-cine'), finNow);
  };
  const startShow = () => {
    if (!coverEl) return;
    const el = coverEl;
    clearTimeout(loopTimer); loopTimer = null;
    if (coverKey) removeEventListener('keydown', coverKey, true);
    coverKey = null;
    if (cineStop) { cineStop(); cineStop = null; }
    el.classList.add('go');
    if (window.__mfPresNext) window.__mfPresNext();
    setTimeout(() => el.classList.add('pfx-out'), reduced() ? 0 : 420);
    setTimeout(() => { if (coverEl === el) coverEl = null; el.remove(); }, reduced() ? 400 : 950);
  };
  const removeCover = () => {
    if (!coverEl) return;
    clearTimeout(loopTimer); loopTimer = null;
    if (coverKey) removeEventListener('keydown', coverKey, true);
    coverKey = null;
    if (cineStop) { cineStop(); cineStop = null; }
    coverEl.remove();
    coverEl = null;
  };

  /* ---------- 2. between-slide envelope flight ---------- */
  let lastFlight = 0;
  const flyEnv = fwd => {
    if (reduced()) return;
    const now = performance.now();
    if (now - lastFlight < 450) return;
    lastFlight = now;
    const e = document.createElement('div');
    e.className = 'pfx-fly';
    e.innerHTML = '<span></span>';
    document.body.append(e);
    const w = innerWidth, x0 = fwd ? -70 : w + 70, x1 = fwd ? w + 70 : -70;
    const y = innerHeight * (0.16 + Math.random() * 0.1);
    const a = e.animate([
      { transform: `translate(${x0}px,${y}px) rotate(-6deg)`, opacity: 0, offset: 0 },
      { opacity: 1, offset: 0.12 },
      { transform: `translate(${(x0 + x1) / 2}px,${y - 46}px) rotate(4deg)`, offset: 0.5 },
      { opacity: 1, offset: 0.88 },
      { transform: `translate(${x1}px,${y}px) rotate(-6deg)`, opacity: 0, offset: 1 }
    ], { duration: 780, easing: 'cubic-bezier(.45,.05,.35,1)' });
    a.onfinish = () => e.remove();
  };

  /* ---------- 3. click play: mini envelope + palette dots ---------- */
  const COLORS = ['#00a6f4', '#457ef7', '#00bc7d', '#9cc0ff'];
  const burst = (x, y) => {
    if (reduced()) return;
    for (let i = 0; i < 3; i++) {
      const d = document.createElement('i');
      d.className = 'pfx-dot';
      d.style.left = x + 'px'; d.style.top = y + 'px';
      d.style.background = COLORS[i % COLORS.length];
      document.body.append(d);
      const ang = (-60 + Math.random() * 120) * Math.PI / 180, dist = 55 + Math.random() * 75;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 45;
      const a = d.animate([
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1)`, opacity: 0 }
      ], { duration: 500 + Math.random() * 240, easing: 'cubic-bezier(.2,.7,.3,1)' });
      a.onfinish = () => d.remove();
    }
    const m = document.createElement('div');
    m.className = 'pfx-mini';
    m.style.left = x + 'px'; m.style.top = y + 'px';
    document.body.append(m);
    const a2 = m.animate([
      { transform: 'translate(-50%,-50%) scale(.5) rotate(0deg)', opacity: 1 },
      { transform: 'translate(calc(-50% + 34px),calc(-50% - 92px)) scale(1) rotate(12deg)', opacity: 0 }
    ], { duration: 640, easing: 'cubic-bezier(.2,.7,.3,1)' });
    a2.onfinish = () => m.remove();
  };
  addEventListener('pointerdown', e => {
    if (!isPres() || coverEl) return;
    if (e.target.closest('.pres-bar,.pres-panel,.pres-tools,.pfx-pet,a,button,input,select,textarea,summary,label,[role="button"]')) return;
    burst(e.clientX, e.clientY);
  }, { passive: true });

  /* ---------- 4. watch presentation state + slide changes ---------- */
  let wasOn = false, curSlide = null, wasPp10 = false;
  new MutationObserver(() => {
    const on = document.body.classList.contains('presenting');
    if (on && !wasOn) { curSlide = null; playCover(); }
    if (!on && wasOn) { removeCover(); curSlide = null; killPet(); clearBurst(); deliveredTotal = 0; burstGen++; }
    wasOn = on;
    // newer player (present-10.js): no cover of its own, but the envelope pet
    // and the closing cannon run the same way they did in the old show
    const pp10 = document.body.classList.contains('pp10-on');
    if (pp10 && !wasPp10) { curSlide = null; killPet(); }
    if (!pp10 && wasPp10) { curSlide = null; killPet(); clearBurst(); deliveredTotal = 0; burstGen++; }
    wasPp10 = pp10;
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  new MutationObserver(ms => {
    for (const m of ms) {
      const t = m.target;
      if (!t.matches || !t.matches('main > section') || !(t.classList.contains('pres-cur') || t.classList.contains('pp10-active')) || t === curSlide) continue;
      const fwd = t.style.getPropertyValue('--dir').trim() === '40px';
      const had = !!curSlide;
      curSlide = t;
      if (had && !coverEl) flyEnv(fwd);
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });


  /* ---------- 6. interactive pet envelope + delivery goal ---------- */
  const PET_STATS = [
    ['+146 \u0642\u0627\u0644\u0628\u064b\u0627 \u0628\u0631\u064a\u062f\u064a\u064b\u0627 \u062b\u0646\u0627\u0626\u064a \u0627\u0644\u0644\u063a\u0629', '146+ bilingual email templates'],
    ['34 \u0645\u0643\u0648\u0651\u0646\u064b\u0627 \u062c\u0627\u0647\u0632\u064b\u0627 \u0641\u064a 11 \u0641\u0626\u0629', '34 components in 11 categories'],
    ['11 \u0623\u062f\u0627\u0629 AI \u0645\u0648\u0635\u0648\u0644\u0629 \u0628\u0627\u0644\u0645\u0648\u062f\u064a\u0644', '11 AI tools wired to the model'],
    ['4 \u0633\u064a\u0646\u0627\u0631\u064a\u0648\u0647\u0627\u062a \u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u062a\u062c\u0631\u0628\u0629', '4 ready demo scenarios'],
    ['20 \u0635\u0641\u062d\u0629 \u0641\u064a \u0627\u0644\u0645\u0646\u0635\u0629', '20 pages in the platform']
  ];
  const isCoarse = matchMedia('(pointer: coarse)').matches;
  const petDefaultOn = () => !reduced() && !isCoarse && innerWidth >= 900;
  let pet = null, petWant = null;

  /* ---------- 2b. last-slide burst: messages delivered to the tray re-emerge
     on the final slide of the show (user request 3 Dec) ---------- */
  let deliveredTotal = 0, burstEls = [], burstGen = 0, burstTimer = null;
  const clearBurst = () => { clearTimeout(burstTimer); burstTimer = null; burstEls.forEach(e => e.remove()); burstEls = []; };
  const finalBurst = withCannon => {
    clearBurst();
    if (!isPres()) return;
    // no delivery game means no count to show; the cannon still fires on the last slide
    if (!withCannon && !deliveredTotal) return;
    // cannon assembly: the delivery tray is the cannon's body - the barrel
    // rises out of the box opening, muzzle up-left, so it reads as one object. Shown on the last two slides, fires on the
    // last one only. Silent by request; reduced-motion gets the still assembly.
    const cannon = document.createElement('div');
    cannon.className = 'pfx-cannon';
    cannon.innerHTML =
      '<div class="pc-barrel"><div class="pc-muzzle"></div></div>' +
      '<div class="pfx-tray pfx-tray-final' + (deliveredTotal ? ' counted' : '') + '"><div class="pt-glow" style="opacity:1"></div><div class="pt-slot"></div><div class="pt-box"></div>' +
      (deliveredTotal ? '<div class="pt-count">' + deliveredTotal + '</div>' : '') + '</div>';
    document.body.append(cannon); burstEls.push(cannon);
    if (deliveredTotal) {
      const cap = document.createElement('div');
      cap.className = 'pc-delivered';
      cap.textContent = document.documentElement.lang === 'en' ? deliveredTotal + (deliveredTotal === 1 ? ' message delivered' : ' messages delivered') : 'وصلت ' + deliveredTotal + ' رسالة';
      cannon.append(cap);
    }
    if (reduced()) return;
    const cntEl = cannon.querySelector('.pt-count');
    if (cntEl) cntEl.animate(
      [{ transform: 'scale(.4)' }, { transform: 'scale(1.45)', offset: .55 }, { transform: 'scale(1)' }],
      { duration: 620, easing: 'cubic-bezier(.2,.9,.3,1.4)' });
    const mz = cannon.querySelector('.pc-muzzle').getBoundingClientRect();
    const ox = mz.left + mz.width / 2, oy = mz.top + mz.height / 2;
    // message cannon (user request 3 Dec): celebration volleys while the final
    // slide is shown - envelopes + confetti + sparkle rings. Silent: the user
    // asked for no cannon sound (3 Dec); the film music is unaffected.
    // Live-element cap keeps it smooth, lighter cap on touch devices.
    const coarse = matchMedia('(pointer: coarse)').matches;
    const capN = coarse ? 24 : 40;
    let live = 0, volleyN = 0;
    const fireOne = () => {
      if (live >= capN) return;
      live++;
      const m = document.createElement('div');
      const sz = .8 + Math.random() * .45;
      m.className = 'pfx-mini' + (Math.random() < .22 ? (Math.random() < .5 ? ' alt-cyan' : ' alt-green') : '');
      m.style.left = ox + 'px'; m.style.top = oy + 'px';
      document.body.append(m); burstEls.push(m);
      // aim left across the page (user request 3 Dec): from the tray on the
      // right toward the upper-left, landing spread across the whole slide.
      const lx = innerWidth * (.03 + Math.random() * .8);
      const ly = innerHeight * (.05 + Math.random() * .62);
      const apexX = (ox + lx) / 2 - innerWidth * (.04 + Math.random() * .12);
      const apexY = Math.min(oy, ly) - innerHeight * (.16 + Math.random() * .26);
      const rot = (Math.random() * 720 - 360) | 0;
      const a = m.animate([
        { transform: 'translate(-50%,-50%) scale(.4) rotate(0deg)', opacity: 0 },
        { transform: `translate(calc(-50% + ${apexX - ox}px),calc(-50% + ${apexY - oy}px)) scale(${1.15 * sz}) rotate(${(rot * .5) | 0}deg)`, opacity: 1, offset: .38 },
        { transform: `translate(calc(-50% + ${lx - ox}px),calc(-50% + ${ly - oy}px)) scale(${sz}) rotate(${rot}deg)`, opacity: 1, offset: .78 },
        { transform: `translate(calc(-50% + ${lx - ox}px),calc(-50% + ${ly - oy + 30}px)) scale(${.95 * sz}) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: 2600 + Math.random() * 1400, easing: 'cubic-bezier(.25,.7,.3,1)', fill: 'forwards' });
      a.onfinish = () => { m.remove(); live--; };
    };
    const confetti = () => {
      const k = 5 + ((Math.random() * 4) | 0);
      for (let i = 0; i < k; i++) {
        const d = document.createElement('i');
        d.className = 'pfx-dot'; d.style.left = ox + 'px'; d.style.top = oy + 'px';
        d.style.background = COLORS[(Math.random() * COLORS.length) | 0];
        document.body.append(d); burstEls.push(d);
        const ang = (-175 + Math.random() * 115) * Math.PI / 180, dist = 150 + Math.random() * 300;
        const a = d.animate([
          { transform: 'translate(-50%,-50%) scale(.7)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px),calc(-50% + ${Math.sin(ang) * dist - 160}px)) scale(1)`, opacity: 1, offset: .5 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * dist * 1.4}px),calc(-50% + ${Math.sin(ang) * dist + 260}px)) scale(.6)`, opacity: 0 }
        ], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' });
        a.onfinish = () => d.remove();
      }
    };
    const sparkle = () => {
      const ring = document.createElement('div');
      ring.className = 'pfx-ring'; ring.style.left = ox + 'px'; ring.style.top = oy + 'px';
      document.body.append(ring); burstEls.push(ring);
      const ra = ring.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(9)', opacity: 0 }], { duration: 480, easing: 'ease-out' });
      ra.onfinish = () => ring.remove();
    };
    const flash = () => {
      const f = document.createElement('div');
      f.className = 'pc-flash'; f.style.left = ox + 'px'; f.style.top = oy + 'px';
      document.body.append(f); burstEls.push(f);
      const fa = f.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 }], { duration: 260, easing: 'ease-out' });
      fa.onfinish = () => f.remove();
      for (let i = 0; i < 2; i++) {
        const sm = document.createElement('div');
        sm.className = 'pc-smoke'; sm.style.left = ox + 'px'; sm.style.top = oy + 'px';
        document.body.append(sm); burstEls.push(sm);
        const dx = -(30 + Math.random() * 60), dy = -(20 + Math.random() * 40);
        const sa = sm.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: .55 }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.9)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'ease-out' });
        sa.onfinish = () => sm.remove();
      }
      // recoil kick, opposite the firing direction
      cannon.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(9px,7px)', offset: .25 }, { transform: 'translate(0,0)' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1)' });
    };
    const fireVolley = salvo => {
      volleyN++;
      const k = salvo ? 9 : 3 + ((Math.random() * 3) | 0);
      for (let i = 0; i < k; i++) setTimeout(fireOne, i * (salvo ? 45 : 60 + Math.random() * 30));
      confetti();
      if (salvo) confetti();
      if (salvo || volleyN % 3 === 0) sparkle();
      flash();
    };
    const volley = () => { fireVolley(volleyN === 0); burstTimer = setTimeout(volley, 380 + Math.random() * 170); };
    if (!withCannon) return;
    // click the cannon to fire an extra salvo (user request 3 Dec)
    cannon.classList.add('clickable');
    cannon.title = document.documentElement.lang === 'en' ? 'Click to fire again' : 'اضغط لإطلاق تاني';
    cannon.addEventListener('click', () => { if (burstTimer) fireVolley(true); });
    volley();
  };
  // user request 3 Dec: the tray stays hidden through the show, returns on the
  // SECOND-TO-LAST slide (count badge, no cannon), cannon fires on the LAST slide
  window.__mfPresSlide = (i, n) => { const g = ++burstGen; if (i >= n - 2) setTimeout(() => { if (g === burstGen) finalBurst(i === n - 1); }, 420); else clearBurst(); };

  const petStat = i => PET_STATS[i % PET_STATS.length][document.documentElement.lang === 'en' ? 1 : 0];

  function spawnPet() {
    // user request (8 Dec): the moving envelope and its tray are off inside the presentation player
    if (pet || reduced() || !isPres() || document.body.classList.contains('pp10-on')) return;
    const el = document.createElement('div');
    el.className = 'pfx-pet';
    el.innerHTML = '<div class="pp-body"></div><div class="pp-letter"><b></b></div><div class="pp-flap"></div><div class="pp-stamp"></div>';
    const echo = document.createElement('div'); echo.className = 'pfx-pet-echo';
    const tray = document.createElement('div');
    tray.className = 'pfx-tray';
    tray.innerHTML = '<div class="pt-glow"></div><div class="pt-slot"></div><div class="pt-box"></div><div class="pt-count">0</div>';
    const toast = document.createElement('div'); toast.className = 'pfx-toast';
    document.body.append(echo, el, tray, toast);
    const EN = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
    const SX = EN ? .84 : .18, SY = EN ? .13 : .22;
    const st = {
      el, echo, tray, toast,
      x: innerWidth * SX, y: innerHeight * SY, ex: innerWidth * SX, ey: innerHeight * SY,
      vx: 0, vy: 0, mode: 'chase', raf: 0,
      cx: innerWidth * .5, cy: innerHeight * .4, lastMove: 0,
      wp: null, wpT: 0, open: false, openT: 0, deliveries: 0,
      drag: null, trailPts: [], stat: (Math.random() * PET_STATS.length) | 0
    };
    pet = st;
    const say = (t, ms) => { toast.textContent = t; toast.style.opacity = 1; clearTimeout(st.toastT); st.toastT = setTimeout(() => { toast.style.opacity = 0; }, ms || 2400); };
    say(document.documentElement.lang === 'en' ? '\u2709\uFE0F Chase the envelope, grab it and toss it into the box!' : '\u2709\uFE0F \u0637\u0627\u0631\u062f \u0627\u0644\u0645\u063a\u0644\u0641\u060c \u0627\u0645\u0633\u0643\u0647 \u0648\u0627\u0631\u0645\u0647 \u0641\u064a \u0627\u0644\u0635\u0646\u062f\u0648\u0642!', 5200);
    const W = () => innerWidth - 86, H = () => innerHeight - 70;
    const WPS = EN
      ? [[.86, .14], [.88, .6], [.74, .78], [.9, .4], [.78, .2], [.64, .88]]
      : [[.1, .16], [.14, .72], [.08, .48], [.22, .3], [.28, .82], [.06, .62]];
    let wpIdx = 0;
    const nextWp = () => { wpIdx = (wpIdx + 1 + ((Math.random() * (WPS.length - 1)) | 0)) % WPS.length; const w = WPS[wpIdx]; st.wp = [w[0] * W(), w[1] * H()]; };
    nextWp();

    const inTray = (x, y) => {
      if (st.trayGone) return false;
      const r = tray.getBoundingClientRect();
      return x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14;
    };
    const celebrate = () => {
      const r = tray.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + 8;
      const ring = document.createElement('div');
      ring.className = 'pfx-ring'; ring.style.left = x + 'px'; ring.style.top = y + 'px';
      document.body.append(ring);
      const ra = ring.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(11)', opacity: 0 }], { duration: 520, easing: 'ease-out' });
      ra.onfinish = () => ring.remove();
      for (let i = 0; i < 10; i++) {
        const m = document.createElement('div');
        m.className = 'pfx-mini'; m.style.left = x + 'px'; m.style.top = y + 'px';
        document.body.append(m);
        const ang = (-160 + Math.random() * 140) * Math.PI / 180, dist = 60 + Math.random() * 120;
        const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
        const a = m.animate([
          { transform: 'translate(-50%,-50%) scale(.5) rotate(0deg)', opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy - 70}px)) scale(1) rotate(${(Math.random() * 90 - 45) | 0}deg)`, opacity: 1, offset: .55 },
          { transform: `translate(calc(-50% + ${dx * 1.3}px),calc(-50% + ${dy + 90}px)) scale(.9) rotate(${(Math.random() * 160 - 80) | 0}deg)`, opacity: 0 }
        ], { duration: 850 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' });
        a.onfinish = () => m.remove();
      }
      for (let i = 0; i < 6; i++) {
        const d = document.createElement('i');
        d.className = 'pfx-dot'; d.style.left = x + 'px'; d.style.top = y + 'px';
        d.style.background = COLORS[i % COLORS.length];
        document.body.append(d);
        const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 60;
        const a = d.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px),calc(-50% + ${Math.sin(ang) * dist}px)) scale(1)`, opacity: 0 }], { duration: 480 + Math.random() * 200, easing: 'ease-out' });
        a.onfinish = () => d.remove();
      }
      say((document.documentElement.lang === 'en' ? 'Delivered! \u00d7' : '\u062a\u0645 \u0627\u0644\u062a\u0648\u0635\u064a\u0644! \u00d7') + st.deliveries, 1500);
    };
    const deliver = () => {
      if (st.mode === 'deliver' || st.trayGone) return;
      st.mode = 'deliver'; st.deliveries++; deliveredTotal++;
      tray.classList.add('counted', 'shake');
      tray.querySelector('.pt-count').textContent = st.deliveries;
      setTimeout(() => tray.classList.remove('shake'), 550);
      celebrate();
      // user request 3 Dec: once the message is delivered, the tray itself
      // disappears from the slide; it comes back on the final slide as the cannon
      setTimeout(() => {
        st.trayGone = true;
        const ta = tray.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.55)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' });
        ta.onfinish = () => { tray.style.display = 'none'; };
      }, 1500);
      const r = tray.getBoundingClientRect();
      const a = el.animate([{ transform: el.style.transform + ' scale(1)', opacity: 1 }, { transform: `translate(${r.left + r.width / 2 - 38}px,${r.top - 20}px) scale(.12) rotate(0deg)`, opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
      a.onfinish = () => {
        el.style.opacity = 0;
        setTimeout(() => {
          st.x = r.left + r.width / 2 - 38; st.y = r.top - 30;
          st.vx = (Math.random() * 6 - 3); st.vy = -7; st.mode = 'fling';
          el.style.opacity = 1;
        }, 950);
      };
    };

    const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
    let lastT = 0;
    const loop = t => {
      if (!pet) return;
      const dt = Math.min((t - lastT) / 16.7, 3) || 1; lastT = t;
      if (st.mode === 'chase') {
        // while the cover is up, park the envelope just below the hint line so it never covers the instruction
        const cvHint = document.querySelector('.pfx-cover .pfx-cv-hint'), hr = cvHint && cvHint.getBoundingClientRect();
        const park = hr && hr.width ? [clamp(hr.left + hr.width / 2 - 42, 0, W()), Math.min(hr.bottom + 16, H())] : null;
        const follow = !park && (t - st.lastMove) < 1600;
        const tx = follow ? clamp(st.cx - 38, 0, W()) : park ? park[0] : st.wp[0];
        const ty = follow ? clamp(st.cy - 24, 0, H()) : park ? park[1] : st.wp[1];
        const dx = tx - st.x, dy = ty - st.y, dist = Math.hypot(dx, dy);
        const k = dist > 200 ? .07 : .045;
        st.vx = dx * k * dt; st.vy = dy * k * dt + (dist < 40 ? Math.sin(t / 300) * .5 : 0);
        st.x += st.vx; st.y += st.vy;
        if (!follow && !park && dist < 14) {
          if (!st.wpT) { st.wpT = t + 3200 + Math.random() * 2800; burst(st.x + 38, st.y + 22); }
          if (t > st.wpT) { st.wpT = 0; nextWp(); }
        }
      } else if (st.mode === 'fling') {
        st.vx *= Math.pow(.955, dt); st.vy = st.vy * Math.pow(.955, dt) + .06 * dt;
        st.x += st.vx * dt; st.y += st.vy * dt;
        const speed = Math.hypot(st.vx, st.vy);
        if (st.x < 0) { st.x = 0; st.vx = Math.abs(st.vx) * .55; if (speed > 5) burst(st.x + 6, st.y + 22); }
        if (st.x > W()) { st.x = W(); st.vx = -Math.abs(st.vx) * .55; if (speed > 5) burst(st.x + 70, st.y + 22); }
        if (st.y < 0) { st.y = 0; st.vy = Math.abs(st.vy) * .55; if (speed > 5) burst(st.x + 38, st.y + 4); }
        if (st.y > H()) { st.y = H(); st.vy = -Math.abs(st.vy) * .55; if (speed > 5) burst(st.x + 38, st.y + 40); }
        if (speed < .5) st.mode = 'chase';
        if (speed > 1.6 && inTray(st.x + 38, st.y + 22)) deliver();
      } else if (st.mode === 'drag') {
        // position set by pointermove
      }
      const rz = clamp(st.vx * .9, -26, 26);
      el.style.transform = `translate3d(${st.x}px,${st.y}px,0) rotate(${rz}deg)`;
      st.ex += (st.x - st.ex) * .075 * dt; st.ey += (st.y - st.ey) * .075 * dt;
      const spd = Math.hypot(st.vx, st.vy);
      echo.style.transform = `translate3d(${st.ex}px,${st.ey}px,0) rotate(${rz * .8}deg) scaleX(${1 + Math.min(spd * .05, .9)})`;
      echo.style.opacity = st.mode === 'deliver' ? 0 : clamp(.12 + spd * .045, .12, .55);
      const tr = tray.getBoundingClientRect();
      tray.classList.toggle('hot', !st.trayGone && st.mode !== 'deliver' && Math.hypot(st.x + 38 - (tr.left + tr.width / 2), st.y + 22 - (tr.top + tr.height / 2)) < 230);
      st.raf = requestAnimationFrame(loop);
    };
    st.raf = requestAnimationFrame(loop);

    addEventListener('pointermove', e => {
      st.cx = e.clientX; st.cy = e.clientY; st.lastMove = performance.now();
      if (st.mode === 'drag' && st.drag) {
        st.x = clamp(e.clientX - st.drag.dx, 0, W()); st.y = clamp(e.clientY - st.drag.dy, 0, H());
        st.trailPts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
        if (st.trailPts.length > 6) st.trailPts.shift();
        st.vx = 0; st.vy = 0;
      }
    }, { passive: true });
    el.addEventListener('pointerdown', e => {
      if (st.mode === 'deliver') return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      st.drag = { dx: e.clientX - st.x, dy: e.clientY - st.y, x0: e.clientX, y0: e.clientY, t0: performance.now() };
      st.trailPts = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
      st.mode = 'drag';
      if (st.open) { st.open = false; el.classList.remove('open'); clearTimeout(st.openT); }
    });
    el.addEventListener('pointerup', e => {
      if (st.mode !== 'drag' || !st.drag) return;
      const d = st.drag; st.drag = null;
      const moved = Math.hypot(e.clientX - d.x0, e.clientY - d.y0), dtm = performance.now() - d.t0;
      if (moved < 8 && dtm < 350) {
        st.mode = 'chase';
        st.stat++;
        el.querySelector('.pp-letter b').textContent = petStat(st.stat);
        el.classList.add('open'); st.open = true;
        st.openT = setTimeout(() => { el.classList.remove('open'); st.open = false; }, 2100);
        return;
      }
      const pts = st.trailPts;
      if (pts.length > 1) {
        const a = pts[0], b = pts[pts.length - 1], dtp = Math.max(b.t - a.t, 1);
        st.vx = clamp((b.x - a.x) / dtp * 16, -26, 26);
        st.vy = clamp((b.y - a.y) / dtp * 16, -26, 26);
      }
      if (inTray(st.x + 38, st.y + 22)) { deliver(); return; }
      if (Math.hypot(st.vx, st.vy) > 6) say(document.documentElement.lang === 'en' ? 'Close! Toss it inside the box \uD83D\uDCEC' : '\u0642\u0631\u064a\u0628! \u0627\u0631\u0645\u0647 \u062f\u0627\u062e\u0644 \u0627\u0644\u0635\u0646\u062f\u0648\u0642 \uD83D\uDCEC');
      st.mode = 'fling';
    });
    el.addEventListener('pointercancel', () => { if (st.mode === 'drag') { st.drag = null; st.mode = 'fling'; } });
    syncPetBar();
  }

  function killPet() {
    if (!pet) return;
    cancelAnimationFrame(pet.raf);
    clearTimeout(pet.openT);
    pet.el.remove(); pet.echo.remove(); pet.tray.remove(); pet.toast.remove();
    pet = null;
    syncPetBar();
  }
  function syncPetBar() {
    document.querySelectorAll('[data-a="pet"]').forEach(b => b.classList.toggle('on', !!pet));
  }
  window.__mfPetToggle = force => {
    const want = force !== undefined ? !!force : !pet;
    petWant = want;
    if (want) spawnPet(); else killPet();
    syncPetBar();
    return !!pet;
  };
  function maybePet() {
    if (!isPres() || document.body.classList.contains('pp10-on')) return;
    const want = petWant === null ? petDefaultOn() : petWant;
    if (want) spawnPet();
    syncPetBar();
  }

  /* ---------- 5. reveal stagger for sibling groups (site motion polish) ---------- */
  if (!reduced()) {
    const groups = new Map();
    document.querySelectorAll('.reveal').forEach(el => {
      const p = el.parentElement;
      if (!groups.has(p)) groups.set(p, 0);
      const i = groups.get(p);
      if (i > 0 && !el.classList.contains('reveal-delay')) el.style.transitionDelay = Math.min(i * 80, 400) + 'ms';
      groups.set(p, i + 1);
    });
  }
})();
