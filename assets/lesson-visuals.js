/* منصات دكتور علي فتحي — صور وأشكال توضيحية خفيفة داخل الدروس والمواضيع.
   Shared, cached, lazy: one small script + shared SVG scenes, chosen by the
   lesson/topic title and keywords. The written explanation and any video
   stay exactly where they are; this only adds a visual opening, a clickable
   visual map of the section headings, and one mid-topic visual break. */
(function () {
  'use strict';
  if (window.__daLessonVisuals) return;
  window.__daLessonVisuals = true;

  var BASE = '/assets/visuals/';
  var SCENES = {
    book:    { label: 'كتاب مفتوح وصفحات للقراءة', badges: ['📖', '✨', '✏️'] },
    quran:   { label: 'مصحف على كرسي وهلال', badges: ['📗', '🌙', '✨'] },
    mosque:  { label: 'مسجد بقبة ومئذنتين', badges: ['🕌', '🤲', '🌿'] },
    mind:    { label: 'عقل وقلب في توازن', badges: ['🧠', '💗', '🌸'] },
    health:  { label: 'درع صحة ونبض قلب', badges: ['🩺', '❤️', '🌿'] },
    computer:{ label: 'شاشة حاسب ورموز برمجة', badges: ['💻', '⌨️', '✨'] },
    english: { label: 'فقاعات كلام وحروف إنجليزية', badges: ['🔤', '💬', '⭐'] },
    research:{ label: 'رسم بياني وعدسة بحث', badges: ['🔎', '📊', '📚'] },
    math:    { label: 'أشكال هندسية وأعداد ملونة', badges: ['🔢', '🔺', '🟦'] },
    science: { label: 'أنبوب تجربة وكوكب', badges: ['🔬', '🪐', '💡'] },
    family:  { label: 'بيت وأسرة وقلب', badges: ['🏠', '👨‍👩‍👧', '💛'] },
    nature:  { label: 'شجرة وشمس وفراشة', badges: ['🌳', '☀️', '🦋'] },
    food:    { label: 'تفاحة وفاكهة صحية', badges: ['🍎', '🥦', '💪'] },
    sleep:   { label: 'قمر ونجوم وسرير هادئ', badges: ['🌙', '⭐', '😴'] },
    security:{ label: 'درع وقفل للحماية', badges: ['🛡️', '🔐', '✅'] },
    globe:   { label: 'كرة أرضية وعلامة مكان', badges: ['🌍', '📍', '🧭'] }
  };

  var RULES = [
    [/نوم|أرق|شخير|انقطاع النفس|sleep/i, 'sleep'],
    [/أسنان|ضرس|فم|لثة|عين|بصر|قلب|ضغط|سكر|سكري|معدة|قولون|كبد|كلى|ربو|حساسية|جلد|عظام|مفاصل|دم|أنيميا|غدة|بروستاتا|مبايض|حمل|ولادة|رضاعة|جرثومة|صداع|دوخة|حمى|سعال|برد|إنفلونزا|فيروس|بكتيريا|لقاح|دواء|علاج طبي|ألم/i, 'health'],
    [/غذاء|طعام|أكل|وجبة|فيتامين|بروتين|خضار|فاكهة|ماء|شرب|وزن|سمنة|نحافة|حمية|رجيم/i, 'food'],
    [/قلق|اكتئاب|توتر|ضغط نفسي|خوف|رهاب|فوبيا|وسواس|نفس|عقل|ذهن|ذاكرة|تركيز|انتباه|شخصية|سلوك|عادة|ثقة|تقدير الذات|غضب|حزن|سعادة|مشاعر|انفعال|إدمان|صدمة|فصام|ذهان|ثنائي القطب|حدية|نرجسية|زهايمر|خرف|توحد|فرط حركة/i, 'mind'],
    [/أسرة|زوج|زوجة|زواج|أطفال|طفل|ابن|ابنة|والد|أم|أب|تربية|مدرسة نفسية|مراهق|طلاق|خلافات/i, 'family'],
    [/صلاة|وضوء|طهارة|غسل|تيمم|أذان|مسجد|جمعة|صيام|رمضان|زكاة|صدقة|حج|عمرة|كعبة|دعاء|ذكر|أذكار|توبة|استغفار|حلال|حرام|فقه|عبادة|جنازة|ميراث|نكاح|طلاق شرعي|ربا|بيع|شراء/i, 'mosque'],
    [/قرآن|سورة|آية|تفسير|تجويد|تلاوة|حفظ|مصحف|قارئ|أحكام النون|مد|إدغام|إخفاء|إظهار|مخارج/i, 'quran'],
    [/إحصاء|استبيان|spss|بحث|دراسة|رسالة|ماجستير|دكتوراه|منهج|عينة|متغير|فرض|تحليل|بيانات|مقياس|اختبار نفسي|ثبات|صدق/i, 'research'],
    [/برمجة|كود|حاسب|كمبيوتر|ويندوز|وورد|إكسل|بوربوينت|إنترنت|شبكة|موقع|تطبيق|هاتف|جوال|ذكاء اصطناعي|روبوت|تصميم|فوتوشوب|pdf|ملف|مجلد|لوحة مفاتيح|فأرة|شاشة|طابعة/i, 'computer'],
    [/أمان|حماية|كلمة سر|كلمة المرور|اختراق|فيروس حاسب|خصوصية|حساب|تسجيل دخول/i, 'security'],
    [/حساب|جمع|طرح|ضرب|قسمة|كسور|هندسة|مساحة|محيط|زاوية|عدد|أعداد|معادلة|جبر|نسبة|احتمال|قياس|طول|وزن رياضي|أشكال/i, 'math'],
    [/علوم|تجربة|مختبر|كيمياء|فيزياء|أحياء|نبات|حيوان|جسم الإنسان|طاقة|كهرباء|مغناطيس|ضوء|صوت|حرارة|مادة|ذرة|خلية/i, 'science'],
    [/جغرافيا|خريطة|قارة|دولة|عاصمة|مناخ|طقس|بحر|نهر|جبل|صحراء|أرض|كوكب|فضاء|شمس|قمر|نجوم/i, 'globe'],
    [/بيئة|طبيعة|شجرة|زراعة|حديقة|تلوث|إعادة تدوير|ماء وبيئة|حيوانات|طيور|فراشة/i, 'nature'],
    [/english|grammar|vocabulary|reading|writing|listening|speaking|ielts|letter|word|sentence|pronunciation|حروف إنجليزية|كلمات إنجليزية|قواعد إنجليزية|محادثة/i, 'english'],
    [/قراءة|كتابة|نحو|صرف|بلاغة|أدب|شعر|قصة|نص|إملاء|تنوين|حروف|كلمات|جملة|فاعل|مفعول|مبتدأ|خبر|لغة عربية/i, 'book']
  ];

  var PLATFORM_DEFAULT = {
    quran: 'quran', islamic: 'mosque', arabic: 'book', research: 'research',
    psychology: 'mind', medical: 'health', english: 'english', computer: 'computer'
  };

  var CONTAINERS = [
    'lessonBody', 'subjectLessonBody', 'qudratLessonBody', 'lawTopicBody',
    'kidsItemBody', 'issueBody', 'topicBody', 'studyBody', 'itemBody',
    'readerCard', 'tajweedBody', 'scienceItemBody', 'dhikrBody',
    'tafsirBody', 'uniqueBody'
  ];

  var css = [
    '.da-visual{margin:14px 0 16px;border-radius:20px;overflow:hidden;position:relative;',
    'box-shadow:0 10px 28px rgba(15,23,42,.16);border:3px solid #fff;background:#eef6ff}',
    '.da-visual img{display:block;width:100%;height:172px;object-fit:cover}',
    '.da-visual.compact img{height:104px}',
    '.da-visual-badges{position:absolute;inset-inline-end:12px;bottom:12px;display:flex;gap:8px}',
    '.da-visual-badges span{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.94);',
    'display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 4px 14px rgba(15,23,42,.2)}',
    '.da-visual figcaption{position:absolute;inset-inline-start:12px;bottom:12px;max-width:62%;',
    'background:rgba(255,255,255,.92);color:#0f2a4a;font-weight:800;font-size:.92rem;',
    'padding:7px 12px;border-radius:999px;line-height:1.5}',
    '.da-visual-map{margin:0 0 18px;background:linear-gradient(135deg,#fff7ed,#eff6ff);',
    'border:2px dashed #f59e0b;border-radius:18px;padding:12px}',
    '.da-visual-map h4{margin:0 0 10px;color:#0f2a4a;font-size:1rem}',
    '.da-visual-map ol{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}',
    '.da-visual-map li{margin:0}',
    '.da-visual-map button{border:0;cursor:pointer;font:inherit;font-weight:800;color:#123;',
    'background:#fff;border-radius:999px;padding:8px 12px;box-shadow:0 3px 10px rgba(15,23,42,.12);',
    'display:flex;align-items:center;gap:7px;line-height:1.5;text-align:start}',
    '.da-visual-map b{width:26px;height:26px;flex:0 0 26px;border-radius:50%;color:#fff;',
    'display:inline-flex;align-items:center;justify-content:center;font-size:.85rem}',
    '.da-visual-break{margin:20px 0;border-radius:18px;overflow:hidden;position:relative;',
    'box-shadow:0 8px 22px rgba(15,23,42,.14);border:3px solid #fff}',
    '.da-visual-break img{display:block;width:100%;height:104px;object-fit:cover}',
    '.da-visual-scope img:not(.da-visual-img){max-width:100%;height:auto;border-radius:16px}',
    '.da-visual-scope table{display:block;max-width:100%;overflow-x:auto;border-collapse:collapse}',
    '.da-visual-scope blockquote{border-inline-start:6px solid #f59e0b;background:#fffbeb;',
    'border-radius:14px;padding:12px 16px;margin:14px 0}',
    '@media(max-width:560px){.da-visual img{height:142px}.da-visual.compact img{height:92px}',
    '.da-visual-badges span{width:38px;height:38px;font-size:21px}',
    '.da-visual figcaption{font-size:.82rem;max-width:58%}}'
  ].join('');

  function platform() {
    var parts = location.pathname.split('/').filter(Boolean);
    return parts[0] || '';
  }
  function clean(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function sceneFor(text) {
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(text)) return RULES[i][1];
    }
    return PLATFORM_DEFAULT[platform()] || 'book';
  }
  function titleOf(box) {
    var h = box.querySelector('h1,h2');
    if (h && clean(h.textContent)) return clean(h.textContent);
    var host = box.closest('.sheet,.wrap,section,article') || document;
    h = host.querySelector('#lessonTitle,#readerTitle,h1,h2');
    return h ? clean(h.textContent) : clean(document.title);
  }
  function headingsOf(box) {
    var out = [];
    var nodes = box.querySelectorAll('h3,h4');
    for (var i = 0; i < nodes.length && out.length < 6; i++) {
      var t = clean(nodes[i].textContent).replace(/^[^\p{L}\p{N}]+/u, '');
      if (t.length < 3 || t.length > 70) continue;
      if (/تدريب|اختبر|سؤال|تمرين|خريطة بصرية/i.test(t)) continue;
      if (out.some(function (x) { return x.text === t; })) continue;
      out.push({ text: t, el: nodes[i] });
    }
    return out;
  }
  function figure(scene, title, compact, breakOnly) {
    var meta = SCENES[scene] || SCENES.book;
    var fig = document.createElement('figure');
    fig.className = breakOnly ? 'da-visual-break' : ('da-visual' + (compact ? ' compact' : ''));
    fig.setAttribute('data-da-visual', scene);
    var img = document.createElement('img');
    img.className = 'da-visual-img';
    img.src = BASE + scene + '.svg';
    img.alt = 'صورة توضيحية: ' + meta.label + (title ? ' — ' + title : '');
    img.loading = 'lazy';
    img.decoding = 'async';
    fig.appendChild(img);
    if (!breakOnly) {
      var cap = document.createElement('figcaption');
      cap.textContent = meta.badges[0] + ' ' + (title || meta.label);
      fig.appendChild(cap);
      var badges = document.createElement('div');
      badges.className = 'da-visual-badges';
      badges.setAttribute('aria-hidden', 'true');
      meta.badges.forEach(function (b) {
        var s = document.createElement('span');
        s.textContent = b;
        badges.appendChild(s);
      });
      fig.appendChild(badges);
    }
    return fig;
  }
  function visualMap(heads) {
    if (heads.length < 2) return null;
    var colors = ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#0891b2'];
    var nav = document.createElement('nav');
    nav.className = 'da-visual-map';
    nav.setAttribute('aria-label', 'خريطة بصرية لعناوين الموضوع');
    var h = document.createElement('h4');
    h.textContent = '🗺️ خريطة بصرية — اضغط أي عنوان لتصل إليه';
    nav.appendChild(h);
    var ol = document.createElement('ol');
    heads.forEach(function (item, i) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      var b = document.createElement('b');
      b.style.background = colors[i % colors.length];
      b.textContent = String(i + 1);
      btn.appendChild(b);
      btn.appendChild(document.createTextNode(item.text));
      btn.addEventListener('click', function () {
        item.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      li.appendChild(btn);
      ol.appendChild(li);
    });
    nav.appendChild(ol);
    return nav;
  }
  function enhance(box) {
    if (!box) return;
    var text = clean(box.textContent);
    if (text.length < 80) return;
    var title = titleOf(box);
    var sig = title + '|' + text.length + '|' + text.slice(0, 100);
    if (box.dataset.daVisualSig === sig && box.querySelector('.da-visual')) return;
    box.dataset.daVisualSig = sig;
    box.classList.add('da-visual-scope');

    var old = box.querySelectorAll('.da-visual,.da-visual-map,.da-visual-break');
    old.forEach(function (n) { n.remove(); });

    var scene = sceneFor(title + ' ' + text.slice(0, 700));
    var emojiCount = (text.slice(0, 4000).match(/[\u{1F300}-\u{1FAFF}☀-➿]/gu) || []).length;
    var mediaCount = box.querySelectorAll('img,video').length;
    var compact = emojiCount > 28 || mediaCount > 2;
    var hero = figure(scene, title, compact, false);

    var video = box.querySelector('video');
    var heading = box.querySelector('h1,h2');
    if (video) {
      var wrap = video.closest('.lesson-video,figure,div') || video;
      wrap.insertAdjacentElement('afterend', hero);
    } else if (heading) {
      heading.insertAdjacentElement('afterend', hero);
    } else {
      box.insertBefore(hero, box.firstChild);
    }

    var heads = headingsOf(box);
    var map = visualMap(heads);
    if (map) hero.insertAdjacentElement('afterend', map);

    if (text.length > 3000 && heads.length >= 3) {
      var mid = heads[Math.floor(heads.length / 2)];
      var midScene = sceneFor(mid.text + ' ' + title);
      if (midScene === scene) midScene = scene === 'book' ? 'nature' : 'book';
      mid.el.insertAdjacentElement('beforebegin', figure(midScene, mid.text, true, true));
    }
  }
  function enhanceReader() {
    var view = document.getElementById('readerView');
    var titleEl = document.getElementById('readerTitle');
    if (!view || !titleEl || !clean(titleEl.textContent)) return;
    var head = view.querySelector('.reader-head');
    if (!head) return;
    var sig = clean(titleEl.textContent);
    var existing = view.querySelector('.da-visual');
    if (existing && existing.dataset.daReaderSig === sig) return;
    if (existing) existing.remove();
    var hero = figure('quran', sig, true, false);
    hero.dataset.daReaderSig = sig;
    head.insertAdjacentElement('afterend', hero);
  }
  function scan() {
    CONTAINERS.forEach(function (id) { enhance(document.getElementById(id)); });
    enhanceReader();
  }
  function start() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var pending = {}, timer = null;
    function queue(box) {
      if (!box) return;
      pending[box.id || 'reader'] = box;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var boxes = pending; pending = {};
        Object.keys(boxes).forEach(function (k) {
          if (k === 'readerTitle') enhanceReader(); else enhance(boxes[k]);
        });
      }, 40);
    }
    CONTAINERS.forEach(function (id) {
      var box = document.getElementById(id);
      if (box) new MutationObserver(function () { queue(box); }).observe(box, { childList: true });
    });
    var readerTitle = document.getElementById('readerTitle');
    if (readerTitle) new MutationObserver(function () { queue(readerTitle); }).observe(readerTitle, { childList: true, characterData: true, subtree: true });
    scan();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
