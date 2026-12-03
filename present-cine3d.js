/* MailForge — cinematic 3D intro (Three.js/WebGL).
   Same timeline, captions and contract as the 2D film (present-cine.js):
   __mfCine3D.play(canvas, onFin, onEnd) -> stop function (null on WebGL failure).
   Story: the problem (scattered tools, guesswork) -> the solution (one system
   through your own mailbox) -> the real features. Captions are verified
   platform/site copy only, hedged scheduling wording kept.
   Polish (3 Dec 2026): env-map reflections, portal light beams, letterbox +
   grain + chromatic aberration, handheld sway, cut pulses, synthesized WebAudio
   score (on by default, resumes on first gesture), full-bleed frame (no
   letterbox), adaptive resolution. */
(function () {
  'use strict';
  const FILM_MS = 30000;

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, k) => a + (b - a) * k;
  const eo = k => 1 - Math.pow(1 - k, 3);
  const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

  function available() {
    if (!window.THREE || !THREE.WebGLRenderer || !THREE.EffectComposer || !THREE.UnrealBloomPass) return false;
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (_) { return false; }
  }

  // canvas-texture helpers (accurate glyphs, Arabic-capable)
  function texCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
  const ARFONT = '"IBM Plex Sans Arabic", Cairo, Arial, sans-serif';

  function gmailTex() {
    const [c, x] = texCanvas(512, 360);
    x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 360);
    const lw = 42, m = 26;
    x.lineCap = 'round'; x.lineJoin = 'round';
    // M strokes (accurate 4-color Gmail mark)
    x.lineWidth = lw;
    x.strokeStyle = '#EA4335'; x.beginPath(); x.moveTo(m + lw / 2, 300); x.lineTo(m + lw / 2, 96); x.lineTo(256, 208); x.stroke();
    x.strokeStyle = '#FBBC05'; x.beginPath(); x.moveTo(512 - m - lw / 2, 96); x.lineTo(256, 208); x.stroke();
    x.strokeStyle = '#4285F4'; x.beginPath(); x.moveTo(256, 208); x.lineTo(512 - m - lw / 2, 96); x.lineTo(512 - m - lw / 2, 300); x.stroke();
    x.strokeStyle = '#34A853'; x.beginPath(); x.moveTo(m + lw / 2, 300); x.lineTo(512 - m - lw / 2, 300); x.stroke();
    // top fold cover
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(m, 70); x.lineTo(256, 196); x.lineTo(512 - m, 70); x.lineTo(512 - m, 30); x.lineTo(m, 30); x.closePath(); x.fill();
    x.strokeStyle = '#EA4335'; x.lineWidth = lw; x.beginPath(); x.moveTo(m + lw / 2, 60); x.lineTo(256, 186); x.stroke();
    x.strokeStyle = '#4285F4'; x.beginPath(); x.moveTo(512 - m - lw / 2, 60); x.lineTo(256, 186); x.stroke();
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function outlookTex() {
    const [c, x] = texCanvas(512, 360);
    x.fillStyle = '#0F6CBD'; x.fillRect(0, 0, 512, 360);
    x.fillStyle = '#fff'; x.font = '800 240px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('O', 256, 196);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function moduleTex(en, ar, detail, accent) {
    const [c, x] = texCanvas(512, 300);
    x.fillStyle = 'rgba(16,24,48,.92)'; x.fillRect(0, 0, 512, 300);
    x.strokeStyle = accent; x.lineWidth = 5; x.globalAlpha = .9;
    x.beginPath(); x.moveTo(24, 14); x.lineTo(488, 14); x.stroke(); x.globalAlpha = 1;
    x.globalAlpha = .85; x.fillStyle = accent; x.beginPath(); x.arc(256, 82, 20, 0, 7); x.fill(); x.globalAlpha = 1;
    x.fillStyle = '#fff'; x.font = '800 44px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(en, 256, 150);
    x.fillStyle = '#9cc0ff'; x.font = '600 36px ' + ARFONT; x.fillText(ar, 256, 200);
    x.fillStyle = '#7ee7f5'; x.font = '600 27px ' + ARFONT; x.fillText(detail, 256, 252);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function chipTex(text, accent) {
    const [c, x] = texCanvas(420, 110);
    x.fillStyle = 'rgba(16,24,48,.95)'; x.fillRect(0, 0, 420, 110);
    x.strokeStyle = accent; x.lineWidth = 4; x.strokeRect(4, 4, 412, 102);
    x.fillStyle = '#dcebff'; x.font = '600 44px ' + ARFONT; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, 210, 58);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }

  function makeEnvelope(scale, bodyColor, emissive) {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshPhysicalMaterial({ color: bodyColor, metalness: .15, roughness: .3, clearcoat: 1, clearcoatRoughness: .18, emissive: emissive || 0x0a1428, emissiveIntensity: .35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6 * scale, 1.05 * scale, .16 * scale), bodyMat);
    g.add(body);
    const flapMat = new THREE.MeshPhysicalMaterial({ color: 0xdfe9ff, metalness: .1, roughness: .4, clearcoat: .8, side: THREE.DoubleSide });
    const shape = new THREE.Shape();
    shape.moveTo(-.78 * scale, .5 * scale); shape.lineTo(.78 * scale, .5 * scale); shape.lineTo(0, -.06 * scale); shape.closePath();
    const flap = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: .05 * scale, bevelEnabled: false }), flapMat);
    flap.position.z = .09 * scale;
    g.add(flap);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.6 * scale, .09 * scale, .17 * scale),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    stripe.position.y = -.44 * scale; g.add(stripe);
    return g;
  }

  function makeTrail(color, n) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) { const f = 1 - i / n; col[i * 3] = c.r * f; col[i * 3 + 1] = c.g * f; col[i * 3 + 2] = c.b * f; }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending }));
    line.frustumCulled = false;
    const pts = [];
    return {
      line,
      push(x, y, z) {
        pts.unshift([x, y, z]); if (pts.length > n) pts.pop();
        const p = geo.attributes.position.array;
        for (let i = 0; i < n; i++) { const q = pts[Math.min(i, pts.length - 1)] || [x, y, z]; p[i * 3] = q[0]; p[i * 3 + 1] = q[1]; p[i * 3 + 2] = q[2]; }
        geo.attributes.position.needsUpdate = true;
      }
    };
  }

  function play(canvas, onFin, onEnd, onFail) {
    if (!available()) return null;
    const EN = document.documentElement.lang === 'en';
    const mobile = innerWidth < 640;
    const hx = mobile ? .5 : 1;   // portrait: compress wide layouts horizontally
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
    } catch (_) { return null; }
    const dprSteps = [Math.min(devicePixelRatio || 1, mobile ? 1.6 : 2), 1.4, 1.15, 1];
    let dprI = 0, curDpr = dprSteps[0];
    renderer.setPixelRatio(curDpr);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b14);
    scene.fog = new THREE.FogExp2(0x070b14, .028);
    const cam = new THREE.PerspectiveCamera(mobile ? 66 : 55, 1, .1, 200);
    cam.position.set(0, 0, 24);

    scene.add(new THREE.AmbientLight(0x334466, .9));
    const key = new THREE.PointLight(0x4d7dff, 1.15, 120); key.position.set(8, 10, 14); scene.add(key);
    const rim = new THREE.PointLight(0xf97316, .9, 120); rim.position.set(-10, -6, 8); scene.add(rim);
    const front = new THREE.PointLight(0xbfd8ff, .45, 90); front.position.set(0, 0, 22); scene.add(front);

    // starfield
    const starN = mobile ? 700 : 1600;
    const sGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(starN * 3), sCol = new Float32Array(starN * 3);
    for (let i = 0; i < starN; i++) {
      sPos[i * 3] = (Math.random() - .5) * 160; sPos[i * 3 + 1] = (Math.random() - .5) * 100; sPos[i * 3 + 2] = -Math.random() * 120 - 6;
      const c = new THREE.Color().setHSL(.58 + Math.random() * .1, .7, .55 + Math.random() * .35);
      sCol[i * 3] = c.r; sCol[i * 3 + 1] = c.g; sCol[i * 3 + 2] = c.b;
    }
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    const stars = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: .16, vertexColors: true, transparent: true, opacity: .85 }));
    scene.add(stars);

    // sparks
    const sparkN = mobile ? 140 : 300;
    const spGeo = new THREE.BufferGeometry();
    const spPos = new Float32Array(sparkN * 3), spVel = [], spCol = new Float32Array(sparkN * 3);
    const sparkPalette = [new THREE.Color(0x22d3ee), new THREE.Color(0xf97316), new THREE.Color(0xffffff)];
    for (let i = 0; i < sparkN; i++) {
      spPos[i * 3] = (Math.random() - .5) * 70; spPos[i * 3 + 1] = (Math.random() - .5) * 44; spPos[i * 3 + 2] = (Math.random() - .5) * 40;
      spVel.push([(Math.random() - .5) * .02, (Math.random() - .5) * .02, (Math.random() - .5) * .01]);
      const c = sparkPalette[i % 3]; spCol[i * 3] = c.r; spCol[i * 3 + 1] = c.g; spCol[i * 3 + 2] = c.b;
    }
    spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
    spGeo.setAttribute('color', new THREE.BufferAttribute(spCol, 3));
    const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ size: .22, vertexColors: true, transparent: true, opacity: .8, blending: THREE.AdditiveBlending }));
    scene.add(sparks);

    // procedural environment map - glossy materials get real light to reflect
    try {
      const [ec, ex] = texCanvas(256, 128);
      const ebg = ex.createLinearGradient(0, 0, 0, 128);
      ebg.addColorStop(0, '#0b1430'); ebg.addColorStop(.5, '#0e1a3f'); ebg.addColorStop(.82, '#16296b'); ebg.addColorStop(1, '#05080f');
      ex.fillStyle = ebg; ex.fillRect(0, 0, 256, 128);
      const blob = (cx, cy, r, col) => { const g = ex.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ex.fillStyle = g; ex.beginPath(); ex.arc(cx, cy, r, 0, 7); ex.fill(); };
      blob(46, 40, 46, 'rgba(34,211,238,.85)');
      blob(214, 52, 40, 'rgba(249,115,22,.7)');
      blob(128, 20, 34, 'rgba(255,255,255,.5)');
      blob(128, 116, 60, 'rgba(37,99,235,.5)');
      const envTex = new THREE.CanvasTexture(ec);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromEquirectangular(envTex).texture;
      pmrem.dispose(); envTex.dispose();
    } catch (_) {}

    // scene objects
    const gmail = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.5, .3),
      new THREE.MeshPhysicalMaterial({ map: gmailTex(), metalness: .05, roughness: .45, clearcoat: .5, clearcoatRoughness: .3 }));
    const outlook = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.5, .3),
      new THREE.MeshPhysicalMaterial({ map: outlookTex(), metalness: .05, roughness: .45, clearcoat: .5, clearcoatRoughness: .3 }));
    const heroEnv = makeEnvelope(2.2, 0x2563eb);
    const portal = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.4, .34, 24, 90),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.7, .12, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    const disc = new THREE.Mesh(new THREE.CircleGeometry(4.6, 48),
      new THREE.MeshBasicMaterial({ color: 0x123, transparent: true, opacity: .55, side: THREE.DoubleSide }));
    // volumetric light beams flooding out of the portal (apex at the ring, widening toward camera)
    const beam = new THREE.Mesh(new THREE.ConeGeometry(5, 15, 32, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x2f8fe8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    beam.rotation.x = -Math.PI / 2; beam.position.z = 7.5;
    const beam2 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 13, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    beam2.rotation.x = -Math.PI / 2; beam2.position.z = 6.5;
    portal.add(ring, ring2, disc, beam, beam2);

    const glassUI = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.BoxGeometry(11, 6.8, .3),
      new THREE.MeshPhysicalMaterial({ color: 0x3d5a99, metalness: .2, roughness: .12, transparent: true, opacity: .34, clearcoat: 1 }));
    glassUI.add(glass);
    const bars = [];
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(6.4 - i * 1.1, .42, .1), new THREE.MeshBasicMaterial({ color: 0x7fb4ff }));
      b.position.set(-1.2 + i * .1, 2 - i * 1.05, .25); glassUI.add(b); bars.push(b);
    }
    const okBtn = new THREE.Mesh(new THREE.BoxGeometry(2.6, .8, .12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
    okBtn.position.set(-2.6, -2.3, .25); glassUI.add(okBtn);

    // problem scenes: scattered-tool cards (muted, tumbling)
    const PROB = [
      ['WRITE', 'تكتب الرسالة هنا', '#64748B'],
      ['DESIGN', 'والتصميم في مكان آخر', '#7C6A5A'],
      ['CONTACTS', 'والعملاء في جدول', '#5A6B7C'],
      ['RESULTS?', 'وأين النتائج؟', '#8A5A5A']
    ];
    const probCards = PROB.map(p => new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.3, .2),
      new THREE.MeshPhysicalMaterial({ map: moduleTex(p[0], p[1], '', p[2]), metalness: .1, roughness: .55, clearcoat: .4, transparent: true, emissive: new THREE.Color(p[2]), emissiveIntensity: 0 })));
    const probPos = [[-10, 4.5, -8], [10, 3.5, -10], [-8, -5, -9], [9, -4.5, -7]].map(p => [p[0] * hx, p[1], p[2]]);

    const MODS = [
      ['CREATE', 'إنشاء', '146+ قالبًا عربيًا وإنجليزيًا', '146+ Arabic & English templates', '#2563EB'],
      ['MANAGE', 'إدارة', 'جهات اتصال ومجموعات بلا تكرار', 'Contacts & groups, deduplicated', '#10B981'],
      ['AUTOMATE', 'أتمتة', 'جدولة سحابية مصممة لدورة كل 5 دقائق', 'Cloud scheduling designed for a 5-minute cycle', '#F97316'],
      ['ANALYZE', 'تحليل', 'نتائج كل حملة وتصدير CSV', 'Per-campaign results & CSV export', '#22D3EE']
    ];
    const modMeshes = MODS.map(m => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4, .22),
        new THREE.MeshPhysicalMaterial({ map: moduleTex(m[0], m[1], EN ? m[3] : m[2], m[4]), metalness: .15, roughness: .3, clearcoat: .9, emissive: new THREE.Color(m[4]), emissiveIntensity: .12 }));
      return mesh;
    });
    const modLines = modMeshes.map(m => {
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      return new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x4d7dff, transparent: true, opacity: .5 }));
    });

    const chip1 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.2, .14), new THREE.MeshBasicMaterial({ map: chipTex('{{الاسم}}', '#22D3EE') }));
    const chip2 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.2, .14), new THREE.MeshBasicMaterial({ map: chipTex(EN ? 'Pre-send check ✓' : 'فحص قبل الإرسال ✓', '#10B981') }));

    // contact clusters
    const clusters = new THREE.Group();
    const clColors = [0x22d3ee, 0x10b981, 0xf97316];
    for (let c = 0; c < 3; c++) {
      const n = mobile ? 10 : 16;
      const geo = new THREE.SphereGeometry(.3, 10, 10);
      const mat = new THREE.MeshBasicMaterial({ color: clColors[c] });
      const inst = new THREE.InstancedMesh(geo, mat, n);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < n; i++) {
        dummy.position.set((Math.random() - .5) * 4.4, (Math.random() - .5) * 3.4, (Math.random() - .5) * 2.4);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      }
      inst.position.set((c - 1) * 12 * hx, c === 1 ? 4.4 : -3.6, -2 - c * 2);
      clusters.add(inst);
    }
    const wfNodes = [], wfGroup = new THREE.Group();
    const wfLabels = [['TRIGGER', 'مشغل'], ['EMAIL', 'رسالة'], ['FOLLOW-UP', 'متابعة'], ['ANALYTICS', 'تحليل']];
    wfLabels.forEach((l, i) => {
      const node = new THREE.Mesh(new THREE.SphereGeometry(.8, 18, 18),
        new THREE.MeshPhysicalMaterial({ color: 0x16224a, metalness: .3, roughness: .3, clearcoat: 1, emissive: i % 2 ? 0xf97316 : 0x22d3ee, emissiveIntensity: .35 }));
      node.position.set((i - 1.5) * 7.4 * hx, -3.5, 0);
      wfGroup.add(node); wfNodes.push(node);
      const lt = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.5),
        new THREE.MeshBasicMaterial({ map: chipTex(EN ? l[0] : l[1], i % 2 ? '#F97316' : '#22D3EE'), transparent: true }));
      lt.position.set((i - 1.5) * 7.4 * hx, -5.6, 0); wfGroup.add(lt);
      if (i) {
        const lg = new THREE.BufferGeometry().setFromPoints([wfNodes[i - 1].position, node.position]);
        wfGroup.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x4d7dff, transparent: true, opacity: .55 })));
      }
    });
    const wfEnv = makeEnvelope(.8, 0x2563eb);

    const hubEnv = makeEnvelope(1.8, 0x2563eb);
    const nodes = [], flyers = [], flyerTrails = [];
    const nodePos = [];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 - Math.PI / 2;
      const p = new THREE.Vector3(Math.cos(a) * 15 * hx, Math.sin(a) * 8.4, -2 - (i % 3) * 3);
      nodePos.push(p);
      const nd = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 18),
        new THREE.MeshPhysicalMaterial({ color: 0x16224a, metalness: .3, roughness: .3, clearcoat: 1, emissive: i % 2 ? 0xf97316 : 0x22d3ee, emissiveIntensity: .4 }));
      nd.position.copy(p); nodes.push(nd);
      const f = makeEnvelope(.7, i % 2 ? 0xf4842a : 0x2563eb);
      flyers.push(f); flyerTrails.push(makeTrail(i % 2 ? 0xf97316 : 0x22d3ee, 36));
    }
    const energyRing = new THREE.Mesh(new THREE.TorusGeometry(3, .2, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0 }));

    const all = [gmail, outlook, heroEnv, portal, glassUI, chip1, chip2, clusters, wfGroup, wfEnv, hubEnv, energyRing, ...probCards, ...modMeshes, ...modLines, ...nodes, ...flyers, ...flyerTrails.map(t => t.line)];
    all.forEach(o => { o.visible = false; scene.add(o); });

    // post-processing
    const size = new THREE.Vector2();
    renderer.getSize(size);
    const composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene, cam));
    const bloom = new THREE.UnrealBloomPass(size, mobile ? .55 : .68, .5, .78);
    composer.addPass(bloom);
    composer.addPass(new THREE.ShaderPass({
      uniforms: { tDiffuse: { value: null }, amount: { value: mobile ? .0011 : .0015 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D tDiffuse;uniform float amount;varying vec2 vUv;void main(){vec2 d=(vUv-.5)*amount;float r=texture2D(tDiffuse,vUv+d).r;float g=texture2D(tDiffuse,vUv).g;float b=texture2D(tDiffuse,vUv-d).b;gl_FragColor=vec4(r,g,b,1.);}'
    }));
    composer.addPass(new THREE.ShaderPass(THREE.FXAAShader));

    // caption overlay (DOM, matches the 2D film's pill)
    const host = canvas.parentElement || document.body;
    const cap = document.createElement('div');
    cap.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);bottom:' + (mobile ? '86px' : '54px') + ';z-index:4;max-width:92vw;padding:8px 17px;border-radius:999px;background:rgba(10,15,29,.72);border:1px solid rgba(34,211,238,.35);color:#dcebff;font:600 ' + (mobile ? 12 : 14) + 'px ' + ARFONT + ';text-align:center;opacity:0;transition:opacity .4s;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    host.append(cap);
    const vig = document.createElement('div');
    vig.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(4,7,14,.55) 100%)';
    host.append(vig);

    // full-bleed film (no letterbox bars - user request 3 Dec): grain, progress line, sound toggle
    const [nc, nx] = texCanvas(96, 96);
    const ndat = nx.createImageData(96, 96);
    for (let i = 0; i < ndat.data.length; i += 4) { const v = 118 + Math.random() * 40; ndat.data[i] = ndat.data[i + 1] = ndat.data[i + 2] = v; ndat.data[i + 3] = 255; }
    nx.putImageData(ndat, 0, 0);
    const grain = document.createElement('div');
    grain.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;opacity:' + (mobile ? .04 : .05) + ';mix-blend-mode:overlay;background-image:url(' + nc.toDataURL() + ')';
    host.append(grain);
    const prog = document.createElement('div');
    prog.style.cssText = 'position:absolute;left:0;bottom:0;height:2px;width:0;z-index:5;pointer-events:none;background:linear-gradient(90deg,#22d3ee,#2563eb);opacity:.6';
    host.append(prog);
    const sndBtn = document.createElement('button');
    sndBtn.type = 'button';
    sndBtn.textContent = '🔊';
    sndBtn.title = EN ? 'Sound' : 'الصوت';
    sndBtn.setAttribute('aria-label', EN ? 'Toggle sound' : 'تشغيل الصوت');
    sndBtn.style.cssText = 'position:absolute;top:14px;right:14px;z-index:6;padding:7px 11px;border-radius:999px;border:1px solid rgba(34,211,238,.35);background:rgba(10,15,29,.6);color:#dcebff;font-size:14px;cursor:pointer;opacity:.85';
    host.append(sndBtn);

    // WebAudio score (user request 3 Dec): cinematic and confident, synthesized in
    // realtime - no audio files, no cost. Soft swelling pad notes for the problem
    // scenes, a lift when the solution portal opens, a quiet pulse + pentatonic
    // arpeggio while the features run, a warm resolve at the brand screen.
    // No sustained low oscillators (the user heard the old drone as a buzz and
    // asked it gone, 3 Dec). On by default;
    // browsers block autoplay audio before a gesture, so the context resumes on
    // first click/tap/key (the reduced-motion play button is itself a gesture).
    let ac = null, master = null, noiseBuf = null, soundOn = true;
    let padNext = 0, arpNext = 0, arpStep = 0, pulseNext = 0, scoreState = '';
    const CHORDS = {
      dark:    { f: [55, 82.4, 110, 164.8], lp: 260 },        // A1 E2 A2 E3 - sparse, low
      lift:    { f: [65.4, 98, 130.8, 196], lp: 900 },        // C2 G2 C3 G3 - the door opens
      drive:   { f: [65.4, 98, 130.8, 196], lp: 700 },        // same root, confident
      resolve: { f: [65.4, 98, 130.8, 220, 293.7], lp: 1400 } // C add9 warmth for the brand
    };
    const ensureAudio = () => {
      if ((ac && ac.state !== 'closed') || !soundOn) return;
      ac = null; scoreState = '';
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
        noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        master.gain.linearRampToValueAtTime(.8, ac.currentTime + 1.5);
      } catch (_) { ac = null; }
    };
    const setScore = name => {
      if (!ac || scoreState === name || !CHORDS[name]) return;
      scoreState = name;
    };
    // soft pad NOTE (not a drone): a gentle sine + a quiet triangle octave with a
    // slow swell and full release, re-struck every couple of seconds. No
    // oscillator ever runs continuously, so there is no hum or buzz.
    const padNote = (freq, when, vol, dur) => {
      [['sine', freq, vol], ['triangle', freq * 2, vol * .3]].forEach(pair => {
        const o = ac.createOscillator(); o.type = pair[0]; o.frequency.value = pair[1];
        const g = ac.createGain();
        g.gain.setValueAtTime(.0001, when);
        g.gain.linearRampToValueAtTime(pair[2], when + .45);
        g.gain.setValueAtTime(pair[2], when + dur - 1);
        g.gain.exponentialRampToValueAtTime(.0001, when + dur);
        o.connect(g); g.connect(master); o.start(when); o.stop(when + dur + .05);
      });
    };
    const pluck = (freq, when, vol) => {
      const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
      const g = ac.createGain();
      g.gain.setValueAtTime(.0001, when); g.gain.exponentialRampToValueAtTime(vol, when + .015);
      g.gain.exponentialRampToValueAtTime(.0001, when + .38);
      o.connect(g); g.connect(master); o.start(when); o.stop(when + .45);
    };
    const thump = when => {
      const o = ac.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(120, when); o.frequency.exponentialRampToValueAtTime(48, when + .12);
      const g = ac.createGain();
      g.gain.setValueAtTime(.0001, when); g.gain.exponentialRampToValueAtTime(.14, when + .012);
      g.gain.exponentialRampToValueAtTime(.0001, when + .3);
      o.connect(g); g.connect(master); o.start(when); o.stop(when + .35);
    };
    const chime = () => {
      if (!ac || !soundOn) return;
      const now = ac.currentTime;
      [523.25, 784, 1046.5].forEach((f, i) => {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        const g = ac.createGain();
        g.gain.setValueAtTime(.0001, now + i * .09); g.gain.exponentialRampToValueAtTime(.06, now + i * .09 + .02);
        g.gain.exponentialRampToValueAtTime(.0001, now + i * .09 + 1.4);
        o.connect(g); g.connect(master); o.start(now + i * .09); o.stop(now + i * .09 + 1.5);
      });
    };
    const whoosh = () => {
      if (!ac || !soundOn || !noiseBuf) return;
      try {
        const now = ac.currentTime, dur = .55;
        const src = ac.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
        const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1;
        bp.frequency.setValueAtTime(280, now); bp.frequency.exponentialRampToValueAtTime(2400, now + dur * .8);
        const g = ac.createGain(); g.gain.setValueAtTime(.0001, now);
        g.gain.exponentialRampToValueAtTime(.16, now + .1); g.gain.exponentialRampToValueAtTime(.0001, now + dur);
        src.connect(bp); bp.connect(g); g.connect(ac.destination);
        src.start(now); src.stop(now + dur + .05);
      } catch (_) {}
    };
    sndBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      window.__mfSoundOn = soundOn; // the final-slide cannon respects the same toggle
      sndBtn.textContent = soundOn ? '🔊' : '🔇';
      if (soundOn) { ensureAudio(); if (ac && ac.resume) ac.resume().catch(() => {}); if (ac && master) master.gain.setTargetAtTime(.8, ac.currentTime, .3); }
      else if (ac && master) master.gain.setTargetAtTime(0, ac.currentTime, .15);
    });
    ensureAudio();
    const resumeAudio = () => { if (ac && ac.state === 'suspended' && soundOn) ac.resume().catch(() => {}); };
    addEventListener('pointerdown', resumeAudio);
    addEventListener('keydown', resumeAudio);

    const CAPS = [
      [.6, 2.8, 'تكتب الرسالة في مكان، والتصميم في مكان آخر، وقائمة العملاء في جدول', 'You write the message in one place, the design in another, contacts in a sheet'],
      [3.2, 5.8, 'ثم ترسل… وتعود تبحث عن النتائج وتتابع من لم يتفاعل', 'Then you send… and go back hunting for results and follow-ups'],
      [6.6, 8.9, 'من بريدك أنت — Gmail وOutlook — إلى منظومة واحدة', 'From your own mailbox - Gmail & Outlook - into one system'],
      [13.2, 15.8, 'محرر مرئي، ومتغيرات لكل مستلم، وفحص للرسالة قبل الإرسال', 'Visual editor, per-recipient variables, and a pre-send message check'],
      [16.2, 18.8, 'استيراد من CSV وExcel وGoogle Sheets دون تكرار', 'Import from CSV, Excel and Google Sheets, deduplicated'],
      [19.2, 21.8, 'الجدولة مصممة لتُرسل من الخادم في الخلفية، دون ضمان للتنفيذ أو التوقيت', 'Scheduling is designed to send from the server in the background, with no promise of execution or timing'],
      [22.5, 24.3, 'نتائج كل حملة في منظومة واحدة', 'Every campaign result, in one system']
    ];

    const resize = () => {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
      cam.aspect = w / h; cam.updateProjectionMatrix();
      const passes = composer.passes; const fx = passes[passes.length - 1];
      if (fx && fx.material && fx.material.uniforms.resolution) fx.material.uniforms.resolution.value.set(1 / (w * curDpr), 1 / (h * curDpr));
    };
    resize();
    addEventListener('resize', resize);

    const camTo = (x, y, z, lx, ly, lz, k) => {
      cam.position.x = lerp(cam.position.x, x, k);
      cam.position.y = lerp(cam.position.y, y, k);
      cam.position.z = lerp(cam.position.z, z, k);
      cam.lookAt(lx, ly, lz);
    };
    const show = o => { o.visible = true; };

    // phones whose GPU/driver accepts a WebGL context but renders nothing
    // (observed on a real device 3 Dec): sample the frame after it is drawn;
    // if every probe is black, or the context is lost, bail out through onFail
    // so the caller can swap in the 2D film on a fresh canvas.
    let failed = false, blankChecked = false;
    const fail = () => { if (failed || stopped) return; failed = true; cleanup(); onFail && onFail(); };
    const onLost = e => { e.preventDefault(); fail(); };
    canvas.addEventListener('webglcontextlost', onLost);

    const t0 = performance.now();
    let raf = 0, finFired = false, stopped = false;
    const CUTS = [3, 6, 9, 13, 16, 19, 22];
    let cutI = 0, pulse = 0, frameN = 0;
    let lastMs = t0, ftAcc = 0, ftN = 0, govT = t0;

    function frame() {
      if (stopped) return;
      raf = requestAnimationFrame(frame);
      if ((frameN & 31) === 0) sndBtn.dataset.ac = ac ? ac.state : 'no-ac';
      const nowMs = performance.now();
      const dtF = nowMs - lastMs; lastMs = nowMs;
      const t = (nowMs - t0) / 1000;
      const ts = Math.min(t, FILM_MS / 1000);

      // adaptive resolution: sustained slow frames step the pixel ratio down
      ftAcc += dtF; ftN++;
      if (nowMs - govT > 1800 && ftN > 20) {
        const avg = ftAcc / ftN;
        if (avg > 25 && dprI < dprSteps.length - 1) { dprI++; curDpr = dprSteps[dprI]; renderer.setPixelRatio(curDpr); resize(); }
        ftAcc = 0; ftN = 0; govT = nowMs;
      }

      // scene-cut pulse (bloom kick + whoosh when sound is on)
      if (cutI < CUTS.length && ts >= CUTS[cutI]) { const cut = CUTS[cutI++]; pulse = .3; whoosh(); if (cut === 9 || cut === 22) chime(); }
      pulse = Math.max(0, pulse - dtF * .0011);
      if ((frameN++ & 3) === 0) grain.style.backgroundPosition = ((Math.random() * 96) | 0) + 'px ' + ((Math.random() * 96) | 0) + 'px';
      prog.style.width = (ts / 30 * 100).toFixed(2) + '%';

      // the score follows the story: dark -> lift -> drive -> resolve, outro fade
      try {
      if (ac && soundOn) {
        setScore(ts < 6 ? 'dark' : ts < 9 ? 'lift' : ts < 22 ? 'drive' : 'resolve');
        const nowA = ac.currentTime;
        {
          const c = CHORDS[scoreState] || CHORDS.dark;
          while (padNext < nowA + .4) { if (padNext > nowA - .05) { const w = Math.max(padNext, nowA); padNote(c.f[0], w, .045, 2.7); padNote(c.f[2] || c.f[0] * 2, w + .07, .026, 2.7); } padNext = Math.max(padNext, nowA) + 2.35; }
        }
        if (scoreState === 'drive' || scoreState === 'resolve') {
          const PENT = [1, 1.189, 1.335, 1.498, 1.782, 2, 2.378];
          while (arpNext < nowA + .35) { if (arpNext > nowA - .05) pluck(261.6 * PENT[arpStep % PENT.length], Math.max(arpNext, nowA), .045); arpStep++; arpNext = Math.max(arpNext, nowA) + .3; }
          while (pulseNext < nowA + .35) { if (pulseNext > nowA - .05) thump(Math.max(pulseNext, nowA)); pulseNext = Math.max(pulseNext, nowA) + .6; }
        }
        if (ts > 24.4) master.gain.setTargetAtTime(0, nowA, 1.2);
      }
      } catch (e) { sndBtn.dataset.err = String(e && e.message || e).slice(0, 80); }

      // stars + sparks drift
      stars.rotation.z = t * .004;
      const pp = spGeo.attributes.position.array;
      for (let i = 0; i < sparkN; i++) {
        pp[i * 3] += spVel[i][0]; pp[i * 3 + 1] += spVel[i][1]; pp[i * 3 + 2] += spVel[i][2];
        if (Math.abs(pp[i * 3]) > 36) spVel[i][0] *= -1;
        if (Math.abs(pp[i * 3 + 1]) > 23) spVel[i][1] *= -1;
      }
      spGeo.attributes.position.needsUpdate = true;

      // caption
      const m = CAPS.find(x => ts >= x[0] && ts <= x[1]);
      if (m) { const s = EN ? m[3] : m[2]; if (cap.textContent !== s) cap.textContent = s; cap.style.opacity = Math.min(1, (ts - m[0]) / .4, (m[1] - ts) / .4) * .97; }
      else cap.style.opacity = 0;

      bloom.strength = (ts < 6 ? .42 : (mobile ? .55 : .68)) + Math.sin(t * 1.3) * .04 + pulse;

      if (ts < 3) {                                   /* 1 — the problem: scattered tools */
        key.intensity = .55; rim.intensity = .5; sparks.material.opacity = .45;
        probCards.forEach((c, i) => {
          const pk = eo(clamp((ts - .25 - i * .45) / 1.5, 0, 1));
          if (pk <= 0) { c.visible = false; return; }
          c.visible = true;
          c.position.set(probPos[i][0] * (2.2 - 1.2 * pk), probPos[i][1] * (1.9 - .9 * pk) + Math.sin(t * 1.1 + i * 1.9) * .3, probPos[i][2]);
          c.rotation.set(Math.sin(t * .6 + i) * .28, Math.sin(t * .5 + i * 2) * .4, Math.sin(t * .7 + i) * .16);
          c.material.opacity = pk;
        });
        camTo(Math.sin(t * .3) * 1.4, .3, 23, 0, 0, -8, .07);
      } else if (ts < 6) {                            /* 2 — the cost: sprawl and guesswork */
        key.intensity = .35 + Math.sin(t * 3) * .05; rim.intensity = .4; sparks.material.opacity = .3;
        const k = clamp((ts - 3) / 3, 0, 1);
        probCards.forEach((c, i) => {
          const spread = 1 + k * .38;
          c.position.set(probPos[i][0] * spread, probPos[i][1] * spread + Math.sin(t * 1.3 + i * 1.7) * .4, probPos[i][2] - k * 2);
          c.rotation.set(Math.sin(t * .7 + i) * .4, Math.sin(t * .55 + i * 2) * .5, Math.sin(t * .8 + i) * .2);
        });
        probCards[3].material.emissiveIntensity = Math.max(0, Math.sin(t * 4)) * .3;
        camTo(Math.sin(t * .25) * 2, .8, lerp(23, 27.5, k), 0, 0, -8, .06);
      } else if (ts < 9) {                            /* 3 — the solution: one system, from your mailbox */
        show(portal); show(gmail); show(outlook); show(heroEnv);
        const k = eio(clamp((ts - 6) / 3, 0, 1));
        portal.position.set(0, 0, -6); ring.rotation.z = t * .9; ring2.rotation.z = -t * 1.3;
        portal.scale.setScalar(.7 + k * .35 + Math.sin(t * 6) * .012);
        beam.material.opacity = .16 * k * (.75 + Math.sin(t * 7) * .25);
        beam2.material.opacity = .1 * k * (.75 + Math.cos(t * 5.3) * .25);
        key.intensity = lerp(.55, 1.15, k); rim.intensity = lerp(.5, .9, k); sparks.material.opacity = lerp(.45, .8, k);
        const ak = eo(clamp((ts - 6) / 1.6, 0, 1));    // scattered tools pulled into one system
        probCards.forEach((c, i) => {
          if (!c.visible) return;
          c.position.lerp(new THREE.Vector3(0, 0, -6), .09 + i * .02);
          c.rotation.y += .04;
          c.scale.setScalar(Math.max(.001, 1 - ak * 1.05));
          c.material.opacity = 1 - ak;
          if (ak >= .995) c.visible = false;
        });
        const pk = eio(clamp((ts - 6.8) / 1.6, 0, 1));  // your mailbox flanks the portal
        gmail.position.set(lerp(-16, -7.6 * hx, pk), 0, mobile ? -11 : -7); gmail.rotation.y = lerp(.6, .18, pk);
        outlook.position.set(lerp(16, 7.6 * hx, pk), 0, mobile ? -11 : -7); outlook.rotation.y = lerp(-.6, -.18, pk);
        const ek = eio(clamp((ts - 7.4) / 1.5, 0, 1));  // the envelope dives through the ring
        heroEnv.position.set(0, Math.sin(t * 2) * .3 * (1 - ek), lerp(4, -14, ek));
        heroEnv.rotation.set(0, Math.sin(t * 3) * .2 * (1 - ek), 0);
        heroEnv.scale.setScalar(lerp(1.15, .8, ek));
        if (ts > 8.2) bloom.strength += Math.min(1.1, (ts - 8.2) * 1.3);   // flash through the ring
        camTo(0, lerp(2, 0, k), lerp(16, 9, k), 0, 0, -6, .12);

      } else if (ts < 13) {                           /* 4 — the engine */
        show(glassUI); portal.visible = heroEnv.visible = gmail.visible = outlook.visible = false;
        key.intensity = 1.15; rim.intensity = .9; sparks.material.opacity = .8;
        const k = eo(clamp((ts - 9) / 1.2, 0, 1));
        glassUI.position.set(0, 0, -4); glassUI.rotation.y = Math.sin(t * .5) * .1;
        glassUI.scale.setScalar(k);
        bars.forEach((b, i) => { b.material.opacity = 1; b.scale.x = .6 + Math.sin(t * 1.6 + i) * .1 + k * .3; });
        const pos = [[0, 7.6, -7], [13, .4, -9], [0, -7.4, -7], [-13, .4, -9]];
        modMeshes.forEach((mm, i) => {
          const mk = eo(clamp((ts - 9.6 - i * .6) / .8, 0, 1));
          if (mk <= 0) return;
          show(mm); show(modLines[i]);
          mm.position.set(pos[i][0] * hx * mk, pos[i][1] * mk, pos[i][2]);
          mm.lookAt(cam.position);
          mm.material.emissiveIntensity = .12 + Math.max(0, Math.sin(t * 3 + i * 1.6)) * .35;
          modLines[i].geometry.setFromPoints([new THREE.Vector3(0, 0, -4), mm.position]);
        });
        camTo(Math.sin(t * .3) * 3, 1, 21, 0, 0, -5, .07);
      } else if (ts < 16) {                           /* 5 — design studio */
        show(glassUI); show(chip1); show(chip2);
        const k = eo(clamp((ts - 13) / 1, 0, 1));
        modMeshes.forEach(mm => { mm.visible = false; }); modLines.forEach(l => { l.visible = false; });
        glassUI.position.set(0, 0, 2); glassUI.scale.setScalar(lerp(glassUI.scale.x, 1.15, .06));
        glassUI.rotation.y = Math.sin(t * .4) * .06;
        const ck = eo(clamp((ts - 13.6) / .9, 0, 1));
        chip1.position.set(lerp(-7, 0, ck), -2.75, 4.2); chip1.visible = ck > 0;
        const ck2 = eo(clamp((ts - 14.5) / .9, 0, 1));
        chip2.position.set(lerp(7, 0, ck2), -4.2, 4.2); chip2.visible = ck2 > 0;
        chip1.lookAt(cam.position); chip2.lookAt(cam.position);
        camTo(0, .6, 13.5, 0, 0, 2, .1);
      } else if (ts < 19) {                           /* 6 — audience & automation */
        show(clusters); show(wfGroup); show(wfEnv);
        glassUI.visible = chip1.visible = chip2.visible = false;
        const k = eo(clamp((ts - 16) / 1, 0, 1));
        clusters.children.forEach((cl, i) => { cl.rotation.y = t * (.1 + i * .05); });
        wfGroup.position.y = lerp(-2, 0, k);
        const wp = clamp((ts - 16.4) / 2.4, 0, 1) * 3;
        const wi = Math.min(2, Math.floor(wp)), wf = wp - wi;
        if (wp < 3) {
          wfEnv.position.lerpVectors(wfNodes[wi].position, wfNodes[wi + 1].position, eio(wf));
          wfEnv.position.y += 1.6 + Math.sin(t * 6) * .2; wfEnv.visible = true;
        } else wfEnv.visible = false;
        wfNodes.forEach((n, i) => { n.material.emissiveIntensity = .35 + Math.max(0, Math.sin(t * 4 - i * .9)) * .5; });
        camTo(Math.sin(t * .35) * 4.5, 3, 19, 0, -1, -2, .07);
      } else if (ts < 22) {                           /* 7 — campaign launch */
        show(hubEnv); nodes.forEach(show); flyers.forEach(show); flyerTrails.forEach(tr => show(tr.line));
        clusters.visible = wfGroup.visible = wfEnv.visible = false;
        const k = eo(clamp((ts - 19) / 1, 0, 1));
        hubEnv.position.set(0, 0, -2); hubEnv.rotation.set(Math.sin(t * .8) * .1, Math.sin(t * .3) * .5, 0); hubEnv.scale.setScalar(1.25);
        nodes.forEach((n, i) => {
          const nk = eo(clamp((ts - 19.3 - i * .15) / .6, 0, 1));
          n.scale.setScalar(Math.max(.001, nk));
          n.material.emissiveIntensity = .4 + Math.sin(t * 3 + i) * .2;
        });
        flyers.forEach((f, i) => {
          const fk = clamp((ts - 19.5 - i * .22) / 1.5, 0, 1);
          if (fk <= 0) { f.visible = false; return; }
          f.visible = true;
          const target = nodePos[i], mid = new THREE.Vector3(target.x * .5, Math.max(0, target.y) + 6 + (i % 3), target.z * .5);
          const a = new THREE.Vector3().lerpVectors(new THREE.Vector3(0, 0, -2), mid, fk);
          const b = new THREE.Vector3().lerpVectors(mid, target, fk);
          f.position.lerpVectors(a, b, fk);
          f.scale.setScalar(lerp(1, .45, fk));
          f.lookAt(target);
          flyerTrails[i].push(f.position.x, f.position.y, f.position.z);
          if (fk >= 1) { nodes[i].material.emissiveIntensity = 1.4; f.visible = false; }
        });
        camTo(0, 2, lerp(18, 27, k), 0, 0, -3, .08);
      } else {                                        /* 8 — convergence to brand */
        show(heroEnv); show(energyRing); show(portal);
        const k = eo(clamp((ts - 22) / 3.4, 0, 1));
        flyers.forEach(f => { f.visible = false; }); flyerTrails.forEach(tr => { tr.line.visible = false; });
        nodes.forEach(n => { n.visible = false; }); hubEnv.visible = false;
        clusters.visible = wfGroup.visible = wfEnv.visible = glassUI.visible = chip1.visible = chip2.visible = gmail.visible = outlook.visible = false;
        portal.position.set(0, 0, -8); portal.scale.setScalar(lerp(portal.scale.x, 1.25, .04));
        ring.rotation.z = t * 1.4; ring2.rotation.z = -t * 1.9;
        heroEnv.position.set(0, 0, -8); heroEnv.rotation.set(0, t * .8, 0); heroEnv.scale.setScalar(1.6);
        energyRing.visible = true;
        energyRing.position.set(0, 0, -8);
        energyRing.scale.setScalar(1 + ((t * 1.2) % 1) * 2.2);
        energyRing.material.opacity = .8 * (1 - ((t * 1.2) % 1));
        key.intensity = 1.15 - k * .6; rim.intensity = .9 + k * 1.1;
        camTo(0, 0, lerp(20, 14, k), 0, 0, -8, .06);
      }

      // handheld micro-sway on top of the scene's camera move
      cam.position.x += Math.sin(t * .9) * .05 + Math.sin(t * 1.7 + 1.3) * .03;
      cam.position.y += Math.cos(t * 1.1 + 2.1) * .035 + Math.sin(t * .6) * .02;
      cam.rotation.z += Math.sin(t * .5 + .7) * .0022;

      if (ts > 24.4 && !finFired) { finFired = true; onFin && onFin(); }
      if (t * 1000 >= FILM_MS) { cleanup(); onEnd && onEnd(); return; }

      composer.render();

      // once, ~2.5s in (after several frames were presented): a GPU that
      // accepts a context but paints nothing shows a black frame here
      if (!blankChecked && t > 2.5 && frameN >= 8) {
        blankChecked = true;
        try {
          const gl = renderer.getContext();
          const bw = gl.drawingBufferWidth, bh = gl.drawingBufferHeight;
          const px = new Uint8Array(4);
          let lit = 0;
          [[.5,.5],[.3,.3],[.7,.7],[.5,.8],[.2,.6],[.8,.2],[.15,.9],[.9,.9],[.5,.15]].forEach(pt => {
            px[0] = px[1] = px[2] = 0;
            gl.readPixels((bw * pt[0]) | 0, (bh * pt[1]) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
            if (px[0] + px[1] + px[2] > 18) lit++;
          });
          if (!lit) { fail(); return; }
        } catch (_) {}
      }
    }
    raf = requestAnimationFrame(frame);

    function cleanup() {
      stopped = true;
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', onLost);
      cap.remove(); vig.remove(); grain.remove(); prog.remove(); sndBtn.remove();
      removeEventListener('pointerdown', resumeAudio);
      removeEventListener('keydown', resumeAudio);
      try { if (ac) ac.close().catch(() => {}); } catch (_) {}
      try { renderer.dispose(); composer.passes.length = 0; } catch (_) {}
    }
    return cleanup;
  }

  window.__mfCine3D = { play, available };
})();
