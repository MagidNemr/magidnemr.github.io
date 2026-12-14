(function() {
  var lang = 'ar';
  var dict = [
    ['متجرك الهندسي الموثوق', 'Your Trusted Engineering Store'],
    ['معدات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['تصفح واطلب بسهولة، والأسعار بعملة', 'Browse & order easily, priced in'],
    ['متاح 410 معدة ومقاس', '410 Equipment & Sizes Available'],
    ['تصفية حسب نوع المعدات:', 'Filter by Equipment Type:'],
    ['تصفية حسب الماركة التجارية (اضغط لعرض كل منتجات الماركة)', 'Filter by Brand (Click to view all brand products)'],
    ['المنتجات المتاحة', 'Available Products'],
    ['الباور والـ', 'Power &'],
    ['اللوحات والتأريض والـ', 'Panels, Earthing &'],
    ['أجهزة القياس والعدد', 'Measuring & Tools'],
    ['القواطع والمنازل', 'Breakers & Homes'],
    ['جميع الماركات', 'All Brands'],
    ['شنايدر', 'Schneider'],
    ['سيمنس', 'Siemens'],
    ['السويدي', 'Elsewedy'],
    ['لوفاتو', 'Lovato'],
    ['شينت', 'CHINT'],
    ['الكهرباء • الطاقة • الضغط العالي', 'Electricity • Power • High Voltage'],
    ['الرئيسية', 'Home'],
    ['السلة', 'Cart'],
    ['الطلبات', 'Orders'],
    ['المساعد', 'Assistant']
  ];

  window.setLang = function(newLang) {
    lang = newLang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('mg-home').textContent = lang === 'ar' ? '🏠 الرئيسية' : '🏠 Home';
    document.getElementById('mg-back').textContent = lang === 'ar' ? '⬅️ رجوع' : '⬅️ Back';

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
    bar.style.cssText = 'position:sticky;top:0;left:0;right:0;z-index:999999;background:#0f172a;border-bottom:2px solid #f59e0b;padding:10px 15px;display:flex;justify-content:space-between;align-items:center;direction:rtl;box-sizing:border-box;';

    bar.innerHTML = '<div style="display:flex;gap:8px;">' +
      '<button type="button" id="mg-home" onclick="window.scrollTo({top:0,behavior:\'smooth\'})" style="background:#f59e0b;color:#000;border:none;border-radius:8px;padding:7px 14px;font-weight:bold;cursor:pointer;font-size:13px;">🏠 الرئيسية</button>' +
      '<button type="button" id="mg-back" onclick="window.history.back()" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:7px 14px;font-weight:bold;cursor:pointer;font-size:13px;">⬅️ رجوع</button>' +
      '</div>' +
      '<div style="display:flex;gap:6px;">' +
      '<button type="button" onclick="window.setLang(\'ar\')" style="background:#10b981;color:#000;border:none;border-radius:6px;padding:6px 12px;font-weight:bold;cursor:pointer;font-size:12px;">عربي</button>' +
      '<button type="button" onclick="window.setLang(\'en\')" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:6px 12px;font-weight:bold;cursor:pointer;font-size:12px;">English</button>' +
      '</div>';

    document.body.insertBefore(bar, document.body.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildTopBar);
  else buildTopBar();
})();
