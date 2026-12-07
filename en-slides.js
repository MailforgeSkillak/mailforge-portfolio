/* English text fill-in for sections that never got a data-en attribute.
   Runs only while the document language is English, and restores the Arabic
   original when the language switches back. */
(function () {
  'use strict';
  var MAP = {
  "تحويل هدف العمل إلى خطة حملة وسلسلة رسائل، واقتراح شرائح الجمهور من وصف بالعربي يُطبَّق محليًا.": "Turns a business goal into a campaign plan and a message sequence, and suggests audience segments from an Arabic description that is applied locally.",
  "تصميم قالب كامل من فكرة، مساعد كتابة، تحويل بين الفصحى والمصرية والخليجية والشامية، اقتراح عناوين، واختصار خطوات المتابعة.": "Designs a full template from an idea, a writing assistant, conversion between Modern Standard, Egyptian, Gulf and Levantine Arabic, subject-line suggestions, and shorter follow-up steps.",
  "درع محتوى يفحص الرسالة قبل الإرسال، وتوقع مكان الوصول وأفضل وقت للإرسال.": "A content shield that checks the message before sending, plus inbox-placement prediction and best send time.",
  "تقرير أداء عربي لكل حملة، ومساعد فوري داخل المنصة.": "An Arabic performance report for every campaign, and an instant assistant inside the platform.",
  "الأداة ودورها": "Tool and role",
  "الموديل": "Model",
  "مكانها في المنصة": "Where it lives in the platform",
  "مخطط الحملات الذكي": "AI Campaign Planner",
  "من هدف العمل إلى سلسلة حتى 6 رسائل بموضوعاتها وفواصلها الزمنية": "From a business goal to a sequence of up to 6 messages with their subject lines and time gaps",
  "/campaigns أو /automation ← تبويب السلاسل ← «تخطيط حملة بالذكاء الاصطناعي»": "/campaigns or /automation -> Sequences tab -> “Plan a campaign with AI”",
  "مصمم القوالب الذكي": "AI Template Designer",
  "من فكرة الإيميل وألوان الهوية واللغة إلى قالب كامل جاهز للتحرير": "From the email idea, brand colors and language to a complete template ready to edit",
  "/templates ← «تصميم بالذكاء الاصطناعي»": "/templates -> “Design with AI”",
  "مساعد الكتابة الذكي": "AI Writing Assistant",
  "صياغة من الصفر، إعادة صياغة، تحسين النبرة، وتوليد دعوات الإجراء": "Writing from scratch, rewriting, tone improvement, and call-to-action generation",
  "محرر القوالب /builder/$templateId ← اللوحة الجانبية": "Template editor /builder/$templateId -> the side panel",
  "الأسلوب واللهجات العربية": "Style and Arabic dialects",
  "تحويل النص بين الفصحى المعاصرة والمصرية والخليجية والشامية": "Converts text between Modern Standard, Egyptian, Gulf and Levantine Arabic",
  "محرر القوالب ← «الأسلوب واللهجات العربية»": "Template editor -> “Style and Arabic dialects”",
  "اقتراح عناوين الرسائل": "Subject-line suggestions",
  "من 3 إلى 5 عناوين قصيرة بلا كلمات فخ إعلاني": "3 to 5 short subject lines with no clickbait words",
  "/compose بجانب حقل الموضوع، وداخل خطوات /automation": "/compose next to the subject field, and inside /automation steps",
  "تقصير وتحسين خطوة السلسلة": "Shorten and improve a sequence step",
  "حذف الحشو واختصار الرسالة إلى نصف حجمها مع الحفاظ على الغرض": "Removes filler and cuts the message to half its length while keeping the purpose",
  "/automation عند تحرير أي خطوة متابعة": "/automation when editing any follow-up step",
  "درع المحتوى والسبام": "Content and spam shield",
  "فحص النص والموضوع قبل الإرسال ورصد العبارات الخطرة مع بدائل آمنة. لا تُرسل بيانات المستلمين أو المرفقات إلى النموذج.": "Checks the text and subject before sending and flags risky phrases with safe alternatives. Recipient data and attachments are not sent to the model.",
  "/compose ← «مراجعة المحتوى وتفادي السبام»": "/compose -> “Review content and avoid spam”",
  "توقّع مكان الوصول وأفضل وقت للإرسال": "Inbox placement prediction and best send time",
  "احتمال الوصول إلى الوارد الأساسي أو تبويب الترويج، وأفضل يوم وساعة للإرسال": "The likelihood of landing in the main inbox or the promotions tab, and the best day and hour to send",
  "/compose ← بطاقة «توقع مكان الوصول وأفضل وقت للإرسال»": "/compose -> the “Inbox placement and best send time” card",
  "مساعد استخراج شرائح الجمهور": "AI audience segment assistant",
  "وصف بالعربي يتحول إلى فلاتر تُطبق محليًا دون رفع بيانات جهات الاتصال": "An Arabic description becomes filters applied locally, without uploading contact data",
  "openai/gpt-6-astra + مطابقة محلية": "openai/gpt-6-astra + local matching",
  "/campaigns و /contacts ← «اقتراح الجمهور بالذكاء الاصطناعي»": "/campaigns and /contacts -> “AI audience suggestion”",
  "تقارير ورؤى الحملات الذكية": "Smart campaign reports and insights",
  "قراءة عربية للأرقام: ما نجح، ولماذا تفاعل الجمهور، وتوصية للحملة القادمة": "An Arabic reading of the numbers: what worked, why the audience engaged, and a recommendation for the next campaign",
  "openai/gpt-6-astra (استجابة تدفقية)": "openai/gpt-6-astra (streaming response)",
  "/campaign-results/$campaignId ← «توليد تقرير الأداء الذكي»": "/campaign-results/$campaignId -> “Generate the smart performance report”",
  "المساعد الفوري الشامل": "The all-round instant assistant",
  "إجابات فورية عن استخدام المنصة ونصائح الإرسال والحدود": "Instant answers about using the platform, plus sending tips and limits",
  "زر عائم في جميع الصفحات الداخلية": "A floating button on every internal page",
  "11 أداة AI شغالة في المنصة داخل مراحل العمل، منها مصمم القوالب ومراجعة الرسالة": "11 AI tools running inside the platform across the workflow stages, including the template designer and the message review",
  "حتى 500 رسالة لكل مساحة عمل يوميًا · حد المزود يُطبَّق إن كان أقل": "Up to 500 messages per workspace per day · the provider's limit applies if it is lower",
  "تشيل عنك أربع خطوات يدوية: تجهيز الرسالة، تجميع قائمة الجمهور، الإرسال، ومتابعة الردود — كلها في مساحة واحدة، بالعربي، وبأسعار بالمصري.": "Takes four manual steps off your hands: preparing the message, building the audience list, sending, and following up on replies — all in one workspace, in Arabic, priced in EGP.",
  "إضافات أخرى": "Other additions",
  "مراكز التدريب والأكاديميات هي أول قطاع مستهدف، لأن رحلة الطالب توفر استخدامات متكررة للترحيب والتذكير والمتابعة والتقييم.": "Training centers and academies are the first target segment, because the student journey gives repeated use for welcome, reminder, follow-up and review messages."
};
  var AR = /[\u0600-\u06FF]/;
  function isEN() { return (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0; }
  function apply() {
    if (!isEN()) return 0;
    var n = 0, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      var v = t.nodeValue;
      if (!v || !AR.test(v)) continue;
      var key = v.trim().replace(/\s+/g, ' ');
      if (!MAP[key]) continue;
      if (t.__mfAr == null) t.__mfAr = v;
      t.nodeValue = v.replace(key, MAP[key]);
      n++;
    }
    return n;
  }
  function restore() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) { if (t.__mfAr != null) { t.nodeValue = t.__mfAr; t.__mfAr = null; } }
  }
  var last = isEN();
  function sync() { var now = isEN(); if (now && !last) apply(); else if (!now && last) restore(); last = now; }
  function boot() { apply(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setTimeout(apply, 700); setTimeout(apply, 2000); setTimeout(apply, 4000);
  window.__mfEnFix = apply;
})();
