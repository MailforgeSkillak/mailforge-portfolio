/* MailForge language runtime (AR <-> EN) for pages that do not load enhance2.js:
   8-index.html, one-pager.html and 404.html.
   The Arabic markup stays the single source of truth. English comes from
   en-dict.json keyed by the exact Arabic string; switching back restores the
   original text nodes and attributes exactly as they were. */
(function () {
  'use strict';
  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title', 'content'];
  var DICT = null, origT = new Map(), origA = new Map(), origD = new Map(), sw = null;
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function isEN() { return document.body.classList.contains('is-en'); }

  function applyDataEn(en) {
    var els = document.querySelectorAll('[data-en]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!origD.has(el)) origD.set(el, el.innerHTML);
      el.innerHTML = en ? el.dataset.en : origD.get(el);
    }
  }

  function applyLang(en) {
    if (!DICT) return;
    applyDataEn(en);
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = tw.nextNode())) {
      var p = n.parentNode;
      if (p && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)) continue;
      nodes.push(n);
    }
    for (var i = 0; i < nodes.length; i++) {
      var nd = nodes[i], v = nd.nodeValue;
      if (!v) continue;
      var t = norm(v);
      if (!t) continue;
      if (en) {
        var tr = DICT[t];
        if (tr && tr !== t) { if (!origT.has(nd)) origT.set(nd, v); nd.nodeValue = v.replace(t, tr); }
      } else if (origT.has(nd)) {
        nd.nodeValue = origT.get(nd); origT.delete(nd);
      }
    }
    var all = document.querySelectorAll('*');
    for (var j = 0; j < all.length; j++) {
      var el2 = all[j];
      for (var k = 0; k < ATTRS.length; k++) {
        var a = ATTRS[k], av = el2.getAttribute ? el2.getAttribute(a) : null;
        if (!av) continue;
        var at = norm(av);
        if (en) {
          var atr = DICT[at];
          if (atr && atr !== at) {
            if (!origA.has(el2)) origA.set(el2, {});
            var o = origA.get(el2);
            if (!(a in o)) o[a] = av;
            el2.setAttribute(a, atr);
          }
        } else if (origA.has(el2) && a in origA.get(el2)) {
          el2.setAttribute(a, origA.get(el2)[a]);
          delete origA.get(el2)[a];
        }
      }
    }
    var tt = document.querySelector('title');
    if (tt) {
      if (en) {
        var ttr = DICT[norm(tt.textContent)];
        if (ttr) { if (!origA.has(tt)) origA.set(tt, {}); if (!('text' in origA.get(tt))) origA.get(tt).text = tt.textContent; tt.textContent = ttr; }
      } else if (origA.has(tt) && origA.get(tt).text) {
        tt.textContent = origA.get(tt).text; delete origA.get(tt).text;
      }
    }
  }

  function sync() {
    if (!sw) return;
    var en = isEN(), bs = sw.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', (bs[i].getAttribute('data-lang') === 'en') === en);
    bs[0] && bs[0].setAttribute('aria-pressed', String(!en));
    bs[1] && bs[1].setAttribute('aria-pressed', String(en));
  }

  function setLang(en) {
    applyLang(en);
    var html = document.documentElement;
    html.lang = en ? 'en' : 'ar';
    html.dir = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('is-en', en);
    sync();
    try { localStorage.setItem('mfLang', en ? 'en' : 'ar'); } catch (e) {}
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    if (window.__mfOnLangChange) { try { window.__mfOnLangChange(en); } catch (e) {} }
  }

  function build() {
    var el = document.createElement('div');
    el.className = 'lang-switch';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'اللغة / Language');
    el.innerHTML = '<button type="button" data-lang="ar" aria-label="العربية">AR</button><i aria-hidden="true">|</i><button type="button" data-lang="en" aria-label="English">EN</button>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      setLang(b.getAttribute('data-lang') === 'en');
    });
    return el;
  }

  function mount(el) {
    var hdr = document.querySelector('.site-header') || document.querySelector('header');
    if (hdr) { hdr.appendChild(el); return; }
    var bar = document.querySelector('.bar');
    if (bar) { bar.appendChild(el); return; }
    el.classList.add('lang-switch-floating');
    document.body.appendChild(el);
  }

  function start() {
    sw = build();
    mount(sw);
    var q = /[?&]lang=(en|ar)/.exec(location.search);
    var en = false;
    if (q) en = q[1] === 'en';
    else { try { en = localStorage.getItem('mfLang') === 'en'; } catch (e) { en = false; } }
    sync();
    fetch('en-dict.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { DICT = j || {}; if (en) setLang(true); else sync(); })
      .catch(function () { DICT = {}; sync(); });
    window.__mfSetLang = setLang;
    window.__mfIsEN = isEN;
    window.__mfRetranslate = function () { if (isEN()) applyLang(true); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
