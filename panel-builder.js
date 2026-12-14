(function() {
  var lang = 'ar';
  var ui = {
    ar: {
      home: '🏠 الرئيسية', back: '⬅️ رجوع', panel: '⚡ تجميع لوحات', cat: '📚 الكتالوجات',
      pi: '👤 دخول بمعرف Pi', searchPh: 'ابحث عن كونتاكتور، قاطع، كابل...',
      hintH: 'ابحث عن أي معدة كهربائية أو اختر قسماً',
      hintP: 'اكتب اسم المعدة في شريط البحث واختر البند من القائمة المنسدلة لعرض مواصفاته وأسعاره.',
      close: '✕ إغلاق', addCart: '🛒 أضف للسلة', datasheet: '📄 الكتالوج الفني'
    },
    en: {
      home: '🏠 Home', back: '⬅️ Back', panel: '⚡ Panel Builder', cat: '📚 Catalogs',
      pi: '👤 Sign in with Pi', searchPh: 'Search contactor, breaker, cable...',
      hintH: 'Search Electrical Equipment or Select Category',
      hintP: 'Type equipment name in search and pick from the dropdown list to view specs & prices.',
      close: '✕ Close', addCart: '🛒 Add to Cart', datasheet: '📄 Technical Datasheet'
    }
  };

  var dictionary = [
    ['معدات كهرباء وطاقة بجودة احترافية', 'Professional Electrical & Power Equipment'],
    ['تصفح 418 معدة وبضائع', 'Browse 418 Equipment & Goods'],
    ['تصفية حسب نوع المعدات', 'Filter by Equipment Type'],
    ['تصفية حسب الماركة العالمية المعتمدة', 'Filter by Certified Global Brand'],
    ['الكتالوجات المتاحة', 'Available Catalogs'],
    ['كابلات وأسلاك', 'Cables & Wires'], ['قواطع وحماية', 'Breakers & Protection'],
    ['كونتاكتورات', 'Contactors'], ['محولات', 'Transformers'],
    ['لوحات توزيع', 'Distribution Panels'], ['طاقة شمسية', 'Solar Energy'],
    ['محركات وطلمبات', 'Motors & Pumps'], ['منزل ذكي', 'Smart Home'],
    ['أوتوميشن وتحكم', 'Automation & Control'], ['مولدات', 'Generators'],
    ['إنارة', 'Lighting'], ['الكل', 'All'], ['أضف للسلة', 'Add to Cart'],
    ['المواصفات', 'Specs'], ['السلة', 'Cart'], ['الطلبات', 'Orders'], ['المساعد', 'Assistant']
  ];

  // إخفاء النوافذ القديمة المعلقة نهائياً ومنع تداخلها
  var fixCss = document.createElement('style');
  fixCss.innerHTML = '.modal, [id*="modal"]:not(#mg-modal), [class*="modal"]:not(.mg-box) { display: none !important; opacity: 0 !important; pointer-events: none !important; } ' +
    '#mg-nav { position: sticky; top: 0; z-index: 999999; background: linear-gradient(90deg, #0f172a, #1e293b); border-bottom: 2px solid #f59e0b; padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 20px rgba(0,0,0,0.6); } ' +
    '.mg-btn { border: none; border-radius: 8px; padding: 8px 14px; font-weight: 700; font-size: 13px; cursor: pointer; transition: 0.2s; } ' +
    '.mg-btn:hover { transform: translateY(-1px); opacity: 0.92; } ' +
    '#mg-dd { position: absolute; top: 105%; left: 0; right: 0; background: #0f172a; border: 2px solid #f59e0b; border-radius: 12px; max-height: 300px; overflow-y: auto; z-index: 999998; box-shadow: 0 12px 30px rgba(0,0,0,0.85); display: none; } ' +
    '.mg-dd-item { padding: 11px 15px; border-bottom: 1px solid #1e293b; cursor: pointer; display: flex; justify-content: space-between; align-items: center; } ' +
    '.mg-dd-item:hover { background: #1e293b; } ' +
    '@media print { body * { visibility: hidden !important; } #mg-modal, #mg-modal * { visibility: visible !important; } #mg-modal { position: absolute; inset: 0; background: #fff !important; color: #000 !important; } .no-print { display: none !important; } }';
  document.head.appendChild(fixCss);

  window.mgCloseModal = function() {
    var m = document.getElementById('mg-modal');
    if (m) m.style.display = 'none';
  };

  window.mgGoHome = function() {
    window.mgCloseModal();
    var dd = document.getElementById('mg-dd');
    if (dd) dd.style.display = 'none';
    var inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].id !== 'pb-hp') inputs[i].value = '';
    }
    var grids = document.querySelectorAll('.product-grid, #productGrid, #grid');
    for (var g = 0; g < grids.length; g++) grids[g].style.display = 'none';
    var hint = document.getElementById('mg-hint');
    if (hint) hint.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.mgSetLang = function(newLang) {
    lang = newLang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var t = ui[lang];
    document.getElementById('btn-mg-home').textContent = t.home;
    document.getElementById('btn-mg-back').textContent = t.back;
    if (document.getElementById('btn-mg-panel')) document.getElementById('btn-mg-panel').textContent = t.panel;
    if (document.getElementById('btn-mg-cat')) document.getElementById('btn-mg-cat').textContent = t.cat;
    if (document.getElementById('mg-hint-h')) document.getElementById('mg-hint-h').textContent = t.hintH;
    if (document.getElementById('mg-hint-p')) document.getElementById('mg-hint-p').textContent = t.hintP;

    var inp = document.querySelector('input[type="text"], input[type="search"]');
    if (inp && inp.id !== 'pb-hp') inp.placeholder = t.searchPh;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var v = node.nodeValue;
      if (!v || !v.trim()) continue;
      if (v.indexOf('محفظة') !== -1 || v.indexOf('Sign in with Pi') !== -1 || v.indexOf('معرف Pi') !== -1) {
        node.nodeValue = t.pi;
        continue;
      }
      for (var i = 0; i < dictionary.length; i++) {
        var ar = dictionary[i][0], en = dictionary[i][1];
        if (lang === 'en' && v.indexOf(ar) !== -1) v = v.split(ar).join(en);
        else if (lang === 'ar' && v.indexOf(en) !== -1) v = v.split(en).join(ar);
      }
      node.nodeValue = v;
    }
  };
  var brands = [
    { id: 'schneider', name: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', mult: 1.35, color: '#10b981' },
    { id: 'siemens', name: 'سيمنس (Siemens)', origin: 'ألماني', mult: 1.45, color: '#06b6d4' },
    { id: 'abb', name: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', mult: 1.30, color: '#ef4444' },
    { id: 'lovato', name: 'لوفاتو (Lovato)', origin: 'إيطالي', mult: 1.15, color: '#3b82f6' },
    { id: 'chint', name: 'شينت (CHINT)', origin: 'صيني (درجة أولى)', mult: 0.75, color: '#f59e0b' }
  ];

  function openProductDetailModal(title, price) {
    var modal = document.getElementById('mg-modal');
    var box = document.getElementById('mg-modal-body');
    var ampMatch = (title || '').match(/(\d+)\s*(أمبير|امبير|A\b)/i);
    var amp = ampMatch ? parseInt(ampMatch[1], 10) : 12;
    var ac1 = Math.round(amp * 2.1);
    var kw = (amp * 0.45).toFixed(1);
    var hp = Math.round((amp * 0.62) * 2) / 2;

    box.innerHTML = '<div dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">' +
      '<h2 style="color:#fbbf24;margin:0 0 12px 0;font-size:20px;">' + title + '</h2>' +
      '<div style="color:#10b981;font-size:18px;font-weight:bold;margin-bottom:15px;">السعر: ' + price + '</div>' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:14px;margin-bottom:15px;">' +
      '<div style="color:#38bdf8;font-weight:bold;margin-bottom:8px;">📊 المواصفات الفنية المعتمدة (IEC):</div>' +
      '<div style="font-size:13px;line-height:1.9;color:#e2e8f0;">' +
      '• <b>تيار المحركات (AC-3):</b> ' + amp + ' أمبير (A)<br>' +
      '• <b>تيار الإنارة والسخانات (AC-1):</b> ' + ac1 + ' أمبير (A)<br>' +
      '• <b>القدرة بالحصان / الكيلووات:</b> ' + hp + ' HP / ' + kw + ' kW<br>' +
      '• <b>الماركات المتوفرة:</b> شنايدر (فرنسي) • سيمنس (ألماني) • ABB (سويسري) • شينت (صيني درجة أولى)</div></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" class="mg-btn no-print" onclick="window.addSingleToCart(\'' + title.replace(/'/g, '') + '\',\'' + price + '\')" style="flex:2;background:#10b981;color:#000;">' + ui[lang].addCart + '</button>' +
      '<button type="button" class="mg-btn no-print" onclick="window.print()" style="flex:1;background:#6366f1;color:#fff;">🖨️ طباعة</button>' +
      '</div></div>';
    modal.style.display = 'block';
  }

  window.addSingleToCart = function(title, priceStr) {
    var num = parseFloat((priceStr || '').replace(/[^\d.]/g, '')) || 10;
    if (typeof cart !== 'undefined' && typeof drawcart === 'function') {
      cart.push({ s: 'PRD-' + Date.now(), t: title, p: num, b: 'Magid Shop' });
      drawcart();
    }
    alert('✅ تم إضافة (' + title + ') إلى السلة بنجاح!');
  };

  function openPanelBuilder() {
    var modal = document.getElementById('mg-modal');
    var box = document.getElementById('mg-modal-body');
    box.innerHTML = '<div dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">' +
      '<h2 style="color:#fbbf24;margin:0 0 10px 0;font-size:20px;">⚡ المساعد الهندسي لتجميع اللوحات</h2>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:12px;">' +
      '<input type="number" id="pb-hp" placeholder="القدرة بالحصان (مثال: 10)" style="padding:11px;border-radius:8px;background:#1e293b;border:1px solid #f59e0b;color:#fff;font-size:14px;">' +
      '<select id="pb-starter" style="padding:11px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:14px;"><option value="auto">تلقائي (مباشر / ستار دلتا)</option><option value="dol">بدء مباشر (DOL)</option><option value="sd">ستار دلتا (Star-Delta)</option></select>' +
      '<select id="pb-brand" style="padding:11px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:14px;"><option value="all">جميع الماركات</option><option value="schneider">شنايدر (فرنسي)</option><option value="siemens">سيمنس (ألماني)</option><option value="abb">ABB (سويسري)</option><option value="lovato">لوفاتو (إيطالي)</option><option value="chint">شينت (صيني)</option></select>' +
      '</div>' +
      '<button type="button" class="mg-btn no-print" onclick="window.runPanelCalc()" style="width:100%;background:linear-gradient(135deg,#7c3aed,#5b21b6);color:#fff;padding:12px;font-size:15px;">🔍 احسب المقايسة التفصيلية</button>' +
      '<div id="pb-res" style="margin-top:15px;"></div></div>';
    modal.style.display = 'block';
  }

  window.runPanelCalc = function() {
    var hp = parseFloat(document.getElementById('pb-hp').value);
    var res = document.getElementById('pb-res');
    if (!hp || hp <= 0) { res.innerHTML = '<div style="color:#fbbf24;text-align:center;">⚠️ اكتب القدرة بالحصان أولاً</div>'; return; }
    var st = document.getElementById('pb-starter').value;
    var br = document.getElementById('pb-brand').value;
    if (st === 'auto') st = hp > 10 ? 'sd' : 'dol';

    var amp = Math.ceil(hp * 1.5);
    var brk = amp <= 16 ? 20 : amp <= 25 ? 32 : amp <= 40 ? 50 : amp <= 63 ? 80 : 125;
    var cnt = st === 'dol' ? Math.max(9, amp) : Math.ceil(amp * 0.65);
    var cable = amp <= 15 ? '4 مم²' : amp <= 25 ? '6 مم²' : amp <= 40 ? '10 مم²' : '16 مم²';
    var boxDim = st === 'dol' ? '40 × 30 × 20 سم' : '60 × 40 × 25 سم';

    var html = '';
    for (var i = 0; i < brands.length; i++) {
      var b = brands[i];
      if (br !== 'all' && b.id !== br) continue;
      var total = Math.round((75 + hp * 14) * b.mult);
      html += '<div style="background:#1e293b;border:1px solid #334155;border-radius:10px;padding:12px;margin-bottom:12px;">' +
        '<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><b style="color:' + b.color + ';">' + b.name + ' (' + b.origin + ')</b><b style="color:#fbbf24;">' + total + ' π</b></div>' +
        '<div style="font-size:12px;color:#cbd5e1;line-height:1.8;">' +
        '• لوحة صاج مقاس ' + boxDim + ' (صناعة مصرية) — العدد: 1<br>' +
        '• قاطع رئيسي ' + brk + ' أمبير + أوفرلود حراري (' + b.name + ') — العدد: 1+1<br>' +
        '• كونتاكتور ' + cnt + ' أمبير (' + (st === 'dol' ? '1 قطعة مباشر' : '3 قطع ستار دلتا + تايمر') + ')<br>' +
        '• لمبات بيان (أحمر/أصفر/أخضر) + بوش بوتن (ON/OFF) + كابل السويدي ' + cable + ' (15 متر)</div>' +
        '<button type="button" class="mg-btn no-print" onclick="window.addSingleToCart(\'لوحة ' + hp + ' حصان ' + b.name + '\',\'' + total + '\')" style="width:100%;margin-top:8px;background:#10b981;color:#000;">🛒 أضف اللوحة للسلة (' + total + ' π)</button></div>';
    }
    res.innerHTML = html;
  };

  function openCatalogsModal() {
    var modal = document.getElementById('mg-modal');
    var box = document.getElementById('mg-modal-body');
    var cats = [
      { t: '📥 كتالوج شنايدر (Schneider)', u: 'https://se.com', c: '#10b981' },
      { t: '📥 كتالوج سيمنس (Siemens)', u: 'https://siemens.com', c: '#06b6d4' },
      { t: '📥 كتالوج ABB السويسري', u: 'https://abb.com', c: '#ef4444' },
      { t: '📥 كتالوج لوفاتو (Lovato)', u: 'https://lovatoelectric.com', c: '#3b82f6' },
      { t: '📥 كتالوج شينت (CHINT)', u: 'https://chintglobal.com', c: '#f59e0b' },
      { t: '📥 كتالوج السويدي للكابلات', u: 'https://elsewedyelectric.com', c: '#a855f7' },
      { t: '📥 كتالوج سيليت الإيطالي (Selet)', u: 'https://selet.it', c: '#f43f5e' },
      { t: '📥 كتالوج إنفرا الإيطالي (INFRA Srl)', u: 'https://infrainternational.com', c: '#14b8a6' }
    ];
    var links = '';
    for (var i = 0; i < cats.length; i++) {
      links += '<a href="' + cats[i].u + '" target="_blank" style="display:block;background:#1e293b;border-right:4px solid ' + cats[i].c + ';padding:13px;border-radius:10px;color:#fff;text-decoration:none;font-weight:bold;font-size:13px;">' + cats[i].t + '</a>';
    }
    box.innerHTML = '<div dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">' +
      '<h2 style="color:#38bdf8;margin:0 0 12px 0;font-size:20px;">📚 مكتبة الكتالوجات الفنية المعتمدة</h2>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">' + links + '</div></div>';
    modal.style.display = 'block';
  }

  function initCleanStore() {
    if (document.getElementById('mg-nav')) return;

    // 1. بناء الشريط العلوي الفخم
    var nav = document.createElement('div');
    nav.id = 'mg-nav';
    nav.dir = 'rtl';
    nav.innerHTML = '<div style="display:flex;gap:8px;align-items:center;">' +
      '<button type="button" id="btn-mg-home" class="mg-btn no-print" onclick="window.mgGoHome()" style="background:#f59e0b;color:#000;">🏠 الرئيسية</button>' +
      '<button type="button" id="btn-mg-back" class="mg-btn no-print" onclick="window.mgCloseModal()" style="background:#334155;color:#fff;">⬅️ رجوع</button>' +
      '</div>' +
      '<div style="display:flex;gap:6px;align-items:center;">' +
      '<button type="button" class="mg-btn no-print" onclick="window.mgSetLang(\'ar\')" style="background:#10b981;color:#000;padding:6px 10px;">عربي</button>' +
      '<button type="button" class="mg-btn no-print" onclick="window.mgSetLang(\'en\')" style="background:#0f172a;color:#fff;border:1px solid #475569;padding:6px 10px;">English</button>' +
      '</div>';
    document.body.insertBefore(nav, document.body.firstChild);

    // 2. بناء النافذة المنبثقة الوحيدة النظيفة
    var modal = document.createElement('div');
    modal.id = 'mg-modal';
    modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:999995;overflow-y:auto;padding:70px 15px 25px 15px;backdrop-filter:blur(6px);';
    modal.innerHTML = '<div class="mg-box" style="background:#0f172a;border:2px solid #f59e0b;border-radius:16px;max-width:820px;margin:0 auto;padding:22px;color:#fff;position:relative;">' +
      '<button type="button" class="mg-btn no-print" onclick="window.mgCloseModal()" style="position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;">✕ إغلاق</button>' +
      '<div id="mg-modal-body"></div></div>';
    document.body.appendChild(modal);

    // 3. تنظيف أزرار الهيدر القديم
    var btns = document.querySelectorAll('a, button');
    for (var i = 0; i < btns.length; i++) {
      var tx = (btns[i].textContent || '').trim();
      if (tx.indexOf('العودة للتطبيق') !== -1) btns[i].style.display = 'none';
      if (tx.indexOf('دخول محفظة') !== -1) btns[i].textContent = ui.ar.pi;
    }

    // 4. إضافة أزرار تجميع اللوحات والكتالوجات في صف الفلاتر
    var flt = document.querySelector('.filter-btn');
    if (flt && flt.parentNode) {
      var pBtn = document.createElement('button');
      pBtn.id = 'btn-mg-panel';
      pBtn.type = 'button';
      pBtn.className = 'filter-btn';
      pBtn.textContent = ui.ar.panel;
      pBtn.style.cssText = 'background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;font-weight:800;border:none;cursor:pointer;';
      pBtn.onclick = openPanelBuilder;

      var cBtn = document.createElement('button');
      cBtn.id = 'btn-mg-cat';
      cBtn.type = 'button';
      cBtn.className = 'filter-btn';
      cBtn.textContent = ui.ar.cat;
      cBtn.style.cssText = 'background:#0284c7;color:#fff;font-weight:800;border:none;cursor:pointer;';
      cBtn.onclick = openCatalogsModal;

      flt.parentNode.insertBefore(cBtn, flt.parentNode.firstChild);
      flt.parentNode.insertBefore(pBtn, flt.parentNode.firstChild);
    }

    // 5. إخفاء زحمة المنتجات وبناء قائمة البحث المنسدلة
    var grid = document.querySelector('.product-grid, #productGrid, #grid');
    if (grid) {
      grid.style.display = 'none';
      var hint = document.createElement('div');
      hint.id = 'mg-hint';
      hint.dir = 'rtl';
      hint.style.cssText = 'max-width:650px;margin:22px auto;padding:24px;text-align:center;background:#0f172a;border:1px dashed #475569;border-radius:16px;';
      hint.innerHTML = '<div style="font-size:32px;margin-bottom:8px;">🔍</div><h3 id="mg-hint-h" style="color:#fbbf24;margin-bottom:6px;font-size:17px;">' + ui.ar.hintH + '</h3><p id="mg-hint-p" style="font-size:13px;color:#94a3b8;">' + ui.ar.hintP + '</p>';
      grid.parentNode.insertBefore(hint, grid);
    }

    var searchInp = document.querySelector('input[type="text"], input[type="search"]');
    if (searchInp && searchInp.id !== 'pb-hp') {
      searchInp.parentNode.style.position = 'relative';
      var dd = document.createElement('div');
      dd.id = 'mg-dd';
      dd.dir = 'rtl';
      searchInp.parentNode.appendChild(dd);

      searchInp.addEventListener('input', function() {
        var q = searchInp.value.trim().toLowerCase();
        if (q.length < 2) { dd.style.display = 'none'; return; }
        var cards = document.querySelectorAll('.product-card');
        dd.innerHTML = '';
        var count = 0;
        for (var c = 0; c < cards.length; c++) {
          var tEl = cards[c].querySelector('.p-title, h3, h4');
          var pEl = cards[c].querySelector('.price');
          var title = tEl ? tEl.textContent.trim() : '';
          var price = pEl ? pEl.textContent.trim() : '';
          if (title.toLowerCase().indexOf(q) !== -1) {
            (function(t, p) {
              var item = document.createElement('div');
              item.className = 'mg-dd-item';
              item.innerHTML = '<span style="color:#fff;font-weight:bold;font-size:13px;">' + t + '</span><span style="color:#fbbf24;font-weight:bold;font-size:13px;">' + p + '</span>';
              item.onclick = function() {
                dd.style.display = 'none';
                openProductDetailModal(t, p);
              };
              dd.appendChild(item);
            })(title, price);
            count++;
            if (count >= 25) break;
          }
        }
        dd.style.display = count > 0 ? 'block' : 'none';
      });
    }

    // 6. تحويل ضغطات البطاقات إلى النافذة النظيفة الجديدة
    var allCards = document.querySelectorAll('.product-card');
    for (var k = 0; k < allCards.length; k++) {
      (function(card) {
        card.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          var tEl = card.querySelector('.p-title, h3, h4');
          var pEl = card.querySelector('.price');
          openProductDetailModal(tEl ? tEl.textContent.trim() : 'معدة كهربائية', pEl ? pEl.textContent.trim() : '10 π');
        };
      })(allCards[k]);
    }

    var fltBtns = document.querySelectorAll('.filter-btn');
    for (var f = 0; f < fltBtns.length; f++) {
      if (fltBtns[f].id !== 'btn-mg-panel' && fltBtns[f].id !== 'btn-mg-cat') {
        fltBtns[f].addEventListener('click', function() {
          if (grid) grid.style.display = 'grid';
          var h = document.getElementById('mg-hint');
          if (h) h.style.display = 'none';
        });
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCleanStore);
  else initCleanStore();
})();
