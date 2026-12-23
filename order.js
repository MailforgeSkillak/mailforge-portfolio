/* Canonical page order (Mahmoud, 12 Dec 2026: "اعمل اعادة ترتيب للصفحات").
   One list owns the order of the normal page. Sections that other scripts inject
   (walkthrough, how-to, demos, comparison tables, highlights...) are covered too,
   so nothing lands after the closing section any more.
   Presentation mode is untouched: present-10.js walks its own SLIDES list by id,
   so slide order and slide count do not depend on this order. */
(function () {
  'use strict';
  var ORDER = [
    'story', 'problem-deep', 'market', 'audience', 'solution', 'how-to-use', 'experience',
    'platform', 'product-tour', 'demos', 'catalog', 'components', 'platform-pages',
    'templates', 'variables-demo', 'blueprints',
    'sending-lifecycle', 'platform-activity', 'smart-followups', 'gmail-arrival',
    'ai', 'ai-details', 'technology', 'highlights', 'pwa',
    'positioning', 'competition', 'compare-all', 'compare-all-2', 'compare-all-3', 'moat',
    'business', 'cost-reference', 'business-model', 'economics', 'evidence',
    'roadmap', 'expansion', 'team', 'faq', 'closing'
  ];

  function apply() {
    var main = document.querySelector('main');
    if (!main) return;
    var kids = [].slice.call(main.children).filter(function (n) { return n.tagName === 'SECTION'; });
    var byId = {}, order = [], i, s;
    for (i = 0; i < kids.length; i++) {
      s = kids[i];
      if (s.id) byId[s.id] = s;
      order.push(s.id || '');
    }
    var head = kids.filter(function (n) { return !n.id; });                       // hero + headline numbers
    var rest = kids.filter(function (n) { return n.id && ORDER.indexOf(n.id) < 0; }); // anything new stays after the listed ones
    var wanted = head.concat(ORDER.map(function (id) { return byId[id]; }).filter(Boolean), rest);
    var now = wanted.map(function (n) { return n.id || ''; }).join('|');
    if (now === order.join('|')) return;
    for (i = 0; i < wanted.length; i++) main.appendChild(wanted[i]);
    if (window.__mfControlsCurrent && window.__mfControlsCurrent.sectionOrder) {
      window.__mfApplyControls && window.__mfApplyControls({});
    }
  }

  function boot() {
    apply();
    setTimeout(apply, 600);
    setTimeout(apply, 2500);
    setTimeout(apply, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.__mfOrder = apply;
})();
