(function() {
  var lang = 'ar';
  var dict = [
    ['متجرك الهندسي الموثوق', 'Your Trusted Engineering Store'],
    ['معدات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['كابلات، ومعدات ضغط عالي وأوتوميشن — تصفح واطلب بسهولة، والأسعار بعملة', 'Cables, High Voltage & Automation Equipment — Browse & order easily, priced in'],
    ['تصفح واطلب بسهولة، والأسعار بعملة', 'Browse & order easily, priced in'],
    ['كابلات، ومعدات ضغط عالي وأوتوميشن', 'Cables, High Voltage & Automation Equipment'],
    ['متاح 410 معدة ومقاس', '410 Equipment & Sizes Available'],
    ['تصفية حسب نوع المعدات:', 'Filter by Equipment Type:'],
    ['تصفية حسب الماركة التجارية (اضغط لعرض كل منتجات الماركة)', 'Filter by Brand (Click to view all brand products)'],
    ['المنتجات المتاحة', 'Available Products'],
    ['الكهرباء • الطاقة • الضغط العالي', 'Electricity • Power • High Voltage'],
    ['الباور والـ', 'Power &'],
    ['اللوحات والتأريض والـ', 'Panels, Earthing &'],
    ['أجهزة القياس والعدد', 'Measuring & Tools'],
    ['القواطع والمنازل', 'Breakers & Homes'],
    ['جميع الماركات', 'All Brands'],
    ['كابلات وأسلاك', 'Cables & Wires'],
    ['قواطع وحماية', 'Breakers & Protection'],
    ['طاقة شمسية', 'Solar Energy'],
    ['محركات وطلمبات', 'Motors & Pumps'],
    ['منزل ذكي', 'Smart Home'],
    ['أوتوميشن وتحكم', 'Automation & Control'],
    ['أضف للسلة', 'Add to Cart'],
    ['المواصفات', 'Specs'],
    ['كونتاكتور', 'Contactor'],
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

  var luxStyle = document.createElement('style');
  luxStyle.innerHTML = '#mg-top-bar { position: sticky; top: 0; left: 0; right: 0; z-index: 999999; background: linear-gradient(135deg, #090d16 0%, #162032 100%); border-bottom: 2px solid #f59e0b; padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; direction: rtl; box-shadow: 0 6px 24px rgba(0,0,0,0.75); backdrop-filter: blur(10px); } ' +
    '.mg-lux-btn { border-radius: 10px; padding: 8px 16px; font-weight: 800; font-size: 13px; cursor: pointer; transition: all 0.25s ease; display: inline-flex; align-items: center; gap: 6px; letter-spacing: 0.3px; } ' +
    '.mg-lux-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 14px rgba(245, 158, 11, 0.35); } ' +
    '.mg-btn-gold { background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%); color: #000; border: none; } ' +
    '.mg-btn-glass { background: rgba(30, 41, 59, 0.85); color: #f8fafc; border: 1px solid #475569; } ' +
    '.mg-lang-active { background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important; color: #000 !important; border: none !important; box-shadow: 0 0 12px rgba(16, 185, 129, 0.45); } ' +
    '.mg-lang-inactive { background: rgba(15, 23, 42, 0.9) !important; color: #cbd5e1 !important; border: 1px solid #334155 !important; }';
  document.head.appendChild(luxStyle);

  window.setLang = function(newLang) {
    lang = newLang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('mg-home').textContent = lang === 'ar' ? '🏠 الرئيسية' : '🏠 Home';
    document.getElementById('mg-back').textContent = lang === 'ar' ? '⬅️ رجوع' : '⬅️ Back';

    var btnAr = document.getElementById('mg-lang-ar');
    var btnEn = document.getElementById('mg-lang-en');
    if (lang === 'ar') {
      btnAr.className = 'mg-lux-btn mg-lang-active';
      btnEn.className = 'mg-lux-btn mg-lang-inactive';
    } else {
      btnEn.className = 'mg-lux-btn mg-lang-active';
      btnAr.className = 'mg-lux-btn mg-lang-inactive';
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
      '<button type="button" id="mg-home" class="mg-lux-btn mg-btn-gold" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">🏠 الرئيسية</button>' +
      '<button type="button" id="mg-back" class="mg-lux-btn mg-btn-glass" onclick="window.history.back()">⬅️ رجوع</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center;">' +
      '<button type="button" id="mg-lang-ar" class="mg-lux-btn mg-lang-active" onclick="window.setLang(\'ar\')">عربي</button>' +
      '<button type="button" id="mg-lang-en" class="mg-lux-btn mg-lang-inactive" onclick="window.setLang(\'en\')">English</button>' +
      '</div>';

    document.body.insertBefore(bar, document.body.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildTopBar);
  else buildTopBar();
})();
