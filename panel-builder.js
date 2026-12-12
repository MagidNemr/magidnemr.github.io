(function() {
  var brandsInfo = [
    { id: 'schneider', name: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', mult: 1.35, color: '#10b981' },
    { id: 'siemens', name: 'سيمنس (Siemens)', origin: 'ألماني', mult: 1.45, color: '#06b6d4' },
    { id: 'abb', name: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', mult: 1.30, color: '#ef4444' },
    { id: 'lovato', name: 'لوفاتو (Lovato)', origin: 'إيطالي', mult: 1.15, color: '#3b82f6' },
    { id: 'chint', name: 'شينت (CHINT)', origin: 'صيني (درجة أولى)', mult: 0.75, color: '#f59e0b' }
  ];

  function startTools() {
    if (document.getElementById('magid-pro-bar')) return;

    var bar = document.createElement('div');
    bar.id = 'magid-pro-bar';
    bar.dir = 'rtl';
    bar.style.cssText = 'display:flex;justify-content:center;flex-wrap:wrap;gap:10px;padding:12px;background:#0b1120;border-bottom:2px solid #f59e0b;position:relative;z-index:9999;';

    var btnPanel = document.createElement('button');
    btnPanel.textContent = '⚡ تجميع لوحات (بالحصان)';
    btnPanel.style.cssText = 'background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;font-weight:800;border:none;border-radius:10px;padding:10px 18px;cursor:pointer;font-size:14px;';
    btnPanel.onclick = function() {
      document.getElementById('pbModal').style.display = 'block';
      window.calcPanel();
    };

    var btnCat = document.createElement('button');
    btnCat.textContent = '📚 الكتالوجات الهندسية';
    btnCat.style.cssText = 'background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;font-weight:800;border:none;border-radius:10px;padding:10px 18px;cursor:pointer;font-size:14px;';
    btnCat.onclick = function() {
      document.getElementById('catModal').style.display = 'block';
    };

    bar.appendChild(btnPanel);
    bar.appendChild(btnCat);
    document.body.insertBefore(bar, document.body.firstChild);

    setInterval(function() {
      var imgs = document.querySelectorAll('img');
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        if (!img.dataset.fixed && (img.naturalWidth === 0 || img.src.indexOf('no-img') !== -1)) {
          img.dataset.fixed = '1';
          var box = document.createElement('div');
          box.style.cssText = 'background:linear-gradient(135deg,#1e293b,#0f172a);height:95px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:34px;margin-bottom:8px;border:1px solid #334155;';
          box.textContent = '⚡';
          if (img.parentNode) img.parentNode.replaceChild(box, img);
        }
      }
    }, 1000);

    var pbModal = document.createElement('div');
    pbModal.id = 'pbModal';
    pbModal.dir = 'rtl';
    pbModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:99999;overflow-y:auto;padding:15px;';

    var pbBox = document.createElement('div');
    pbBox.style.cssText = 'background:#0f172a;border:2px solid #f59e0b;border-radius:16px;max-width:850px;margin:15px auto;padding:20px;color:#f8fafc;position:relative;';

    var closeBtn = document.createElement('button');
    closeBtn.textContent = '✕ إغلاق';
    closeBtn.style.cssText = 'position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;';
    closeBtn.onclick = function() { pbModal.style.display = 'none'; };

    var title = document.createElement('h2');
    title.textContent = '⚡ المساعد الهندسي لتجميع اللوحات';
    title.style.cssText = 'color:#fbbf24;margin-bottom:8px;font-size:20px;';

    var controls = document.createElement('div');
    controls.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:15px 0;';

    var hpInput = document.createElement('input');
    hpInput.id = 'pb-hp';
    hpInput.type = 'number';
    hpInput.value = '10';
    hpInput.min = '0.5';
    hpInput.step = '0.5';
    hpInput.style.cssText = 'padding:12px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:15px;';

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
    calcBtn.textContent = '🔍 احسب مكونات اللوحة بالكامل';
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
    catBox.style.cssText = 'background:#0f172a;border:2px solid #0284c7;border-radius:16px;max-width:700px;margin:20px auto;padding:20px;color:#f8fafc;position:relative;';

    var closeCat = document.createElement('button');
    closeCat.textContent = '✕ إغلاق';
    closeCat.style.cssText = 'position:absolute;top:15px;left:15px;background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;';
    closeCat.onclick = function() { catModal.style.display = 'none'; };

    var catTitle = document.createElement('h2');
    catTitle.textContent = '📚 كتالوجات وأقسام المتجر الهندسية';
    catTitle.style.cssText = 'color:#38bdf8;margin-bottom:15px;font-size:20px;';

    var catGrid = document.createElement('div');
    catGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;';

    var cats = [
      ['🔌 كابلات السويدي', 'كابل'],
      ['🎛️ القواطع والباور', 'قاطع'],
      ['⚡ المحولات والجهد المتوسط', 'محول'],
      ['⚙️ المحركات والطلمبات', 'محرك'],
      ['☀️ الطاقة الشمسية والـ UPS', 'شمسية'],
      ['📦 اللوحات والإنارة', 'لوحة']
    ];
    for (var c = 0; c < cats.length; c++) {
      (function(label, keyword) {
        var b = document.createElement('button');
        b.textContent = label;
        b.style.cssText = 'padding:14px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#fff;font-size:14px;font-weight:bold;cursor:pointer;';
        b.onclick = function() {
          catModal.style.display = 'none';
          var inp = document.querySelector('input[type="text"], input[type="search"]');
          if (inp) {
            inp.value = keyword;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
          }
        };
        catGrid.appendChild(b);
      })(cats[c][0], cats[c][1]);
    }

    catBox.appendChild(closeCat);
    catBox.appendChild(catTitle);
    catBox.appendChild(catGrid);
    catModal.appendChild(catBox);
    document.body.appendChild(catModal);
  }

  window.calcPanel = function() {
    var hp = parseFloat(document.getElementById('pb-hp').value) || 5;
    var starter = document.getElementById('pb-starter').value;
    var selectedBrand = document.getElementById('pb-brand').value;
    if (starter === 'auto') starter = hp > 10 ? 'sd' : 'dol';

    var amp = Math.ceil(hp * 1.5);
    var breakerAmp = amp <= 10 ? 16 : amp <= 16 ? 20 : amp <= 25 ? 32 : amp <= 32 ? 40 : amp <= 50 ? 63 : amp <= 80 ? 100 : amp <= 125 ? 160 : 250;
    var contactorAmp = starter === 'dol' ? (amp <= 9 ? 9 : amp <= 12 ? 12 : amp <= 18 ? 18 : amp <= 25 ? 25 : amp <= 32 ? 32 : amp <= 40 ? 40 : 65) : Math.ceil(amp * 0.65);
    var starAmp = Math.ceil(amp * 0.4);
    var cable = amp <= 15 ? '4 مم²' : amp <= 25 ? '6 مم²' : amp <= 36 ? '10 مم²' : amp <= 50 ? '16 مم²' : amp <= 70 ? '25 مم²' : amp <= 95 ? '35 مم²' : '50 مم²';
    var boxSize = starter === 'dol'
      ? (hp <= 7.5 ? '40 × 30 × 20 سم (صاج مجلفن 1.5 مم)' : '50 × 40 × 20 سم (صاج مجلفن 1.5 مم)')
      : (hp <= 25 ? '60 × 40 × 25 سم (صاج مدهون الكتروستاتيك)' : hp <= 60 ? '80 × 60 × 25 سم (صاج 2 مم)' : '100 × 80 × 30 سم (دولاب أرضي)');

    var basePi = Math.round(hp * 12);
    var out = document.getElementById('pb-out');
    out.innerHTML = '';

    var summary = document.createElement('div');
    summary.style.cssText = 'background:#1e293b;padding:12px;border-radius:10px;border-right:4px solid #fbbf24;margin-bottom:15px;font-size:13px;line-height:1.7;';
    summary.textContent = '📋 ملخص اللوحة (' + hp + ' حصان - ' + (starter === 'dol' ? 'بدء مباشر DOL' : 'ستار دلتا') + '): التيار ~' + amp + ' أمبير | مقاس الصاج: ' + boxSize + ' | كابل السويدي: ' + cable;
    out.appendChild(summary);

    for (var i = 0; i < brandsInfo.length; i++) {
      var b = brandsInfo[i];
      if (selectedBrand !== 'all' && b.id !== selectedBrand) continue;
      var total = Math.round(basePi * b.mult);

      var card = document.createElement('div');
      card.style.cssText = 'background:#111827;border:1px solid #334155;border-radius:12px;padding:14px;margin-bottom:14px;';

      var head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;border-bottom:1px solid #1f2937;padding-bottom:8px;';

      var bTitle = document.createElement('div');
      bTitle.style.cssText = 'font-weight:bold;color:' + b.color + ';font-size:15px;';
      bTitle.textContent = b.name + ' — الصناعة: ' + b.origin;

      var bPrice = document.createElement('div');
      bPrice.style.cssText = 'color:#fbbf24;font-weight:bold;font-size:16px;';
      bPrice.textContent = 'الإجمالي: ' + total + ' π';

      head.appendChild(bTitle);
      head.appendChild(bPrice);
      card.appendChild(head);

      var items = [
        '• قاطع رئيسي 3 فاز: ' + breakerAmp + ' أمبير (' + b.name + ')',
        starter === 'dol'
          ? '• كونتاكتور رئيسي: ' + contactorAmp + ' أمبير كويل 220V (' + b.name + ')'
          : '• 2 كونتاكتور (رئيسي + دلتا): ' + contactorAmp + ' أمبير + كونتاكتور ستار ' + starAmp + ' أمبير + تايمر ستار دلتا (' + b.name + ')',
        '• أوفرلود حراري: مدى ضبط (' + Math.floor(amp * 0.8) + ' - ' + Math.ceil(amp * 1.2) + ') أمبير (' + b.name + ')',
        '• كابلات باور وكنترول: باور ' + cable + ' + سلك كنترول 1.5 مم (السويدي - مصري)',
        '• لوحة الصاج والإكسسوارات: ' + boxSize + ' + لمبات بيان وبوش بوتن'
      ];

      for (var m = 0; m < items.length; m++) {
        var row = document.createElement('div');
        row.style.cssText = 'font-size:13px;color:#cbd5e1;padding:4px 0;';
        row.textContent = items[m];
        card.appendChild(row);
      }

      (function(brandName, finalPrice) {
        var addBtn = document.createElement('button');
        addBtn.textContent = '🛒 أضف اللوحة كاملة للسلة (' + finalPrice + ' π)';
        addBtn.style.cssText = 'margin-top:10px;width:100%;padding:10px;background:#10b981;color:#000;font-weight:bold;border:none;border-radius:8px;cursor:pointer;';
        addBtn.onclick = function() {
          if (typeof cart !== 'undefined' && typeof drawcart === 'function') {
            cart.push({ s: 'PNL-' + Date.now(), t: 'لوحة تحكم ' + hp + ' حصان - ' + brandName, p: finalPrice, b: 'تجميع لوحات' });
            drawcart();
            alert('✅ تم إضافة اللوحة للسلة بنجاح!');
          } else {
            alert('✅ تم تجهيز اللوحة: ' + hp + ' حصان (' + brandName + ') بسعر ' + finalPrice + ' Pi');
          }
        };
        card.appendChild(addBtn);
      })(b.name, total);

      out.appendChild(card);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTools);
  } else {
    startTools();
  }
})();
