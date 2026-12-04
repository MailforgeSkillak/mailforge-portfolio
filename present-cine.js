/* MailForge cinematic cover film — canvas 2D, no libraries, sound-free.
   Scenes follow the user's storyboard: digital world, arrival, portal,
   engine, studio, audience, launch, brand reveal. */
(() => {
  const C = { navy: '#0A0F1D', blue: '#2563EB', cyan: '#22D3EE', orange: '#F97316', emerald: '#10B981', white: '#FFFFFF' };
  const FILM_MS = 30000;
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const eo = k => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
  const ei = k => Math.pow(clamp(k, 0, 1), 3);
  const eio = k => { k = clamp(k, 0, 1); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  let raf = 0, dead = false;

  /* ---------- brand icons (flat, accurate proportions, undistorted) ---------- */
  function drawGmail(ctx, x, y, s, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= alpha;
    const w = s, h = s * .74;
    ctx.fillStyle = '#f4f6fb';
    rr(ctx, -w / 2, -h / 2, w, h, s * .1); ctx.fill();
    ctx.lineWidth = s * .075; ctx.lineCap = 'round';
    const lx = -w / 2 + s * .07, rx = w / 2 - s * .07, ty = -h / 2 + s * .12, by = h / 2 - s * .1, my = h * .12;
    const seg = (x1, y1, x2, y2, col) => { ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
    seg(lx, ty + s * .02, lx, by, '#EA4335');
    seg(lx, ty, lerp(lx, 0, .62), lerp(ty, my, .62), '#EA4335');
    seg(lerp(lx, 0, .62), lerp(ty, my, .62), 0, my, '#34A853');
    seg(lerp(rx, 0, .62), lerp(ty, my, .62), 0, my, '#FBBC05');
    seg(rx, ty, lerp(rx, 0, .62), lerp(ty, my, .62), '#4285F4');
    seg(rx, ty + s * .02, rx, by, '#4285F4');
    ctx.restore();
  }
  function drawOutlook(ctx, x, y, s, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= alpha;
    const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
    g.addColorStop(0, '#28A8EA'); g.addColorStop(1, '#0F6CBD');
    ctx.fillStyle = g;
    rr(ctx, -s / 2, -s / 2, s, s, s * .18); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${s * .62}px Arial, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('O', 0, s * .04);
    ctx.restore();
  }
  function drawEnvelope(ctx, x, y, s, rot, alpha, tint) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.globalAlpha *= alpha;
    const w = s, h = s * .67;
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, tint || '#3b76e8'); g.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = g;
    rr(ctx, -w / 2, -h / 2, w, h, s * .09); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(0, h * .14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = s * .02;
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * .14); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
    ctx.restore();
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function glowDot(ctx, x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  function txt(ctx, s, x, y, size, color, alpha, weight, font) {
    ctx.save(); ctx.globalAlpha *= alpha;
    ctx.font = `${weight || 600} ${size}px ${font || 'Cairo, Arial, sans-serif'}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = color; ctx.fillText(s, x, y);
    ctx.restore();
  }

  function play(canvas, onFin, onEnd) {
    dead = false;
    canvas.style.opacity = 1;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let W = innerWidth, H = innerHeight;
    const fit = () => {
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    addEventListener('resize', fit);
    const mobile = Math.min(W, H) < 620;
    const CX = () => W / 2, CY = () => H * .46;

    // persistent particle field
    const PN = mobile ? 70 : 140;
    const ps = [];
    for (let i = 0; i < PN; i++) ps.push({
      x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7,
      tw: Math.random() * 7, sp: .00012 + Math.random() * .0003
    });

    // trail store for flying icons
    const trails = [];
    const addTrail = (x, y, color, r) => { trails.push({ x, y, color, r, life: 1 }); if (trails.length > 260) trails.shift(); };

    // burst particles (portal flash, launch)
    const sparks = [];
    const burstAt = (x, y, n, colors, speed) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 7, v = (0.4 + Math.random()) * (speed || 4);
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: colors[i % colors.length] });
      }
    };

    // launch envelopes (scene 7) — quadratic paths to audience nodes
    const launchers = [];
    const nodes = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      nodes.push({ x: .5 + Math.cos(a) * .38, y: .46 + Math.sin(a) * .34 });
    }
    for (let i = 0; i < 9; i++) {
      const n = nodes[i % 6];
      launchers.push({ tx: n.x, ty: n.y, d: i * .16, hue: i % 2 ? C.orange : C.cyan, done: false });
    }

    // workflow envelopes (scene 6)
    const wfPath = [[.16, .68], [.38, .68], [.60, .68], [.84, .68]];

    // scene captions: verified platform details only (3 Dec 2026)
    const EN = document.documentElement.lang === 'en';
    const ARFONT = '"IBM Plex Sans Arabic", Cairo, Arial, sans-serif';
    const CAPS = [
      [.6, 2.8, 'من بريدك أنت — Gmail وOutlook', 'From your own mailbox - Gmail & Outlook'],
      [3.2, 5.8, 'ربط رسمي عبر OAuth، بلا كلمة مرور بريدك داخل المنصة', 'Official OAuth connection - your mailbox password never enters MailForge'],
      [13.2, 15.8, 'محرر مرئي، ومتغيرات لكل مستلم، وفحص للرسالة قبل الإرسال', 'Visual editor, per-recipient variables, and a pre-send message check'],
      [16.2, 18.8, 'استيراد من CSV وExcel وGoogle Sheets دون تكرار', 'Import from CSV, Excel and Google Sheets, deduplicated'],
      [19.2, 21.8, 'الجدولة مصممة لتُرسل من الخادم في الخلفية، دون ضمان للتنفيذ أو التوقيت', 'Scheduling is designed to send from the server in the background, with no promise of execution or timing']
    ];
    const caption = ts => {
      const m = CAPS.find(x => ts >= x[0] && ts <= x[1]);
      if (!m) return;
      const s = EN ? m[3] : m[2];
      const a = Math.min(1, (ts - m[0]) / .4, (m[1] - ts) / .4);
      if (a <= 0) return;
      const size = mobile ? 12 : 14;
      ctx.save(); ctx.globalAlpha = a * .96;
      ctx.font = '600 ' + size + 'px ' + ARFONT;
      const w = ctx.measureText(s).width + 34;
      const y = H - (mobile ? 86 : 54);
      ctx.fillStyle = 'rgba(10,15,29,.72)'; rr(ctx, CX() - w / 2, y - 15, w, 30, 15); ctx.fill();
      ctx.strokeStyle = 'rgba(34,211,238,.35)'; ctx.lineWidth = 1; rr(ctx, CX() - w / 2, y - 15, w, 30, 15); ctx.stroke();
      ctx.fillStyle = '#dcebff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s, CX(), y + 1);
      ctx.restore();
    };

    let finFired = false, endFired = false;
    const t0 = performance.now();

    function field(t, density, tintMix) {
      // drifting light particles + faint network
      ctx.save();
      for (const p of ps) {
        p.y -= p.sp; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
        const x = p.x * W, y = p.y * H;
        const a = density * p.z * (.35 + .65 * Math.abs(Math.sin(t * .0012 + p.tw)));
        ctx.globalAlpha = a;
        ctx.fillStyle = tintMix && Math.random() < tintMix ? C.emerald : (p.z > .75 ? C.cyan : '#7fb4ff');
        ctx.beginPath(); ctx.arc(x, y, p.z * 1.7, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = density * .16; ctx.strokeStyle = '#3b76e8'; ctx.lineWidth = .7;
      const step = mobile ? 14 : 9;
      for (let i = 0; i < PN; i += step) {
        const a = ps[i], b = ps[(i + step) % PN];
        const dx = (a.x - b.x) * W, dy = (a.y - b.y) * H;
        if (dx * dx + dy * dy < (W * .18) ** 2) {
          ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawTrails(dt) {
      for (let i = trails.length - 1; i >= 0; i--) {
        const tr = trails[i];
        tr.life -= dt * .0009;
        if (tr.life <= 0) { trails.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = tr.life * .5; ctx.fillStyle = tr.color;
        ctx.beginPath(); ctx.arc(tr.x, tr.y, tr.r * tr.life, 0, 7); ctx.fill(); ctx.restore();
      }
    }
    function drawSparks(dt) {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt * .06; s.y += s.vy * dt * .06;
        s.vx *= .985; s.vy *= .985; s.life -= dt * .0012;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = s.life; ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.2 * s.life + .6, 0, 7); ctx.fill(); ctx.restore();
      }
    }

    /* module panels (scene 4) */
    const MODS = [
      ['CREATE', 'إنشاء', C.blue, ['146+ قالبًا عربيًا وإنجليزيًا', '146+ Arabic & English templates'], (c, x, y, s) => { // pen
        c.save(); c.translate(x, y); c.rotate(-.7);
        c.fillStyle = C.cyan; rr(c, -s * .08, -s * .42, s * .16, s * .6, s * .05); c.fill();
        c.fillStyle = C.white; c.beginPath(); c.moveTo(-s * .08, s * .18); c.lineTo(0, s * .44); c.lineTo(s * .08, s * .18); c.closePath(); c.fill();
        c.restore();
      }],
      ['MANAGE', 'إدارة', C.emerald, ['جهات اتصال ومجموعات بلا تكرار', 'Contacts & groups, deduplicated'], (c, x, y, s) => { // people
        c.save(); c.translate(x, y); c.fillStyle = C.emerald;
        for (const [dx, dy, r] of [[0, -.16, .16], [-.26, .14, .13], [.26, .14, .13]]) {
          c.beginPath(); c.arc(dx * s, dy * s, r * s, 0, 7); c.fill();
        }
        c.restore();
      }],
      ['AUTOMATE', 'أتمتة', C.orange, ['جدولة سحابية مصممة لدورة كل 5 دقائق', 'Cloud scheduling designed for a 5-minute cycle'], (c, x, y, s) => { // cycle arrows
        c.save(); c.translate(x, y); c.strokeStyle = C.orange; c.lineWidth = s * .1; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 0, s * .3, -.4, 2.2); c.stroke();
        c.beginPath(); c.arc(0, 0, s * .3, 2.7, 5.4); c.stroke();
        for (const a of [2.2, 5.4]) {
          const px = Math.cos(a) * s * .3, py = Math.sin(a) * s * .3;
          c.save(); c.translate(px, py); c.rotate(a + 1.57); c.fillStyle = C.orange;
          c.beginPath(); c.moveTo(0, -s * .12); c.lineTo(s * .1, s * .08); c.lineTo(-s * .1, s * .08); c.closePath(); c.fill(); c.restore();
        }
        c.restore();
      }],
      ['ANALYZE', 'تحليل', C.cyan, ['نتائج كل حملة وتصدير CSV', 'Per-campaign results & CSV export'], (c, x, y, s) => { // bars
        c.save(); c.translate(x, y); c.fillStyle = C.cyan;
        for (let i = 0; i < 3; i++) {
          const h = s * (.3 + i * .18);
          rr(c, -s * .36 + i * s * .26, s * .3 - h, s * .16, h, s * .03); c.fill();
        }
        c.restore();
      }]
    ];

    function glassPanel(ctx, x, y, w, h, a) {
      ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = 'rgba(18,30,58,.78)';
      rr(ctx, x - w / 2, y - h / 2, w, h, 12); ctx.fill();
      ctx.strokeStyle = 'rgba(127,180,255,.4)'; ctx.lineWidth = 1.2;
      rr(ctx, x - w / 2, y - h / 2, w, h, 12); ctx.stroke();
      ctx.restore();
    }

    function frame(now) {
      if (dead) return;
      const t = now - t0, ts = t / 1000;
      const dt = Math.min(now - (frame.p || now), 50); frame.p = now;

      // background
      const bg = ctx.createRadialGradient(CX(), H * .3, 0, CX(), H * .55, Math.max(W, H) * .85);
      bg.addColorStop(0, '#16224a'); bg.addColorStop(.55, C.navy); bg.addColorStop(1, '#05070f');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const fadeIn = clamp(ts / .8, 0, 1);          // global open fade
      ctx.globalAlpha = 1;

      if (ts < 3) {                                     /* SCENE 1 — digital world */
        const k = ts / 3;
        ctx.save();
        const zoom = 1 + k * .08;
        ctx.translate(CX(), CY()); ctx.scale(zoom, zoom); ctx.translate(-CX(), -CY());
        field(t, .9 * fadeIn, 0);
        glowDot(ctx, W * .8, H * .7, 180, 'rgba(249,115,22,.16)', fadeIn);
        const gs = lerp(30, 66, eo(k));
        drawGmail(ctx, W * .66, H * .4, gs, fadeIn * .95);
        glowDot(ctx, W * .66, H * .4, gs * 1.6, 'rgba(37,99,235,.25)', fadeIn);
        ctx.restore();
      } else if (ts < 6) {                              /* SCENE 2 — the arrival */
        const k = (ts - 3) / 3;
        field(t, .55, 0);
        // gmail sweeps from right to center-left with trails
        const gk = eio(k);
        const gx = lerp(W * .66, W * .38, gk), gy = lerp(H * .4, H * .44, gk) + Math.sin(ts * 2.2) * 6;
        const gs = lerp(66, 120, eo(k));
        addTrail(gx - gs * .5, gy, C.cyan, 8); addTrail(gx - gs * .5, gy + 10, C.orange, 5.2);
        drawTrails(dt);
        drawGmail(ctx, gx, gy, gs, 1);
        // outlook from the left
        const ok = eio(clamp((k - .18) / .82, 0, 1));
        const ox = lerp(-80, W * .62, ok), oy = lerp(H * .2, H * .5, ok);
        addTrail(ox - 48, oy, C.cyan, 6.4);
        if (ok > 0) drawOutlook(ctx, ox, oy, lerp(40, 92, eo(k)), clamp(ok * 3, 0, 1));
        glowDot(ctx, CX(), CY(), 150 + Math.sin(ts * 3) * 12, 'rgba(37,99,235,.14)', 1);
      } else if (ts < 9) {                              /* SCENE 3 — the portal */
        const k = (ts - 6) / 3;
        field(t, .4, 0);
        drawTrails(dt);
        // portal ring
        const pr = Math.min(W, H) * .17;
        glowDot(ctx, CX(), CY(), pr * 2.2, 'rgba(37,99,235,.3)', 1);
        ctx.save(); ctx.translate(CX(), CY());
        ctx.strokeStyle = 'rgba(200,220,255,.35)'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(0, 0, pr, 0, 7); ctx.stroke();
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 3.4; ctx.setLineDash([pr * .9, pr * 1.6]);
        ctx.lineDashOffset = -ts * 90;
        ctx.beginPath(); ctx.arc(0, 0, pr + 8, 0, 7); ctx.stroke();
        ctx.strokeStyle = C.orange; ctx.setLineDash([pr * .5, pr * 2.2]);
        ctx.lineDashOffset = ts * 120;
        ctx.beginPath(); ctx.arc(0, 0, pr - 10, 0, 7); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        // icons converge into portal
        const ik = ei(clamp(k / .62, 0, 1));
        if (ik < 1) {
          drawGmail(ctx, lerp(W * .38, CX(), ik), lerp(H * .44, CY(), ik), lerp(120, 26, ik), 1 - ik * .4);
          drawOutlook(ctx, lerp(W * .62, CX(), ik), lerp(H * .5, CY(), ik), lerp(92, 22, ik), 1 - ik * .4);
        }
        // flash + core
        const fk = clamp((k - .62) / .16, 0, 1);
        if (fk > 0 && !frame.flashed) { frame.flashed = true; burstAt(CX(), CY(), mobile ? 30 : 60, [C.cyan, C.orange, C.white], 7); }
        if (fk > 0) glowDot(ctx, CX(), CY(), lerp(30, 320, eo(fk)) , `rgba(255,255,255,${.85 * (1 - fk)})`, 1);
        drawSparks(dt);
        const ck = clamp((k - .72) / .24, 0, 1);
        if (ck > 0) {
          glowDot(ctx, CX(), CY(), 130, 'rgba(34,211,238,.3)', ck);
          drawEnvelope(ctx, CX(), CY(), lerp(30, 110, eo(ck)), 0, ck);
        }
      } else if (ts < 13) {                             /* SCENE 4 — the engine */
        const k = (ts - 9) / 4;
        field(t, .3, 0);
        drawSparks(dt);
        // central interface
        const ca = eo(clamp(k / .25, 0, 1));
        const cw = Math.min(W * .3, 340), ch = cw * .62;
        glowDot(ctx, CX(), CY(), 220, 'rgba(37,99,235,.22)', ca);
        glassPanel(ctx, CX(), CY(), cw, ch, ca);
        ctx.save(); ctx.globalAlpha = ca;
        ctx.fillStyle = 'rgba(127,180,255,.9)';
        for (let i = 0; i < 3; i++) { rr(ctx, CX() - cw / 2 + 18, CY() - ch / 2 + 18 + i * 16, cw * (.5 - i * .08), 6, 3); ctx.fill(); }
        ctx.fillStyle = C.emerald;
        rr(ctx, CX() - cw / 2 + 18, CY() + ch / 2 - 26, 64, 14, 7); ctx.fill();
        ctx.restore();
        // modules in sequence + energy links
        const pos = [[.5, .14], [.83, .46], [.5, .84], [.17, .46]];
        MODS.forEach((m, i) => {
          const mk = eo(clamp((k - .18 - i * .15) / .22, 0, 1));
          if (mk <= 0) return;
          const mx = W * pos[i][0], my = H * pos[i][1];
          ctx.save(); ctx.globalAlpha = mk * (.6 + .4 * Math.sin(ts * 4 + i));
          ctx.strokeStyle = i % 2 ? C.orange : C.cyan; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(CX(), CY()); ctx.lineTo(mx, my); ctx.stroke(); ctx.restore();
          const mw = mobile ? 104 : 148, mh = mobile ? 76 : 96;
          glassPanel(ctx, mx, my, mw, mh, mk);
          ctx.save(); ctx.globalAlpha = mk;
          m[4](ctx, mx, my - mh * .16, mobile ? 26 : 34);
          txt(ctx, m[0], mx, my + mh * .22, mobile ? 11 : 13, C.white, 1, 800, 'Arial');
          if (!EN) txt(ctx, m[1], mx, my + mh * .42, mobile ? 10 : 11.5, '#9cc0ff', 1, 600);
          txt(ctx, EN ? m[3][1] : m[3][0], mx, my + mh / 2 + (mobile ? 11 : 14), mobile ? 9.5 : 10.5, '#7ee7f5', mk, 600, ARFONT);
          ctx.restore();
        });
      } else if (ts < 16) {                             /* SCENE 5 — design studio */
        const k = (ts - 13) / 3;
        field(t, .2, 0);
        const cw = Math.min(W * .42, 520), ch = cw * .68;
        const x0 = CX() - cw / 2, y0 = CY() - ch / 2;
        const ca = eo(clamp(k / .2, 0, 1));
        glassPanel(ctx, CX(), CY(), cw, ch, ca);
        ctx.save(); ctx.globalAlpha = ca;
        // window bar
        ctx.fillStyle = 'rgba(255,255,255,.16)';
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + 18 + i * 14, y0 + 16, 3.4, 0, 7); ctx.fill(); }
        const flipK = eio(clamp((k - .62) / .22, 0, 1)); // AR -> EN wipe
        const rtl = flipK < .5;
        const ax = f => rtl ? x0 + cw * (1 - f) : x0 + cw * f;       // anchor x by fraction
        const dir = rtl ? -1 : 1;
        const blocks = [
          i => { ctx.fillStyle = 'rgba(37,99,235,.5)'; rr(ctx, rtl ? x0 + cw - cw * .34 - 20 : x0 + 20, y0 + 40, cw * .34, ch * .3, 8); ctx.fill();
                 drawEnvelope(ctx, (rtl ? x0 + cw - cw * .34 - 20 : x0 + 20) + cw * .17, y0 + 40 + ch * .15, cw * .16, 0, 1); },
          i => { ctx.fillStyle = 'rgba(255,255,255,.85)'; rr(ctx, ax(.06) - (dir > 0 ? 0 : cw * .4), y0 + ch * .46, cw * .4, 10, 5); ctx.fill(); },
          i => { ctx.fillStyle = 'rgba(200,215,245,.55)';
                 for (let j = 0; j < 3; j++) { rr(ctx, ax(.06) - (dir > 0 ? 0 : cw * .52), y0 + ch * .56 + j * 14, cw * (.52 - j * .07), 7, 3.5); ctx.fill(); } },
          i => { ctx.fillStyle = C.emerald; rr(ctx, ax(.06) - (dir > 0 ? 0 : 110), y0 + ch * .78, 110, 22, 11); ctx.fill(); }
        ];
        const wipeX = x0 + cw * flipK;
        ctx.save();
        ctx.beginPath(); ctx.rect(x0, y0, cw, ch); ctx.clip();
        blocks.forEach((b, i) => {
          const bk = eo(clamp((k - .12 - i * .11) / .18, 0, 1));
          if (bk <= 0) return;
          ctx.save(); ctx.globalAlpha = bk;
          // wipe reveal for the flip
          if (flipK > 0 && flipK < 1) {
            ctx.beginPath();
            if (!rtl) ctx.rect(x0, y0, cw * (1 - flipK), ch); else ctx.rect(wipeX, y0, cw * flipK, ch);
            ctx.clip();
          }
          ctx.translate(0, (1 - bk) * 24);
          b(i);
          ctx.restore();
        });
        ctx.restore();
        txt(ctx, rtl ? (EN ? 'Professional Arabic template' : 'قالب عربي احترافي') : 'Professional English template', CX(), y0 + ch + 24, 14, '#9cc0ff', ca, 600);
        ctx.restore();
      } else if (ts < 19) {                             /* SCENE 6 — audience & automation */
        const k = (ts - 16) / 3;
        // contact particles clustering into groups
        const ck = eio(clamp(k / .45, 0, 1));
        const groups = [[.22, .3, C.cyan], [.5, .2, C.emerald], [.78, .3, C.orange]];
        for (let i = 0; i < 66; i++) {
          const g = groups[i % 3];
          const a = (i * 2.39996), r = (i % 11) * 4.2 + 6;
          const tx = g[0] * W + Math.cos(a) * r, ty = g[1] * H + Math.sin(a) * r * .7;
          const x = lerp(ps[i % PN].x * W, tx, ck), y = lerp(ps[i % PN].y * H, ty, ck);
          ctx.save(); ctx.globalAlpha = .8; ctx.fillStyle = g[2];
          ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); ctx.restore();
        }
        ctx.save(); ctx.globalAlpha = .25 * ck; ctx.strokeStyle = '#7fb4ff';
        for (const g of groups) {
          ctx.beginPath(); ctx.arc(g[0] * W, g[1] * H, 52, 0, 7); ctx.stroke();
        }
        ctx.restore();
        // workflow
        const wk = eo(clamp((k - .3) / .35, 0, 1));
        const labels = [['TRIGGER', 'محفّز'], ['EMAIL', 'رسالة'], ['FOLLOW-UP', 'متابعة'], ['ANALYTICS', 'تحليل']];
        ctx.save(); ctx.globalAlpha = wk;
        ctx.strokeStyle = 'rgba(127,180,255,.5)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        wfPath.forEach((p, i) => i ? ctx.lineTo(p[0] * W, p[1] * H) : ctx.moveTo(p[0] * W, p[1] * H));
        ctx.stroke();
        wfPath.forEach((p, i) => {
          const x = p[0] * W, y = p[1] * H;
          glowDot(ctx, x, y, 26, 'rgba(37,99,235,.4)', 1);
          ctx.fillStyle = '#16224a'; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill();
          ctx.strokeStyle = C.cyan; ctx.lineWidth = 1.6; ctx.stroke();
          txt(ctx, labels[i][0], x, y + 32, mobile ? 9 : 11, C.white, 1, 800, 'Arial');
          if (!EN) txt(ctx, labels[i][1], x, y + 46, mobile ? 9 : 10.5, '#9cc0ff', 1, 600);
        });
        ctx.restore();
        // envelopes travel the workflow
        if (wk > .6) for (let e = 0; e < 3; e++) {
          const ek = ((ts * .3 + e * .33) % 1);
          const seg = Math.min(2, Math.floor(ek * 3)), sk = ek * 3 - seg;
          const x = lerp(wfPath[seg][0], wfPath[seg + 1][0], sk) * W;
          const y = lerp(wfPath[seg][1], wfPath[seg + 1][1], sk) * H - 14;
          drawEnvelope(ctx, x, y, 26, 0, 1);
        }
      } else if (ts < 22) {                             /* SCENE 7 — campaign launch */
        const k = (ts - 19) / 3;
        field(t, .25, 0);
        const zk = 1 - eo(k) * .12; // pull back
        ctx.save(); ctx.translate(CX(), CY()); ctx.scale(zk, zk); ctx.translate(-CX(), -CY());
        // hub + nodes
        glowDot(ctx, CX(), CY(), 120, 'rgba(37,99,235,.35)', 1);
        drawEnvelope(ctx, CX(), CY(), 84, 0, 1);
        nodes.forEach((n, i) => {
          const nk = eo(clamp((k - .1 - i * .05) / .3, 0, 1));
          ctx.save(); ctx.globalAlpha = nk;
          ctx.fillStyle = '#16224a'; ctx.beginPath(); ctx.arc(n.x * W, n.y * H, 15, 0, 7); ctx.fill();
          ctx.strokeStyle = i % 2 ? C.orange : C.cyan; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.restore();
        });
        // launches
        launchers.forEach((L, i) => {
          const lk = clamp((k - .12 - L.d * .5) / .55, 0, 1);
          if (lk <= 0) return;
          const mx = (CX() + L.tx * W) / 2, my = Math.min(CY(), L.ty * H) - 90 - (i % 3) * 26;
          const x = lerp(lerp(CX(), mx, lk), lerp(mx, L.tx * W, lk), lk);
          const y = lerp(lerp(CY(), my, lk), lerp(my, L.ty * H, lk), lk);
          addTrail(x, y, L.hue, 5);
          if (lk < 1) drawEnvelope(ctx, x, y, 30, Math.atan2(L.ty * H - CY(), L.tx * W - CX()) * .25, 1, i % 2 ? '#f4842a' : null);
          else if (!L.done) { L.done = true; burstAt(L.tx * W, L.ty * H, 8, [L.hue, C.white], 2.4); }
        });
        drawTrails(dt); drawSparks(dt);
        ctx.restore();
      } else {                                          /* SCENE 8 — convergence to brand */
        const k = (ts - 22) / 4;
        const ck = ei(clamp(k / .5, 0, 1));
        // particles converge
        for (let i = 0; i < PN; i += 2) {
          const p = ps[i];
          const x = lerp(p.x * W, CX(), ck), y = lerp(p.y * H, CY(), ck);
          ctx.save(); ctx.globalAlpha = (1 - ck * .7) * .8;
          ctx.fillStyle = i % 4 ? C.cyan : C.orange;
          ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); ctx.restore();
        }
        drawSparks(dt);
        // energy ring
        const rr2 = lerp(Math.min(W, H) * .3, Math.min(W, H) * .19, eo(k));
        ctx.save(); ctx.translate(CX(), CY());
        ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.setLineDash([rr2 * 1.1, rr2 * 1.9]);
        ctx.lineDashOffset = -ts * 60; ctx.globalAlpha = .8;
        ctx.beginPath(); ctx.arc(0, 0, rr2, 0, 7); ctx.stroke();
        ctx.strokeStyle = C.orange; ctx.setLineDash([rr2 * .5, rr2 * 2.4]);
        ctx.lineDashOffset = ts * 80;
        ctx.beginPath(); ctx.arc(0, 0, rr2 - 12, 0, 7); ctx.stroke();
        ctx.restore();
        glowDot(ctx, CX(), CY(), 200, 'rgba(37,99,235,.28)', 1);
        glowDot(ctx, CX(), CY(), 90, 'rgba(249,115,22,.16)', 1);
        // fade the whole canvas out as the DOM brand reveal comes in
        canvas.style.opacity = clamp(1 - (ts - 23.6) / 1.6, 0, 1);
      }

      caption(ts);
      if (ts > 24.4 && !finFired) { finFired = true; onFin && onFin(); }
      if (t < FILM_MS) raf = requestAnimationFrame(frame);
      else { canvas.style.opacity = 0; if (!endFired) { endFired = true; onEnd && onEnd(); } }
    }
    raf = requestAnimationFrame(frame);
    return () => { dead = true; cancelAnimationFrame(raf); removeEventListener('resize', fit); };
  }

  window.__mfCine = {
    play(canvas, onFin, onEnd) { return play(canvas, onFin, onEnd); },
    FILM_MS
  };
})();
