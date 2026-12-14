(function() {
  var currentLang = 'ar';
  var dict = {
    ar: {
      home: '🏠 الصفحة الرئيسية',
      back: '⬅️ رجوع',
      panelBtn: '⚡ تجميع لوحات',
      catBtn: '📚 الكتالوجات',
      piSignIn: '👤 دخول بمعرف Pi',
      searchHintTitle: 'ابحث عن أي معدة أو اختر قسماً',
      searchHintSub: 'اكتب اسم المعدة (مثل: كونتاكتور، قاطع، كابل) لتظهر لك قائمة منسدلة بكل الموديلات والأسعار.',
      close: '✕ إغلاق'
    },
    en: {
      home: '🏠 Home',
      back: '⬅️ Back',
      panelBtn: '⚡ Panel Builder',
      catBtn: '📚 Catalogs',
      piSignIn: '👤 Sign in with Pi',
      searchHintTitle: 'Search for any equipment or select a category',
      searchHintSub: 'Type equipment name (e.g. Contactor, Breaker, Cable) to see all models and prices.',
      close: '✕ Close'
    }
  };

  var brandsInfo = [
    { id: 'schneider', name: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', mult: 1.35, color: '#10b981' },
    { id: 'siemens', name: 'سيمنس (Siemens)', origin: 'ألماني', mult: 1.45, color: '#06b6d4' },
    { id: 'abb', name: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', mult: 1.30, color: '#ef4444' },
    { id: 'lovato', name: 'لوفاتو (Lovato)', origin: 'إيطالي', mult: 1.15, color: '#3b82f6' },
    { id: 'chint', name: 'شينت (CHINT)', origin: 'صيني (درجة أولى)', mult: 0.75, color: '#f59e0b' }
  ];

  var printStyle = document.createElement('style');
  printStyle.innerHTML = '@media print { body * { visibility: hidden !important; } #exactDsModal, #exactDsModal * { visibility: visible !important; } #exactDsModal { position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; background: #fff !important; color: #000 !important; padding: 0 !important; } #exactDsModal div { background: #fff !important; color: #000 !important; border-color: #ccc !important; } .no-datasheet-trigger { display: none !important; } }';
  document.head.appendChild(printStyle);

  var fullTranslateMap = [
    ['معدات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['تصفح 418 معدة وبضائع', 'Browse 418 Equipment & Goods'],
    ['تصفية حسب نوع المعدات', 'Filter by Equipment Type'],
    ['تصفية حسب الماركة العالمية المعتمدة', 'Filter by Certified Global Brand'],
    ['الكتالوجات المتاحة', 'Available Catalogs'],
    ['الكل', 'All'],
    ['كابلات وأسلاك', 'Cables & Wires'],
    ['قواطع وحماية', 'Breakers & Protection'],
    ['كونتاكتورات', 'Contactors'],
    ['محولات', 'Transformers'],
    ['لوحات توزيع', 'Distribution Panels'],
    ['طاقة شمسية', 'Solar Energy'],
    ['محركات وطلمبات', 'Motors & Pumps'],
    ['منزل ذكي', 'Smart Home'],
    ['أوتوميشن وتحكم', 'Automation & Control'],
    ['مولدات', 'Generators'],
    ['إنارة', 'Lighting'],
    ['أضف للسلة', 'Add to Cart'],
    ['المواصفات', 'Specifications'],
    ['السلة', 'Cart'],
    ['الطلبات', 'Orders'],
    ['المساعد', 'Assistant']
  ];

  window.switchStoreLang = function(lang) {
    currentLang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var t = dict[lang];
    var elHome = document.getElementById('nav-btn-home');
    var elBack = document.getElementById('nav-btn-back');
    var elPanel = document.getElementById('flt-btn-panel');
    var elCat = document.getElementById('flt-btn-cat');
    var elHintH = document.getElementById('hint-title');
    var elHintP = document.getElementById('hint-sub');
    if (elHome) elHome.textContent = t.home;
    if (elBack) elBack.textContent = t.back;
    if (elPanel) elPanel.textContent = t.panelBtn;
    if (elCat) elCat.textContent = t.catBtn;
    if (elHintH) elHintH.textContent = t.searchHintTitle;
    if (elHintP) elHintP.textContent = t.searchHintSub;

    var searchInp = document.querySelector('input[type="text"], input[type="search"]');
    if (searchInp && searchInp.id !== 'pb-hp') {
      searchInp.placeholder = lang === 'ar' ? 'ابحث عن كونتاكتور، قاطع، كابل...' : 'Search contactor, breaker, cable...';
    }

    var nodes = document.querySelectorAll('h1, h2, h3, h4, p, span, button, a, label');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length > 0) continue;
      var txt = (el.textContent || '').trim();
      if (!txt) continue;

      if (txt.indexOf('محفظة') !== -1 || txt.indexOf('Sign in with Pi') !== -1 || txt.indexOf('معرف Pi') !== -1) {
        el.textContent = t.piSignIn;
        continue;
      }

      for (var m = 0; m < fullTranslateMap.length; m++) {
        var arStr = fullTranslateMap[m][0];
        var enStr = fullTranslateMap[m][1];
        if (lang === 'en' && txt.indexOf(arStr) !== -1) {
          el.textContent = txt.replace(arStr, enStr);
        } else if (lang === 'ar' && txt.indexOf(enStr) !== -1) {
          el.textContent = txt.replace(enStr, arStr);
        }
      }
    }
  };

  window.goStepBack = function() {
    var ds = document.getElementById('exactDsModal');
    if (ds && ds.style.display === 'block') { ds.style.display = 'none'; return; }
    var pb = document.getElementById('pbModal');
    if (pb && pb.style.display === 'block') { pb.style.display = 'none'; return; }
    var cat = document.getElementById('catModal');
    if (cat && cat.style.display === 'block') { cat.style.display = 'none'; return; }
    var oldModals = document.querySelectorAll('.modal, [id*="modal"], [class*="modal"]');
    var closedAny = false;
    for (var m = 0; m < oldModals.length; m++) {
      if (oldModals[m].id === 'magid-nav-bar') continue;
      if (oldModals[m].style.display === 'block' || oldModals[m].classList.contains('active') || oldModals[m].classList.contains('open')) {
        oldModals[m].style.display = 'none';
        oldModals[m].classList.remove('active', 'open', 'show');
        closedAny = true;
      }
    }
    if (!closedAny) window.goCleanHome();
  };

  window.goCleanHome = function() {
    var ids = ['exactDsModal', 'pbModal', 'catModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.style.display = 'none';
    }
    var oldModals = document.querySelectorAll('.modal, [id*="modal"], [class*="modal"]');
    for (var m = 0; m < oldModals.length; m++) {
      if (oldModals[m].id === 'magid-nav-bar') continue;
      oldModals[m].style.display = 'none';
      oldModals[m].classList.remove('active', 'open', 'show');
    }
    var inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
    for (var k = 0; k < inputs.length; k++) {
      if (inputs[k].id !== 'pb-hp') {
        inputs[k].value = '';
        inputs[k].blur();
      }
    }
    var dd = document.getElementById('magid-search-dd');
    if (dd) dd.style.display = 'none';
    setHomeView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  function setHomeView(showProducts) {
    var grids = document.querySelectorAll('.product-grid, #productGrid, #grid');
    var hint = document.getElementById('clean-search-hint');
    for (var i = 0; i < grids.length; i++) {
      grids[i].style.display = showProducts ? 'grid' : 'none';
    }
    if (hint) hint.style.display = showProducts ? 'none' : 'block';
  }

  function getEquivalentModels(titleText) {
    var t = (titleText || '').toLowerCase();
    var ampMatch = t.match(/(\d+)\s*(أمبير|امبير|a\b)/);
    var amp = ampMatch ? ampMatch[1] : '12';
    var padAmp = amp.length === 1 ? '0' + amp : amp;

    if (t.indexOf('كونتاكتور') !== -1 || t.indexOf('contactor') !== -1) {
      return [
        { brand: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', model: 'LC1D' + padAmp + 'M7' },
        { brand: 'سيمنس (Siemens)', origin: 'ألماني', model: '3RT20-' + amp + 'A' },
        { brand: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', model: 'AF' + padAmp + '-30-10' },
        { brand: 'لوفاتو (Lovato)', origin: 'إيطالي', model: 'BF' + padAmp + '10A230' },
        { brand: 'شينت (CHINT)', origin: 'صيني درجة أولى', model: 'NC1-' + padAmp + '10' }
      ];
    }
    if (t.indexOf('قاطع') !== -1 || t.indexOf('mcb') !== -1 || t.indexOf('مفتاح') !== -1) {
      return [
        { brand: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', model: 'Acti9 iC60N - ' + amp + 'A' },
        { brand: 'سيمنس (Siemens)', origin: 'ألماني', model: 'SENTRON 5SL6 - ' + amp + 'A' },
        { brand: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', model: 'S203-C' + amp },
        { brand: 'شينت (CHINT)', origin: 'صيني درجة أولى', model: 'NB1-63 3P C' + amp }
      ];
    }
    return [
      { brand: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', model: 'TeSys / Acti9-' + amp },
      { brand: 'سيمنس (Siemens)', origin: 'ألماني', model: 'SIRIUS-' + amp },
      { brand: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', model: 'ABB-STD-' + amp },
      { brand: 'شينت (CHINT)', origin: 'صيني درجة أولى', model: 'CHINT-PRO-' + amp }
    ];
  }

  function getDetailedEngineeringSpecs(titleText) {
    var t = (titleText || '').toLowerCase();
    var ampMatch = t.match(/(\d+)\s*(أمبير|امبير|a\b)/);
    var amp = ampMatch ? parseInt(ampMatch[1], 10) : 12;

    if (t.indexOf('كونتاكتور') !== -1 || t.indexOf('contactor') !== -1) {
      var ac1 = Math.round(amp * 2.1);
      var kw400 = (amp * 0.45).toFixed(1);
      var hp400 = Math.round((amp * 0.62) * 2) / 2;
      var kw220 = (amp * 0.22).toFixed(1);
      return '<div style="background:#0b1120;border:1px solid #10b981;border-radius:10px;padding:12px;margin-bottom:14px;">' +
        '<div style="color:#10b981;font-weight:bold;font-size:14px;margin-bottom:8px;">📊 الجداول الهندسية المعتمدة (IEC 60947-4-1):</div>' +
        '<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:right;">' +
        '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">تيار أحمال المحركات (AC-3 @ 400V)</td><td style="padding:6px;border:1px solid #1e293b;color:#fbbf24;font-weight:bold;">' + amp + ' أمبير (A)</td></tr>' +
        '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">تيار أحمال الإنارة والسخانات (AC-1)</td><td style="padding:6px;border:1px solid #1e293b;color:#38bdf8;font-weight:bold;">' + ac1 + ' أمبير (A)</td></tr>' +
        '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">القدرة المقننة بالحصان (3 فاز 380V)</td><td style="padding:6px;border:1px solid #1e293b;color:#34d399;font-weight:bold;">' + hp400 + ' حصان (HP)</td></tr>' +
        '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">القدرة بالكيلووات (3 فاز / 1 فاز)</td><td style="padding:6px;border:1px solid #1e293b;color:#fff;font-weight:bold;">' + kw400 + ' kW (3Ph) / ' + kw220 + ' kW (1Ph)</td></tr>' +
        '</table></div>';
    }
    var genKw = (amp * 0.5).toFixed(1);
    var genHp = Math.round((amp * 0.65) * 2) / 2;
    return '<div style="background:#0b1120;border:1px solid #f59e0b;border-radius:10px;padding:12px;margin-bottom:14px;">' +
      '<div style="color:#fbbf24;font-weight:bold;font-size:14px;margin-bottom:8px;">📊 بيانات التشغيل والقدرة الفنية:</div>' +
      '<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:right;">' +
      '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">التيار الاسمي المقنن</td><td style="padding:6px;border:1px solid #1e293b;color:#fbbf24;font-weight:bold;">' + amp + ' أمبير (A)</td></tr>' +
      '<tr><td style="padding:6px;border:1px solid #1e293b;color:#94a3b8;">القدرة المكافئة (كيلووات / حصان)</td><td style="padding:6px;border:1px solid #1e293b;color:#34d399;font-weight:bold;">' + genKw + ' kW / ' + genHp + ' HP</td></tr>' +
      '</table></div>';
  }

  window.downloadDatasheetFile = function() {
    var modal = document.getElementById('exactDsModal');
    if (!modal) return;
    var text = modal.innerText.replace('✕ إغلاق', '').replace('📥 تحميل ملف الكتالوج الفني للطراز', '').replace('🖨️ طباعة الورقة', '');
    var htmlDoc = '<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>كتالوج فني - Magid Shop</title>' +
      '<style>body{font-family:Tahoma,Arial;padding:30px;line-height:1.8;background:#fff;color:#111;}.box{border:2px solid #059669;border-radius:12px;padding:20px;max-width:750px;margin:auto;}</style></head>' +
      '<body><div class="box"><h2>متجر Magid Shop — ورقة المواصفات والكتالوج الفني</h2><pre style="white-space:pre-wrap;font-family:Tahoma,Arial;font-size:15px;">' + text + '</pre></div></body></html>';
    var blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'MagidShop-Datasheet.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  function openExactDatasheet(container) {
    if (!container) return;
    var titleEl = container.querySelector('h2, h3, h4, .modal-title');
    var prodTitle = titleEl ? titleEl.textContent.trim() : 'معدة كهربائية قياسية';
    var rawText = container.innerText || '';
    var lines = rawText.split('\n').map(function(l) { return l.trim(); }).filter(function(l) { return l.length > 0; });

    var dsModal = document.getElementById('exactDsModal');
    if (!dsModal) {
      dsModal = document.createElement('div');
      dsModal.id = 'exactDsModal';
      dsModal.dir = 'rtl';
      dsModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:100000;overflow-y:auto;padding:65px 15px 20px 15px;';
      document.body.appendChild(dsModal);
    }

    var alts = getEquivalentModels(prodTitle);
    var altsHtml = '';
    for (var a = 0; a < alts.length; a++) {
      altsHtml += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-bottom:1px solid #334155;font-size:13px;">' +
        '<span><b style="color:#fbbf24;">' + alts[a].brand + '</b> <span style="color:#94a3b8;">(' + alts[a].origin + ')</span></span>' +
        '<span style="background:#0f172a;color:#38bdf8;padding:2px 8px;border-radius:6px;font-family:monospace;font-weight:bold;">طراز: ' + alts[a].model + '</span>' +
      '</div>';
    }

    dsModal.innerHTML = '<div style="background:#0f172a;border:2px solid #10b981;border-radius:16px;max-width:720px;margin:0 auto;padding:22px;color:#f8fafc;position:relative;">' +
      '<button type="button" onclick="window.goStepBack()" class="no-datasheet-trigger" style="position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:7px 14px;cursor:pointer;font-weight:bold;">✕ إغلاق</button>' +
      '<h2 style="color:#fbbf24;font-size:19px;margin:0 0 12px 0;padding-left:70px;">' + prodTitle + '</h2>' +
      getDetailedEngineeringSpecs(prodTitle) +
      '<div style="background:#1e293b;border:1px solid #475569;border-radius:10px;padding:12px;margin-bottom:16px;">' +
      '<div style="color:#38bdf8;font-weight:bold;font-size:14px;margin-bottom:8px;">🌍 الماركات البديلة المطابقة لهذا الطراز:</div>' + altsHtml + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
      '<button type="button" onclick="downloadDatasheetFile()" class="no-datasheet-trigger" style="flex:2 1 200px;background:linear-gradient(135deg,#10b981,#059669);color:#000;font-weight:800;border:none;padding:12px;border-radius:10px;font-size:14px;cursor:pointer;">📥 تحميل ملف الكتالوج الفني للطراز</button>' +
      '<button type="button" onclick="window.print()" class="no-datasheet-trigger" style="flex:1 1 120px;background:#6366f1;color:#fff;font-weight:bold;border:none;border-radius:10px;padding:12px;cursor:pointer;font-size:14px;">🖨️ طباعة الورقة</button>' +
      '</div></div>';

    dsModal.style.display = 'block';
  }
  function buildSearchDropdown(searchInput) {
    if (!searchInput || document.getElementById('magid-search-dd')) return;
    var parent = searchInput.parentNode;
    if (parent) parent.style.position = 'relative';

    var dd = document.createElement('div');
    dd.id = 'magid-search-dd';
    dd.dir = 'rtl';
    dd.style.cssText = 'display:none;position:absolute;top:100%;left:0;right:0;background:#0f172a;border:2px solid #f59e0b;border-radius:12px;max-height:320px;overflow-y:auto;z-index:199999;box-shadow:0 10px 25px rgba(0,0,0,0.8);margin-top:4px;';
    if (parent) parent.appendChild(dd);

    function updateDropdown() {
      var q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        dd.style.display = 'none';
        return;
      }

      var cards = document.querySelectorAll('.product-card');
      var matches = [];
      for (var i = 0; i < cards.length; i++) {
        var titleEl = cards[i].querySelector('.p-title, h3, h4');
        var priceEl = cards[i].querySelector('.price');
        var tText = titleEl ? titleEl.textContent.trim() : '';
        var pText = priceEl ? priceEl.textContent.trim() : '';
        if (tText.toLowerCase().indexOf(q) !== -1) {
          matches.push({ title: tText, price: pText, card: cards[i] });
        }
        if (matches.length >= 25) break;
      }

      if (matches.length === 0) {
        dd.style.display = 'none';
        return;
      }

      dd.innerHTML = '';
      for (var m = 0; m < matches.length; m++) {
        (function(item) {
          var alts = getEquivalentModels(item.title);
          var row = document.createElement('div');
          row.style.cssText = 'padding:10px 14px;border-bottom:1px solid #1e293b;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;';
          row.onmouseover = function() { row.style.background = '#1e293b'; };
          row.onmouseout = function() { row.style.background = 'transparent'; };

          var left = document.createElement('div');
          var mainT = document.createElement('div');
          mainT.textContent = item.title;
          mainT.style.cssText = 'color:#fff;font-weight:bold;font-size:13px;';
          var subT = document.createElement('div');
          subT.textContent = alts[0].model + ' | ' + alts[1].model + ' | ' + alts[alts.length - 1].model;
          subT.style.cssText = 'color:#38bdf8;font-size:11px;margin-top:2px;';
          left.appendChild(mainT);
          left.appendChild(subT);

          var right = document.createElement('div');
          right.textContent = item.price;
          right.style.cssText = 'color:#fbbf24;font-weight:bold;font-size:13px;white-space:nowrap;';

          row.appendChild(left);
          row.appendChild(right);
          row.onclick = function() {
            dd.style.display = 'none';
            setHomeView(true);
            item.card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            item.card.style.outline = '2px solid #fbbf24';
            setTimeout(function() { item.card.style.outline = 'none'; }, 2500);
          };
          dd.appendChild(row);
        })(matches[m]);
      }
      dd.style.display = 'block';
    }

    searchInput.addEventListener('input', updateDropdown);
    searchInput.addEventListener('focus', updateDropdown);
    document.addEventListener('click', function(e) {
      if (e.target !== searchInput && !dd.contains(e.target)) {
        dd.style.display = 'none';
      }
    });
  }

  function startTools() {
    if (document.getElementById('magid-nav-bar')) return;

    // 1. تنظيف الشريط القديم وإزالة زر العودة للتطبيق وتعديل زر دخول Pi
    var allLinks = document.querySelectorAll('a, button');
    for (var i = 0; i < allLinks.length; i++) {
      var txt = (allLinks[i].textContent || '').trim();
      if (txt.indexOf('العودة للتطبيق') !== -1) {
        allLinks[i].style.display = 'none';
      }
      if (txt.indexOf('دخول محفظة') !== -1) {
        allLinks[i].textContent = dict[currentLang].piSignIn;
      }
    }

    // 2. شريط تنقل علوي ثابت في كل الصفحات (رئيسية + رجوع + عربي/English)
    var nav = document.createElement('div');
    nav.id = 'magid-nav-bar';
    nav.dir = 'rtl';
    nav.style.cssText = 'position:sticky;top:0;left:0;right:0;background:#0b1120;border-bottom:2px solid #f59e0b;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;z-index:200001;box-shadow:0 4px 12px rgba(0,0,0,0.8);';

    var rightGroup = document.createElement('div');
    rightGroup.style.cssText = 'display:flex;gap:6px;align-items:center;';

    var homeBtn = document.createElement('button');
    homeBtn.id = 'nav-btn-home';
    homeBtn.type = 'button';
    homeBtn.className = 'no-datasheet-trigger';
    homeBtn.textContent = dict.ar.home;
    homeBtn.style.cssText = 'background:#1e293b;color:#fbbf24;border:1px solid #fbbf24;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer;font-size:13px;';
    homeBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.goCleanHome();
    };

    var backBtn = document.createElement('button');
    backBtn.id = 'nav-btn-back';
    backBtn.type = 'button';
    backBtn.className = 'no-datasheet-trigger';
    backBtn.textContent = dict.ar.back;
    backBtn.style.cssText = 'background:#334155;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer;font-size:13px;';
    backBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.goStepBack();
    };

    rightGroup.appendChild(homeBtn);
    rightGroup.appendChild(backBtn);

    var langGroup = document.createElement('div');
    langGroup.style.cssText = 'display:flex;gap:5px;align-items:center;';

    var arBtn = document.createElement('button');
    arBtn.type = 'button';
    arBtn.className = 'no-datasheet-trigger';
    arBtn.textContent = 'عربي';
    arBtn.style.cssText = 'background:#10b981;color:#000;border:none;border-radius:6px;padding:5px 10px;font-weight:800;cursor:pointer;font-size:12px;';
    arBtn.onclick = function() {
      window.switchStoreLang('ar');
      arBtn.style.background = '#10b981'; arBtn.style.color = '#000';
      enBtn.style.background = '#1e293b'; enBtn.style.color = '#fff';
    };

    var enBtn = document.createElement('button');
    enBtn.type = 'button';
    enBtn.className = 'no-datasheet-trigger';
    enBtn.textContent = 'English';
    enBtn.style.cssText = 'background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:5px 10px;font-weight:bold;cursor:pointer;font-size:12px;';
    enBtn.onclick = function() {
      window.switchStoreLang('en');
      enBtn.style.background = '#10b981'; enBtn.style.color = '#000';
      arBtn.style.background = '#1e293b'; arBtn.style.color = '#fff';
    };

    langGroup.appendChild(arBtn);
    langGroup.appendChild(enBtn);
    nav.appendChild(rightGroup);
    nav.appendChild(langGroup);
    document.body.insertBefore(nav, document.body.firstChild);

    // 3. اعتراض زر تحميل الكتالوج الفني فقط
    document.addEventListener('click', function(e) {
      var target = e.target;
      if (!target || (target.tagName !== 'BUTTON' && target.tagName !== 'A')) return;
      if (target.classList.contains('no-datasheet-trigger')) return;
      if (target.closest('#exactDsModal, #pbModal, #catModal, #magid-nav-bar')) return;
      var txt = (target.textContent || '').trim();
      if (txt.indexOf('تحميل الكتالوج') !== -1) {
        e.preventDefault();
        e.stopPropagation();
        var box = target.closest('.modal-content, .modal-box, [class*="modal"], div');
        openExactDatasheet(box);
      }
    }, true);

    // 4. إضافة أزرار تجميع اللوحات والكتالوجات في شريط الأقسام
    var firstFilter = document.querySelector('.filter-btn');
    var filterBar = firstFilter ? firstFilter.parentNode : null;
    if (filterBar) {
      var panelBtn = document.createElement('button');
      panelBtn.id = 'flt-btn-panel';
      panelBtn.type = 'button';
      panelBtn.className = 'filter-btn no-datasheet-trigger';
      panelBtn.textContent = dict.ar.panelBtn;
      panelBtn.style.cssText = 'background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;border:none;font-weight:800;cursor:pointer;';
      panelBtn.onclick = function(e) {
        e.preventDefault();
        document.getElementById('pb-hp').value = '';
        document.getElementById('pb-out').innerHTML = '<div style="text-align:center;color:#94a3b8;padding:20px;">اكتب القدرة بالحصان أعلاه ثم اضغط حساب المقايسة</div>';
        document.getElementById('pbModal').style.display = 'block';
      };

      var catBtn = document.createElement('button');
      catBtn.id = 'flt-btn-cat';
      catBtn.type = 'button';
      catBtn.className = 'filter-btn no-datasheet-trigger';
      catBtn.textContent = dict.ar.catBtn;
      catBtn.style.cssText = 'background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;border:none;font-weight:800;cursor:pointer;';
      catBtn.onclick = function(e) {
        e.preventDefault();
        document.getElementById('catModal').style.display = 'block';
      };

      filterBar.insertBefore(catBtn, filterBar.firstChild);
      filterBar.insertBefore(panelBtn, filterBar.firstChild);
    }

    // 5. إخفاء زحمة المنتجات في الواجهة الرئيسية وبناء قائمة البحث
    var hintBox = document.createElement('div');
    hintBox.id = 'clean-search-hint';
    hintBox.dir = 'rtl';
    hintBox.style.cssText = 'max-width:650px;margin:20px auto;padding:22px;text-align:center;background:#0f172a;border:1px dashed #334155;border-radius:16px;color:#cbd5e1;';
    hintBox.innerHTML = '<div style="font-size:32px;margin-bottom:8px;">🔍</div><h3 id="hint-title" style="color:#fbbf24;margin-bottom:6px;font-size:17px;">' + dict.ar.searchHintTitle + '</h3><p id="hint-sub" style="font-size:13px;color:#94a3b8;">' + dict.ar.searchHintSub + '</p>';
    var firstGrid = document.querySelector('.product-grid, #productGrid, #grid');
    if (firstGrid && firstGrid.parentNode) {
      firstGrid.parentNode.insertBefore(hintBox, firstGrid);
      setHomeView(false);
    }

    var searchInputs = document.querySelectorAll('input[type="text"], input[type="search"]');
    for (var s = 0; s < searchInputs.length; s++) {
      if (searchInputs[s].id !== 'pb-hp') buildSearchDropdown(searchInputs[s]);
    }

    var allFilters = document.querySelectorAll('.filter-btn');
    for (var f = 0; f < allFilters.length; f++) {
      if (!allFilters[f].classList.contains('no-datasheet-trigger')) {
        allFilters[f].addEventListener('click', function() { setHomeView(true); });
      }
    }

    setInterval(function() {
      var inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].id !== 'pb-hp' && inputs[i].value.trim().length > 0) setHomeView(true);
      }
      var allElems = document.querySelectorAll('div, p, span');
      for (var j = 0; j < allElems.length; j++) {
        var el = allElems[j];
        if (el.children.length === 0 && el.textContent.indexOf('ماركة: مواصفات قياسية') !== -1) {
          el.textContent = el.textContent.replace('ماركة: مواصفات قياسية', 'الماركات المتوفرة: شنايدر (فرنسي) • سيمنس (ألماني) • ABB (سويسري) • شينت (صيني درجة أولى)');
        }
      }
    }, 600);

    var pbModal = document.createElement('div');
    pbModal.id = 'pbModal';
    pbModal.dir = 'rtl';
    pbModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:99999;overflow-y:auto;padding:65px 15px 20px 15px;';

    var pbBox = document.createElement('div');
    pbBox.style.cssText = 'background:#0f172a;border:2px solid #f59e0b;border-radius:16px;max-width:900px;margin:0 auto;padding:20px;color:#f8fafc;position:relative;';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'no-datasheet-trigger';
    closeBtn.textContent = '✕ إغلاق';
    closeBtn.style.cssText = 'position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;';
    closeBtn.onclick = function() { pbModal.style.display = 'none'; };

    var title = document.createElement('h2');
    title.textContent = '⚡ نظام تسعير وتجميع اللوحات الهندسي';
    title.style.cssText = 'color:#fbbf24;margin-bottom:8px;font-size:20px;';

    var controls = document.createElement('div');
    controls.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:15px 0;';

    var hpInput = document.createElement('input');
    hpInput.id = 'pb-hp';
    hpInput.type = 'number';
    hpInput.value = '';
    hpInput.placeholder = 'اكتب القدرة بالحصان (مثال: 10)';
    hpInput.min = '0.5';
    hpInput.step = '0.5';
    hpInput.style.cssText = 'padding:12px;border-radius:10px;background:#1e293b;border:1px solid #f59e0b;color:#fff;font-size:15px;';

    var starterSel = document.createElement('select');
    starterSel.id = 'pb-starter';
    starterSel.style.cssText = 'padding:12px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:14px;';
    var opts1 = [['auto', 'تلقائي (مباشر حتى 10 حصان / ستار دلتا للأكبر)'], ['dol', 'بدء مباشر (DOL)'], ['sd', 'ستار دلتا (Star-Delta)']];
    for (var j = 0; j < opts1.length; j++) {
      var o1 = document.createElement('option');
      o1.value = opts1[j][0];
      o1.textContent = opts1[j][1];
      starterSel.appendChild(o1);
    }

    var brandSel = document.createElement('select');
    brandSel.id = 'pb-brand';
    brandSel.style.cssText = 'padding:12px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:14px;';
    var opts2 = [['all', 'جميع الماركات (أوروبي + صيني)'], ['schneider', 'شنايدر (فرنسي)'], ['siemens', 'سيمنس (ألماني)'], ['abb', 'ABB (سويسري)'], ['lovato', 'لوفاتو (إيطالي)'], ['chint', 'شينت CHINT (صيني)']];
    for (var k = 0; k < opts2.length; k++) {
      var o2 = document.createElement('option');
      o2.value = opts2[k][0];
      o2.textContent = opts2[k][1];
      brandSel.appendChild(o2);
    }

    controls.appendChild(hpInput);
    controls.appendChild(starterSel);
    controls.appendChild(brandSel);

    var calcBtn = document.createElement('button');
    calcBtn.type = 'button';
    calcBtn.className = 'no-datasheet-trigger';
    calcBtn.textContent = '🔍 احسب المقايسة التفصيلية بالأسعار';
    calcBtn.style.cssText = 'width:100%;padding:13px;background:linear-gradient(135deg,#7c3aed,#5b21b6);color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;';
    calcBtn.onclick = function() { window.calcPanel(); };

    var outDiv = document.createElement('div');
    outDiv.id = 'pb-out';
    outDiv.style.marginTop = '18px';

    pbBox.appendChild(closeBtn);
    pbBox.appendChild(title);
    pbBox.appendChild(controls);
    pbBox.appendChild(calcBtn);
    pbBox.appendChild(outDiv);
    pbModal.appendChild(pbBox);
    document.body.appendChild(pbModal);

    var catModal = document.createElement('div');
    catModal.id = 'catModal';
    catModal.dir = 'rtl';
    catModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:99999;overflow-y:auto;padding:65px 15px 20px 15px;';

    var catBox = document.createElement('div');
    catBox.style.cssText = 'background:#0f172a;border:2px solid #0284c7;border-radius:16px;max-width:750px;margin:0 auto;padding:20px;color:#f8fafc;position:relative;';

    var closeCat = document.createElement('button');
    closeCat.type = 'button';
    closeCat.className = 'no-datasheet-trigger';
    closeCat.textContent = '✕ إغلاق';
    closeCat.style.cssText = 'position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;';
    closeCat.onclick = function() { catModal.style.display = 'none'; };

    var catTitle = document.createElement('h2');
    catTitle.textContent = '📚 مكتبة الكتالوجات الفنية المعتمدة';
    catTitle.style.cssText = 'color:#38bdf8;margin-bottom:12px;font-size:20px;';

    var catGrid = document.createElement('div');
    catGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;';

    var catalogs = [
      { title: 'كتالوج شنايدر إلكتريك (Schneider)', desc: 'قواطع Acti9 / NSX وكونتاكتورات TeSys', url: 'https://se.com', color: '#10b981' },
      { title: 'كتالوج سيمنس (Siemens)', desc: 'مفاتيح SIRIUS وقواطع الحماية الصناعية', url: 'https://siemens.com', color: '#06b6d4' },
      { title: 'كتالوج إيه بي بي (ABB)', desc: 'لوحات التوزيع والقواطع الآلية S200 / Tmax', url: 'https://abb.com', color: '#ef4444' },
      { title: 'كتالوج لوفاتو (Lovato Electric)', desc: 'ريليهات الحماية، التايمرات، وأجهزة القياس', url: 'https://lovatoelectric.com', color: '#3b82f6' },
      { title: 'كتالوج شينت (CHINT)', desc: 'مكونات التحكم الآلي والقواطع الصينية المعتمدة', url: 'https://chintglobal.com', color: '#f59e0b' },
      { title: 'كتالوج السويدي للكابلات (Elsewedy)', desc: 'جداول المقاطع والأمبير للكابلات النحاس والألومنيوم', url: 'https://elsewedyelectric.com', color: '#a855f7' },
      { title: 'كتالوج إنفرا (Infra Electric)', desc: 'مكونات التحكم والقواطع الكهربائية — صناعة إيطالية', url: 'https://infra.it', color: '#14b8a6' },
      { title: 'كتالوج سيليت (Selet Sensor)', desc: 'الحساسات الصناعية والإنكودر وأجهزة القياس — صناعة إيطالية', url: 'https://selet.it', color: '#f43f5e' }
    ];

    for (var c = 0; c < catalogs.length; c++) {
      (function(cat) {
        var card = document.createElement('div');
        card.style.cssText = 'background:#1e293b;border:1px solid #334155;border-right:4px solid ' + cat.color + ';border-radius:10px;padding:12px;';
        var h = document.createElement('div');
        h.textContent = cat.title;
        h.style.cssText = 'font-weight:bold;color:#fff;font-size:14px;margin-bottom:5px;';
        var d = document.createElement('div');
        d.textContent = cat.desc;
        d.style.cssText = 'font-size:12px;color:#94a3b8;margin-bottom:10px;';
        var link = document.createElement('a');
        link.href = cat.url;
        link.target = '_blank';
        link.className = 'no-datasheet-trigger';
        link.textContent = '📥 فتح الكتالوج الرسمي';
        link.style.cssText = 'display:block;text-align:center;background:#0284c7;color:#fff;text-decoration:none;padding:8px;border-radius:8px;font-size:13px;font-weight:bold;';
        card.appendChild(h);
        card.appendChild(d);
        card.appendChild(link);
        catGrid.appendChild(card);
      })(catalogs[c]);
    }

    catBox.appendChild(closeCat);
    catBox.appendChild(catTitle);
    catBox.appendChild(catGrid);
    catModal.appendChild(catBox);
    document.body.appendChild(catModal);
  }

  window.calcPanel = function() {
    var rawHp = document.getElementById('pb-hp').value.trim();
    var out = document.getElementById('pb-out');
    if (!rawHp || parseFloat(rawHp) <= 0) {
      out.textContent = '⚠️ من فضلك اكتب قدرة المحرك بالحصان أولاً ثم اضغط حساب.';
      return;
    }

    var hp = parseFloat(rawHp);
    var starter = document.getElementById('pb-starter').value;
    var selectedBrand = document.getElementById('pb-brand').value;
    if (starter === 'auto') starter = hp > 10 ? 'sd' : 'dol';

    var amp = Math.ceil(hp * 1.5);
    var breakerAmp = amp <= 10 ? 16 : amp <= 16 ? 20 : amp <= 25 ? 32 : amp <= 32 ? 40 : amp <= 50 ? 63 : amp <= 80 ? 100 : amp <= 125 ? 160 : 250;
    var contactorAmp = starter === 'dol' ? (amp <= 9 ? 9 : amp <= 12 ? 12 : amp <= 18 ? 18 : amp <= 25 ? 25 : amp <= 32 ? 32 : amp <= 40 ? 40 : 65) : Math.ceil(amp * 0.65);
    var starAmp = Math.ceil(amp * 0.4);
    var cableSize = amp <= 15 ? '4 مم²' : amp <= 25 ? '6 مم²' : amp <= 36 ? '10 مم²' : amp <= 50 ? '16 مم²' : amp <= 70 ? '25 مم²' : amp <= 95 ? '35 مم²' : '50 مم²';

    var powerMeters = hp <= 10 ? 10 : hp <= 30 ? 15 : 25;
    var ctrlRolls = hp <= 15 ? '30 متر' : '1 لفة (100 متر)';
    var pPowerCable = Math.round(powerMeters * (amp <= 25 ? 1.2 : amp <= 50 ? 2.5 : 4.5));
    var pCtrlWire = hp <= 15 ? 8 : 22;

    var boxDim = starter === 'dol'
      ? (hp <= 7.5 ? '40 × 30 × 20 سم' : '50 × 40 × 20 سم')
      : (hp <= 25 ? '60 × 40 × 25 سم' : hp <= 60 ? '80 × 60 × 25 سم' : '100 × 80 × 30 سم');
    var boxOrigin = hp <= 25 ? 'صناعة مصرية' : 'صناعة تركية / مستورد';

    out.innerHTML = '';

    for (var i = 0; i < brandsInfo.length; i++) {
      var b = brandsInfo[i];
      if (selectedBrand !== 'all' && b.id !== selectedBrand) continue;

      var pBreaker = Math.round((15 + hp * 2) * b.mult);
      var pCont = Math.round((12 + hp * 1.8) * b.mult);
      var pStar = Math.round((10 + hp * 1.2) * b.mult);
      var pTimer = Math.round(14 * b.mult);
      var pOverload = Math.round((11 + hp * 1.1) * b.mult);
      var pBox = hp <= 7.5 ? 25 : hp <= 25 ? 45 : hp <= 60 ? 85 : 140;

      var bom = [
        { name: 'لوحة صاج فارغة مقاس ' + boxDim, origin: boxOrigin, qty: '1 لوحة', price: pBox },
        { name: 'قاطع رئيسي 3 فاز ' + breakerAmp + ' أمبير', origin: b.name + ' (' + b.origin + ')', qty: '1 قطعة', price: pBreaker }
      ];

      if (starter === 'dol') {
        bom.push({ name: 'كونتاكتور رئيسي ' + contactorAmp + ' أمبير كويل 220V', origin: b.name + ' (' + b.origin + ')', qty: '1 قطعة', price: pCont });
      } else {
        bom.push({ name: 'كونتاكتور رئيسي + دلتا ' + contactorAmp + ' أمبير كويل 220V', origin: b.name + ' (' + b.origin + ')', qty: '2 قطعة', price: pCont * 2 });
        bom.push({ name: 'كونتاكتور ستار ' + starAmp + ' أمبير كويل 220V', origin: b.name + ' (' + b.origin + ')', qty: '1 قطعة', price: pStar });
        bom.push({ name: 'تايمر ستار دلتا إلكتروني 220V', origin: b.name + ' (' + b.origin + ')', qty: '1 قطعة', price: pTimer });
      }

      bom.push({ name: 'أوفرلود حراري (' + Math.floor(amp * 0.8) + ' - ' + Math.ceil(amp * 1.2) + ') أمبير', origin: b.name + ' (' + b.origin + ')', qty: '1 قطعة', price: pOverload });
      bom.push({ name: 'لمبات بيان إشارة (أحمر + أصفر + أخضر)', origin: b.name + ' / مستورد', qty: '3 لمبات', price: 6 });
      bom.push({ name: 'مفاتيح بوش بوتن (تشغيل أخضر + إيقاف أحمر)', origin: b.name + ' / مستورد', qty: '2 مفتاح', price: 8 });
      bom.push({ name: 'كابل باور نحاس معتمد مقاس ' + cableSize, origin: 'السويدي للكابلات (مصري)', qty: powerMeters + ' متر', price: pPowerCable });
      bom.push({ name: 'سلك كنترول مرن 1.5 مم', origin: 'السويدي للكابلات (مصري)', qty: ctrlRolls, price: pCtrlWire });

      var totalPi = 0;
      for (var x = 0; x < bom.length; x++) totalPi += bom[x].price;

      var card = document.createElement('div');
      card.style.cssText = 'background:#111827;border:1px solid #334155;border-radius:12px;padding:15px;margin-bottom:18px;';

      var head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;border-bottom:1px solid #1f2937;padding-bottom:8px;';

      var bTitle = document.createElement('div');
      bTitle.style.cssText = 'font-weight:bold;color:' + b.color + ';font-size:16px;';
      bTitle.textContent = 'مكونات ماركة: ' + b.name + ' — ' + b.origin;

      var bPrice = document.createElement('div');
      bPrice.style.cssText = 'color:#fbbf24;font-weight:bold;font-size:17px;';
      bPrice.textContent = 'الإجمالي: ' + totalPi + ' π';

      head.appendChild(bTitle);
      head.appendChild(bPrice);
      card.appendChild(head);

      var tableWrap = document.createElement('div');
      tableWrap.style.overflowX = 'auto';

      var tbl = document.createElement('table');
      tbl.style.cssText = 'width:100%;border-collapse:collapse;font-size:13px;margin-bottom:12px;';

      var thead = document.createElement('thead');
      var trH = document.createElement('tr');
      var headers = ['م', 'القطعة والمواصفة', 'الصناعة / الماركة', 'الكمية', 'السعر (π)'];
      for (var h = 0; h < headers.length; h++) {
        var th = document.createElement('th');
        th.textContent = headers[h];
        th.style.cssText = 'background:#1e293b;color:#fbbf24;border:1px solid #334155;padding:8px;text-align:right;';
        trH.appendChild(th);
      }
      thead.appendChild(trH);
      tbl.appendChild(thead);

      var tbody = document.createElement('tbody');
      var shareLines = ['⚡ مقايسة لوحة ' + hp + ' حصان (' + b.name + ')', '------------------------'];

      for (var r = 0; r < bom.length; r++) {
        var item = bom[r];
        var tr = document.createElement('tr');
        var cells = [r + 1, item.name, item.origin, item.qty, item.price + ' π'];
        for (var cIdx = 0; cIdx < cells.length; cIdx++) {
          var td = document.createElement('td');
          td.textContent = cells[cIdx];
          td.style.cssText = 'border:1px solid #334155;padding:8px;color:#e2e8f0;';
          if (cIdx === 4) td.style.color = '#34d399';
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
        shareLines.push((r + 1) + '. ' + item.name + ' | ' + item.origin + ' | ' + item.qty + ' | ' + item.price + ' Pi');
      }

      var trFoot = document.createElement('tr');
      trFoot.style.background = '#1e293b';
      var footCells = ['-', 'الإجمالي الكلي لمكونات اللوحة', '-', bom.length + ' بنود', totalPi + ' π'];
      for (var f = 0; f < footCells.length; f++) {
        var tdF = document.createElement('td');
        tdF.textContent = footCells[f];
        tdF.style.cssText = 'border:1px solid #334155;padding:9px;font-weight:bold;color:#fbbf24;';
        trFoot.appendChild(tdF);
      }
      tbody.appendChild(trFoot);
      tbl.appendChild(tbody);
      tableWrap.appendChild(tbl);
      card.appendChild(tableWrap);

      shareLines.push('------------------------');
      shareLines.push('💰 الإجمالي: ' + totalPi + ' Pi — متجر Magid Shop');
      var shareText = shareLines.join('\n');

      var btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;';

      (function(brandName, finalPrice, textToShare, cardElement) {
        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'no-datasheet-trigger';
        addBtn.textContent = '🛒 أضف للسلة (' + finalPrice + ' π)';
        addBtn.style.cssText = 'flex:2 1 160px;padding:10px;background:#10b981;color:#000;font-weight:bold;border:none;border-radius:8px;cursor:pointer;';
        addBtn.onclick = function() {
          if (typeof cart !== 'undefined' && typeof drawcart === 'function') {
            cart.push({ s: 'PNL-' + Date.now(), t: 'لوحة تحكم ' + hp + ' حصان - ' + brandName, p: finalPrice, b: 'تجميع لوحات' });
            drawcart();
            alert('✅ تم إضافة اللوحة للسلة بنجاح!');
          } else {
            alert('✅ تم تجهيز اللوحة: ' + hp + ' حصان (' + brandName + ') بسعر ' + finalPrice + ' Pi');
          }
        };

        var shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'no-datasheet-trigger';
        shareBtn.textContent = '📤 مشاركة';
        shareBtn.style.cssText = 'flex:1 1 100px;padding:10px;background:#0284c7;color:#fff;font-weight:bold;border:none;border-radius:8px;cursor:pointer;';
        shareBtn.onclick = function() {
          if (navigator.share) {
            navigator.share({ title: 'مقايسة لوحة ' + hp + ' حصان', text: textToShare }).catch(function() {});
          } else if (navigator.clipboard) {
            navigator.clipboard.writeText(textToShare);
            alert('✅ تم نسخ المقايسة بالكامل للحافظة، يمكنك لصقها ومشاركتها في واتساب!');
          } else {
            prompt('انسخ المقايسة للمشاركة:', textToShare);
          }
        };

        var printBtn = document.createElement('button');
        printBtn.type = 'button';
        printBtn.className = 'no-datasheet-trigger';
        printBtn.textContent = '🖨️ طباعة';
        printBtn.style.cssText = 'flex:1 1 100px;padding:10px;background:#6366f1;color:#fff;font-weight:bold;border:none;border-radius:8px;cursor:pointer;';
        printBtn.onclick = function() {
          var w = window.open('', '_blank');
          if (w) {
            w.document.write('<html dir="rtl"><head><title>مقايسة لوحة ' + hp + ' حصان</title><style>body{font-family:Tahoma,Arial;padding:20px;color:#000;}table{width:100%;border-collapse:collapse;margin-top:15px;}th,td{border:1px solid #333;padding:8px;text-align:right;}th{background:#f1f5f9;}button{display:none;}</style></head><body><h2>متجر Magid Shop — مقايسة لوحة تحكم</h2>' + cardElement.innerHTML + '</body></html>');
            w.document.close();
            w.focus();
            w.print();
          } else {
            window.print();
          }
        };

        btnRow.appendChild(addBtn);
        btnRow.appendChild(shareBtn);
        btnRow.appendChild(printBtn);
      })(b.name, totalPi, shareText, card);

      card.appendChild(btnRow);
      out.appendChild(card);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTools);
  } else {
    startTools();
  }
})();
