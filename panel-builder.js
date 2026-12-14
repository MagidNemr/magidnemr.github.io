(function() {
  var lang = 'ar';
  var dict = [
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

  var luxCss = document.createElement('style');
  luxCss.innerHTML = '#mg-top-bar { position: sticky; top: 0; left: 0; right: 0; z-index: 999999; background: rgba(11, 15, 25, 0.92); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(245, 158, 11, 0.45); padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; direction: rtl; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.65); } ' +
    '.mg-pill { border-radius: 50px; padding: 8px 18px; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); display: inline-flex; align-items: center; gap: 6px; letter-spacing: 0.4px; } ' +
    '.mg-pill:hover { transform: translateY(-2px); } ' +
    '.mg-gold-lux { background: linear-gradient(135deg, #fde047 0%, #f59e0b 50%, #d97706 100%); color: #090d16; border: none; box-shadow: 0 4px 15px rgba(245, 158, 11, 0.35); } ' +
    '.mg-glass-lux { background: rgba(255, 255, 255, 0.06); color: #f8fafc; border: 1px solid rgba(255, 255, 255, 0.15); } ' +
    '.mg-glass-lux:hover { background: rgba(255, 255, 255, 0.12); border-color: #fbbf24; } ' +
    '.mg-lang-on { background: linear-gradient(135deg, #34d399 0%, #10b981 100%) !important; color: #064e3b !important; border: none !important; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4) !important; } ' +
    '.mg-lang-off { background: rgba(255, 255, 255, 0.05) !important; color: #94a3b8 !important; border: 1px solid rgba(255, 255, 255, 0.12) !important; }';
  document.head.appendChild(luxCss);

  window.setLang = function(newLang) {
    lang = newLang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('mg-home').textContent = lang === 'ar' ? '🏠 الرئيسية' : '🏠 Home';
    document.getElementById('mg-back').textContent = lang === 'ar' ? '⬅️ رجوع' : '⬅️ Back';

    var btnAr = document.getElementById('mg-lang-ar');
    var btnEn = document.getElementById('mg-lang-en');
    if (lang === 'ar') {
      btnAr.className = 'mg-pill mg-lang-on';
      btnEn.className = 'mg-pill mg-lang-off';
    } else {
      btnEn.className = 'mg-pill mg-lang-on';
      btnAr.className = 'mg-pill mg-lang-off';
    }

    var inp = document.querySelector('input[type="text"], input[type="search"]');
    if (inp) inp.placeholder = lang === 'ar' ? 'ابحث عن كونتاكتور، قاطع، كابل...' : 'Search contactor, breaker, cable...';

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || !v.trim()) continue;
      if (v.indexOf('محفظة') !== -1 || v.indexOf('Sign in with Pi') !== -1 || v.indexOf('معرف Pi') !== -1) {
        n.nodeValue = lang === 'ar' ? '👤 دخول بمعرف Pi' : '👤 Sign in with Pi';
        continue;
      }
      for (var i = 0; i < dict.length; i++) {
        var ar = dict[i][0], en = dict[i][1];
        if (lang === 'en' && v.indexOf(ar) !== -1) v = v.split(ar).join(en);
        else if (lang === 'ar' && v.indexOf(en) !== -1) v = v.split(en).join(ar);
      }
      n.nodeValue = v;
    }
  };

  function buildTopBar() {
    if (document.getElementById('mg-top-bar')) return;

    var all = document.querySelectorAll('a, button');
    for (var i = 0; i < all.length; i++) {
      var tx = (all[i].textContent || '').trim();
      if (tx.indexOf('العودة للتطبيق') !== -1) all[i].style.display = 'none';
      if (tx.indexOf('دخول محفظة') !== -1) all[i].textContent = '👤 دخول بمعرف Pi';
    }

    var bar = document.createElement('div');
    bar.id = 'mg-top-bar';

    bar.innerHTML = '<div style="display:flex;gap:10px;align-items:center;">' +
      '<button type="button" id="mg-home" class="mg-pill mg-gold-lux" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">🏠 الرئيسية</button>' +
      '<button type="button" id="mg-back" class="mg-pill mg-glass-lux" onclick="window.history.back()">⬅️ رجوع</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;">' +
      '<button type="button" id="mg-lang-ar" class="mg-pill mg-lang-on" onclick="window.setLang(\'ar\')">عربي</button>' +
      '<button type="button" id="mg-lang-en" class="mg-pill mg-lang-off" onclick="window.setLang(\'en\')">English</button>' +
      '</div>';

    document.body.insertBefore(bar, document.body.firstChild);

    // إخفاء زحمة المنتجات في الواجهة الرئيسية مؤقتاً لتبقى نظيفة
    var grid = document.querySelector('.product-grid, #productGrid, #grid');
    if (grid) grid.style.display = 'none';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildTopBar);
  else buildTopBar();
})();
