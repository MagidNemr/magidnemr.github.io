(function() {
  var currentLang = 'ar';
  var translations = [
    ['متجرك الهندسي الموثوق', 'Your Trusted Engineering Store'],
    ['معدّات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['معدات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['كابلات، قواطع، محولات، ومعدات ضغط عالي وأوتوميشن — تصفح واطلب بسهولة، والأسعار بعملة', 'Cables, Breakers, Transformers, HV & Automation — Browse & order easily, priced in'],
    ['تصفح واطلب بسهولة، والأسعار بعملة', 'Browse & order easily, priced in'],
    ['كابلات، قواطع، محولات، ومعدات ضغط عالي وأوتوميشن', 'Cables, Breakers, Transformers, High Voltage & Automation'],
    ['متاح 410 معدة ومقاس', '410 Equipment & Sizes Available'],
    ['تصفية حسب نوع المعدات:', 'Filter by Equipment Type:'],
    ['تصفية حسب الماركة التجارية (اضغط لعرض كل منتجات الماركة)', 'Filter by Brand (Click to view all brand products)'],
    ['المنتجات المتاحة', 'Available Products'],
    ['الكهرباء • الطاقة • الضغط العالي', 'Electricity • Power • High Voltage'],
    ['الباور والـ', 'Power &'],
    ['اللوحات والتأريض والـ', 'Panels, Earthing &'],
    ['أجهزة القياس والعدد', 'Measuring & Tools'],
    ['القواطع والمنازل', 'Breakers & Homes'],
    ['الكابلات والأسلاك', 'Cables & Wires'],
    ['جميع الماركات', 'All Brands'],
    ['مواصفات قياسية', 'Standard Specs'],
    ['أضف للسلة', 'Add to Cart'],
    ['المواصفات', 'Specs'],
    ['كونتاكتور', 'Contactor'],
    ['صناعي', 'Industrial'],
    ['قدرة', 'Rating'],
    ['قاطع', 'Breaker'],
    ['كابل', 'Cable'],
    ['محول', 'Transformer'],
    ['محرك', 'Motor'],
    ['لوحة', 'Panel'],
    ['إنارة', 'Lighting'],
    ['أمبير', 'Amp'],
    ['حصان', 'HP'],
    ['فاز', 'Phase'],
    ['شنايدر', 'Schneider'],
    ['سيمنس', 'Siemens'],
    ['السويدي', 'Elsewedy'],
    ['لوفاتو', 'Lovato'],
    ['شينت', 'CHINT'],
    ['الرئيسية', 'Home'],
    ['السلة', 'Cart'],
    ['الطلبات', 'Orders'],
    ['المساعد', 'Assistant'],
    ['الكل', 'All']
  ];

  var styleTag = document.createElement('style');
  styleTag.innerHTML = '#royal-nav { position: sticky; top: 0; left: 0; right: 0; z-index: 999999; background: linear-gradient(90deg, #090d16 0%, #172033 50%, #090d16 100%); border-bottom: 2px solid #f59e0b; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; direction: rtl; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.85); } ' +
    '.r-btn { border-radius: 12px; padding: 9px 20px; font-weight: 800; font-size: 13px; cursor: pointer; transition: 0.25s; display: inline-flex; align-items: center; gap: 6px; text-transform: uppercase; letter-spacing: 0.5px; } ' +
    '.r-btn:hover { transform: translateY(-2px); } ' +
    '.r-gold { background: linear-gradient(135deg, #fef08a 0%, #f59e0b 50%, #b45309 100%); color: #000; border: 1px solid #fde047; box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4); } ' +
    '.r-dark { background: #1e293b; color: #f8fafc; border: 1px solid #475569; box-shadow: inset 0 1px 0 rgba(255,255,255,0.1); } ' +
    '.r-lang-on { background: linear-gradient(135deg, #34d399 0%, #059669 100%) !important; color: #000 !important; border: 1px solid #6ee7b7 !important; box-shadow: 0 0 15px rgba(16, 185, 129, 0.5) !important; } ' +
    '.r-lang-off { background: #0f172a !important; color: #94a3b8 !important; border: 1px solid #334155 !important; }';
  document.head.appendChild(styleTag);

  function applyTranslation(targetLang) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var val = node.nodeValue;
      if (!val || !val.trim()) continue;
      if (val.indexOf('محفظة') !== -1 || val.indexOf('Sign in with Pi') !== -1 || val.indexOf('معرف Pi') !== -1) {
        node.nodeValue = targetLang === 'ar' ? '👤 دخول بمعرف Pi' : '👤 Sign in with Pi';
        continue;
      }
      for (var i = 0; i < translations.length; i++) {
        var ar = translations[i][0], en = translations[i][1];
        if (targetLang === 'en' && val.indexOf(ar) !== -1) val = val.split(ar).join(en);
        else if (targetLang === 'ar' && val.indexOf(en) !== -1) val = val.split(en).join(ar);
      }
      node.nodeValue = val;
    }
  }

  window.switchLanguage = function(newLang) {
    currentLang = newLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('r-home').textContent = currentLang === 'ar' ? '🏠 الرئيسية' : '🏠 Home';
    document.getElementById('r-back').textContent = currentLang === 'ar' ? '⬅️ رجوع' : '⬅️ Back';

    var bAr = document.getElementById('r-ar');
    var bEn = document.getElementById('r-en');
    bAr.className = currentLang === 'ar' ? 'r-btn r-lang-on' : 'r-btn r-lang-off';
    bEn.className = currentLang === 'en' ? 'r-btn r-lang-on' : 'r-btn r-lang-off';

    var inp = document.querySelector('input[type="text"], input[type="search"]');
    if (inp) inp.placeholder = currentLang === 'ar' ? 'ابحث عن كونتاكتور، قاطع، كابل...' : 'Search contactor, breaker, cable...';

    applyTranslation(currentLang);
  };

  function setupRoyalHeader() {
    if (document.getElementById('royal-nav')) return;

    var all = document.querySelectorAll('a, button');
    for (var i = 0; i < all.length; i++) {
      var tx = (all[i].textContent || '').trim();
      if (tx.indexOf('العودة للتطبيق') !== -1) all[i].style.display = 'none';
      if (tx.indexOf('دخول محفظة') !== -1) all[i].textContent = '👤 دخول بمعرف Pi';
    }

    var nav = document.createElement('div');
    nav.id = 'royal-nav';
    nav.innerHTML = '<div style="display:flex;gap:10px;align-items:center;">' +
      '<button type="button" id="r-home" class="r-btn r-gold" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">🏠 الرئيسية</button>' +
      '<button type="button" id="r-back" class="r-btn r-dark" onclick="window.history.back()">⬅️ رجوع</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;">' +
      '<button type="button" id="r-ar" class="r-btn r-lang-on" onclick="window.switchLanguage(\'ar\')">عربي</button>' +
      '<button type="button" id="r-en" class="r-btn r-lang-off" onclick="window.switchLanguage(\'en\')">English</button>' +
      '</div>';
    document.body.insertBefore(nav, document.body.firstChild);

    var grid = document.querySelector('.product-grid, #productGrid, #grid');
    if (grid) grid.style.display = 'none';

    setInterval(function() {
      if (currentLang === 'en') applyTranslation('en');
    }, 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupRoyalHeader);
  else setupRoyalHeader();
})();
