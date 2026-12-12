(function() {
  var brandsInfo = [
    { id: 'schneider', name: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', mult: 1.35, color: '#10b981' },
    { id: 'siemens', name: 'سيمنس (Siemens)', origin: 'ألماني', mult: 1.45, color: '#06b6d4' },
    { id: 'abb', name: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', mult: 1.30, color: '#ef4444' },
    { id: 'lovato', name: 'لوفاتو (Lovato)', origin: 'إيطالي', mult: 1.15, color: '#3b82f6' },
    { id: 'chint', name: 'شينت (CHINT)', origin: 'صيني (درجة أولى)', mult: 0.75, color: '#f59e0b' }
  ];

  function detectBrandOrigin(text) {
    var t = (text || '').toLowerCase();
    if (t.indexOf('schneider') !== -1 || t.indexOf('شنايدر') !== -1 || t.indexOf('lc1') !== -1) return 'شنايدر (Schneider) — فرنسي / أوروبي';
    if (t.indexOf('siemens') !== -1 || t.indexOf('سيمنس') !== -1 || t.indexOf('3rt') !== -1) return 'سيمنس (Siemens) — ألماني';
    if (t.indexOf('abb') !== -1 || t.indexOf('ايه بي بي') !== -1) return 'إيه بي بي (ABB) — سويسري / أوروبي';
    if (t.indexOf('lovato') !== -1 || t.indexOf('لوفاتو') !== -1) return 'لوفاتو (Lovato) — إيطالي';
    if (t.indexOf('chint') !== -1 || t.indexOf('شينت') !== -1 || t.indexOf('nc1') !== -1) return 'شينت (CHINT) — صيني درجة أولى';
    if (t.indexOf('السويدي') !== -1 || t.indexOf('elsewedy') !== -1) return 'السويدي للكابلات — صناعة مصرية';
    return 'ماركة معتمدة (أوروبي / صيني درجة أولى)';
  }

  function setHomeView(showProducts) {
    var grids = document.querySelectorAll('.product-grid, #productGrid, #grid');
    var hint = document.getElementById('clean-search-hint');
    for (var i = 0; i < grids.length; i++) {
      grids[i].style.display = showProducts ? 'grid' : 'none';
    }
    if (hint) hint.style.display = showProducts ? 'none' : 'block';
  }

  function startTools() {
    if (document.getElementById('magid-tools-ready')) return;
    var marker = document.createElement('div');
    marker.id = 'magid-tools-ready';
    marker.style.display = 'none';
    document.body.appendChild(marker);

    // إضافة الأزرار بشكل شيك داخل شريط الفلاتر والأقسام
    var filterBar = document.querySelector('.filters, .filter-row, .cat-bar') || document.querySelector('.filter-btn').parentNode;
    if (filterBar) {
      var homeBtn = document.createElement('button');
      homeBtn.type = 'button';
      homeBtn.className = 'filter-btn';
      homeBtn.textContent = '🏠 الرئيسية';
      homeBtn.style.cssText = 'background:#1e293b;color:#fbbf24;border:1px solid #fbbf24;font-weight:bold;cursor:pointer;';
      homeBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        var inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
        for (var i = 0; i < inputs.length; i++) {
          if (inputs[i].id !== 'pb-hp') inputs[i].value = '';
        }
        setHomeView(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      var panelBtn = document.createElement('button');
      panelBtn.type = 'button';
      panelBtn.className = 'filter-btn';
      panelBtn.textContent = '⚡ تجميع لوحات';
      panelBtn.style.cssText = 'background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;border:none;font-weight:800;cursor:pointer;';
      panelBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('pb-hp').value = '';
        document.getElementById('pb-out').innerHTML = '<div style="text-align:center;color:#94a3b8;padding:20px;">اكتب القدرة بالحصان في الخانة أعلاه ثم اضغط على زر حساب المقايسة</div>';
        document.getElementById('pbModal').style.display = 'block';
      };

      var catBtn = document.createElement('button');
      catBtn.type = 'button';
      catBtn.className = 'filter-btn';
      catBtn.textContent = '📚 الكتالوجات';
      catBtn.style.cssText = 'background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;border:none;font-weight:800;cursor:pointer;';
      catBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('catModal').style.display = 'block';
      };

      filterBar.insertBefore(catBtn, filterBar.firstChild);
      filterBar.insertBefore(panelBtn, filterBar.firstChild);
      filterBar.insertBefore(homeBtn, filterBar.firstChild);
    }

    // صندوق الترحيب الهادئ في الواجهة الرئيسية
    var hintBox = document.createElement('div');
    hintBox.id = 'clean-search-hint';
    hintBox.dir = 'rtl';
    hintBox.style.cssText = 'max-width:650px;margin:20px auto;padding:22px;text-align:center;background:#0f172a;border:1px dashed #334155;border-radius:16px;color:#cbd5e1;';
    hintBox.innerHTML = '<div style="font-size:32px;margin-bottom:8px;">🔍</div><h3 style="color:#fbbf24;margin-bottom:6px;font-size:17px;">ابحث عن أي معدة أو اختر قسماً</h3><p style="font-size:13px;color:#94a3b8;">اكتب اسم المعدة في البحث (مثل: قاطع، كونتاكتور، كابل) أو اختر من الأقسام أعلاه لعرض المنتجات والأسعار.</p>';

    var firstGrid = document.querySelector('.product-grid, #productGrid, #grid');
    if (firstGrid && firstGrid.parentNode) {
      firstGrid.parentNode.insertBefore(hintBox, firstGrid);
      setHomeView(false);
    }

    // تفعيل العرض تلقائياً عند الكتابة أو اختيار قسم
    var allFilters = document.querySelectorAll('.filter-btn');
    for (var f = 0; f < allFilters.length; f++) {
      if (allFilters[f].textContent.indexOf('الرئيسية') === -1 && allFilters[f].textContent.indexOf('تجميع') === -1 && allFilters[f].textContent.indexOf('الكتالوجات') === -1) {
        allFilters[f].addEventListener('click', function() { setHomeView(true); });
      }
    }

    setInterval(function() {
      // مراقبة مربع البحث لإظهار النتائج فوراً
      var inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].id !== 'pb-hp' && inputs[i].value.trim().length > 0) {
          setHomeView(true);
        }
      }

      // إضافة الماركة والصناعة تلقائياً داخل نافذة مواصفات المنتج عند فتحها
      var modals = document.querySelectorAll('.modal, [id*="modal"], [class*="modal"]');
      for (var m = 0; m < modals.length; m++) {
        var mod = modals[m];
        if (mod.id === 'pbModal' || mod.id === 'catModal') continue;
        if (mod.offsetParent !== null && !mod.querySelector('.auto-brand-tag')) {
          var box = mod.querySelector('.modal-content, .modal-box, div');
          if (box && box.textContent.trim().length > 10) {
            var tag = document.createElement('div');
            tag.className = 'auto-brand-tag';
            tag.style.cssText = 'background:#1e293b;border-right:4px solid #fbbf24;color:#fbbf24;padding:8px 12px;border-radius:8px;margin:10px 0;font-size:13px;font-weight:bold;';
            tag.textContent = '🏷️ الماركة والصناعة: ' + detectBrandOrigin(box.textContent);
            var btn = box.querySelector('button');
            if (btn && btn.parentNode) btn.parentNode.insertBefore(tag, btn);
            else box.appendChild(tag);
          }
        }
      }
    }, 600);
    var pbModal = document.createElement('div');
    pbModal.id = 'pbModal';
    pbModal.dir = 'rtl';
    pbModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:99999;overflow-y:auto;padding:15px;';

    var pbBox = document.createElement('div');
    pbBox.style.cssText = 'background:#0f172a;border:2px solid #f59e0b;border-radius:16px;max-width:900px;margin:15px auto;padding:20px;color:#f8fafc;position:relative;';

    var closeBtn = document.createElement('button');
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
    catModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:99999;overflow-y:auto;padding:15px;';

    var catBox = document.createElement('div');
    catBox.style.cssText = 'background:#0f172a;border:2px solid #0284c7;border-radius:16px;max-width:750px;margin:20px auto;padding:20px;color:#f8fafc;position:relative;';

    var closeCat = document.createElement('button');
    closeCat.textContent = '✕ إغلاق';
    closeCat.style.cssText = 'position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;';
    closeCat.onclick = function() { catModal.style.display = 'none'; };

    var catTitle = document.createElement('h2');
    catTitle.textContent = '📚 مكتبة الكتالوجات الفنية المعتمدة (PDF)';
    catTitle.style.cssText = 'color:#38bdf8;margin-bottom:8px;font-size:20px;';

    var catGrid = document.createElement('div');
    catGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:15px;';

    var catalogs = [
      { title: 'كتالوج شنايدر إلكتريك (Schneider)', desc: 'قواطع Acti9 / NSX وكونتاكتورات TeSys', url: 'https://se.com', color: '#10b981' },
      { title: 'كتالوج سيمنس (Siemens)', desc: 'مفاتيح SIRIUS وقواطع الحماية الصناعية', url: 'https://siemens.com', color: '#06b6d4' },
      { title: 'كتالوج إيه بي بي (ABB)', desc: 'لوحات التوزيع والقواطع الآلية S200 / Tmax', url: 'https://abb.com', color: '#ef4444' },
      { title: 'كتالوج لوفاتو (Lovato Electric)', desc: 'ريليهات الحماية، التايمرات، وأجهزة القياس', url: 'https://lovatoelectric.com', color: '#3b82f6' },
      { title: 'كتالوج شينت (CHINT)', desc: 'مكونات التحكم الآلي والقواطع الصينية المعتمدة', url: 'https://chintglobal.com', color: '#f59e0b' },
      { title: 'كتالوج السويدي للكابلات (Elsewedy)', desc: 'جداول المقاطع والأمبير للكابلات النحاس والألومنيوم', url: 'https://elsewedyelectric.com', color: '#a855f7' }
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
      out.innerHTML = '<div style="text-align:center;color:#fbbf24;padding:15px;">⚠️ من فضلك اكتب قدرة المحرك بالحصان أولاً ثم اضغط حساب.</div>';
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
