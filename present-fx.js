/* MailForge portfolio: cinematic presentation intro + playful email motion.
   Light: no libraries, Web Animations API, gated on prefers-reduced-motion. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => RM.matches;

  /* ---------- 1. cinematic intro when presentation opens ---------- */
  let introEl = null, introTimer = null, onIntroKey = null;
  const INTRO_MS = 2900;
  const endIntro = () => {
    if (!introEl) return;
    clearTimeout(introTimer);
    const el = introEl; introEl = null;
    if (onIntroKey) removeEventListener('keydown', onIntroKey, true);
    el.classList.add('pfx-out');
    setTimeout(() => el.remove(), 450);
  };
  const playIntro = () => {
    if (introEl) return;
    const rm = reduced();
    const en = document.documentElement.lang === 'en';
    introEl = document.createElement('div');
    introEl.className = 'pfx-overlay' + (rm ? ' pfx-rm' : '');
    introEl.setAttribute('role', 'presentation');
    introEl.innerHTML =
      '<div class="pfx-stage">' +
        '<div class="pfx-glow"></div><div class="pfx-orbit"></div><div class="pfx-orbit o2"></div>' +
        '<div class="pfx-env">' +
          '<div class="pfx-env-body"></div>' +
          '<div class="pfx-letter"><span class="pfx-stamp">✉</span><i>✓</i></div>' +
          '<div class="pfx-env-flap"></div>' +
        '</div>' +
      '</div>' +
      '<div class="pfx-cap" data-en="Every message deserves a journey…">' + (en ? 'Every message deserves a journey…' : 'كل رسالة لها رحلة…') + '</div>' +
      '<div class="pfx-hint" data-en="Click anywhere to skip">' + (en ? 'Click anywhere to skip' : 'اضغط في أي مكان للتخطي') + '</div>';
    document.body.append(introEl);
    introEl.addEventListener('pointerdown', endIntro);
    onIntroKey = e => { if (e.key === 'Escape') { endIntro(); return; } e.stopPropagation(); endIntro(); };
    addEventListener('keydown', onIntroKey, true);
    introTimer = setTimeout(endIntro, rm ? 2200 : INTRO_MS);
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
    if (!document.body.classList.contains('presenting') || introEl) return;
    if (e.target.closest('.pres-bar,.pres-panel,.pres-tools,a,button,input,select,textarea,summary,label,[role="button"]')) return;
    burst(e.clientX, e.clientY);
  }, { passive: true });

  /* ---------- 4. watch presentation state + slide changes ---------- */
  let wasOn = false, curSlide = null;
  new MutationObserver(() => {
    const on = document.body.classList.contains('presenting');
    if (on && !wasOn) { curSlide = null; playIntro(); }
    if (!on && wasOn) { endIntro(); curSlide = null; }
    wasOn = on;
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  new MutationObserver(ms => {
    for (const m of ms) {
      const t = m.target;
      if (!t.matches || !t.matches('main > section') || !t.classList.contains('pres-cur') || t === curSlide) continue;
      const fwd = t.style.getPropertyValue('--dir').trim() === '40px';
      const had = !!curSlide;
      curSlide = t;
      if (had && !introEl) flyEnv(fwd);
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });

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
