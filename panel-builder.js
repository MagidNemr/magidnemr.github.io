(function() {
  const brandsInfo = [
    { id: 'schneider', name: 'شنايدر (Schneider)', origin: 'فرنسي / أوروبي', mult: 1.35, color: '#10b981' },
    { id: 'siemens', name: 'سيمنس (Siemens)', origin: 'ألماني', mult: 1.45, color: '#06b6d4' },
    { id: 'abb', name: 'إيه بي بي (ABB)', origin: 'سويسري / أوروبي', mult: 1.30, color: '#ef4444' },
    { id: 'lovato', name: 'لوفاتو (Lovato)', origin: 'إيطالي', mult: 1.15, color: '#3b82f6' },
    { id: 'chint', name: 'شينت (CHINT)', origin: 'صيني (درجة أولى)', mult: 0.75, color: '#f59e0b' }
  ];

  function injectUI() {
    const style = document.createElement('style');
    style.innerHTML = `
      @media (max-width: 768px) {
        .top-bar { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; text-align: center; padding: 15px !important; }
        .brand-box { justify-content: center !important; }
        .top-actions { display: flex !important; justify-content: center !important; flex-wrap: wrap !important; gap: 8px !important; width: 100% !important; }
        .top-actions a, .top-actions button { flex: 1 1 45% !important; text-align: center !important; justify-content: center !important; font-size: 13px !important; padding: 10px 8px !important; }
      }
      .btn-panel-gold {
        background: linear-gradient(135deg, #f59e0b, #d97706) !important;
        color: #000 !important; font-weight: 800 !important; border: none !important;
        border-radius: 10px !important; padding: 10px 14px !important; cursor: pointer !important;
        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3) !important;
      }
      .btn-catalog-blue {
        background: linear-gradient(135deg, #0284c7, #0369a1) !important;
        color: #fff !important; font-weight: 800 !important; border: none !important;
        border-radius: 10px !important; padding: 10px 14px !important; cursor: pointer !important;
      }
      #pbModal, #catModal {
        display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.9);
        z-index: 99999; overflow-y: auto; padding: 15px; backdrop-filter: blur(6px);
      }
      .pb-box {
        background: #0f172a; border: 1px solid #f59e0b; border-radius: 16px;
        max-width: 850px; margin: 15px auto; padding: 20px; color: #f8fafc; position: relative;
      }
      .pb-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin: 15px 0; }
      .pb-input, .pb-select {
        width: 100%; padding: 12px; border-radius: 10px; background: #1e293b;
        border: 1px solid #334155; color: #fff; font-size: 15px; margin-top: 5px;
      }
      .pb-table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
      .pb-table th, .pb-table td { border: 1px solid #334155; padding: 8px; text-align: right; }
      .pb-table th { background: #1e293b; color: #fbbf24; }
    `;
    document.head.appendChild(style);

    const topActions = document.querySelector('.top-actions');
    if (topActions) {
      const btnCat = document.createElement('button');
      btnCat.className = 'btn-catalog-blue';
      btnCat.innerHTML = '📚 الكتالوجات';
      btnCat.onclick = () => { document.getElementById('catModal').style.display = 'block'; };
      topActions.prepend(btnCat);

      const btnPanel = document.createElement('button');
      btnPanel.className = 'btn-panel-gold';
      btnPanel.innerHTML = '⚡ تجميع لوحات';
      btnPanel.onclick = () => { document.getElementById('pbModal').style.display = 'block'; calcPanel(); };
      topActions.prepend(btnPanel);
    }

    const pbModal = document.createElement('div');
    pbModal.id = 'pbModal';
    pbModal.innerHTML = `
      <div class="pb-box" dir="rtl">
        <button onclick="document.getElementById('pbModal').style.display='none'" style="position:absolute; top:15px; left:15px; background:#ef4444; color:#fff; border:none; border-radius:8px; padding:6px 12px; cursor:pointer; font-weight:bold;">✕ إغلاق</button>
        <h2 style="color:#fbbf24; margin-bottom:5px;">⚡ المساعد الهندسي لتجميع اللوحات</h2>
        <p style="color:#94a3b8; font-size:13px;">اكتب القدرة بالحصان ليتم حساب كافة المكونات، مقاس لوحة الصاج، والكابلات بكل الماركات وصناعتها.</p>
        <div class="pb-grid">
          <div>
            <label style="font-size:13px;">القدرة بالحصان (HP):</label>
            <input type="number" id="pb-hp" class="pb-input" value="10" min="0.5" max="500" step="0.5">
          </div>
          <div>
            <label style="font-size:13px;">نظام التشغيل:</label>
            <select id="pb-starter" class="pb-select">
              <option value="auto">تلقائي (مباشر حتى 10 حصان / ستار دلتا للأكبر)</option>
              <option value="dol">بدء مباشر (DOL)</option>
              <option value="sd">ستار دلتا (Star-Delta)</option>
            </select>
          </div>
          <div>
            <label style="font-size:13px;">الماركة / الصناعة:</label>
            <select id="pb-brand" class="pb-select">
              <option value="all">جميع الماركات (أوروبي + صيني)</option>
              <option value="schneider">شنايدر (فرنسي / أوروبي)</option>
              <option value="siemens">سيمنس (ألماني)</option>
              <option value="abb">ABB (سويسري / أوروبي)</option>
              <option value="lovato">لوفاتو (إيطالي)</option>
              <option value="chint">شينت CHINT (صيني درجة أولى)</option>
            </select>
          </div>
        </div>
        <button onclick="calcPanel()" style="width:100%; padding:13px; background:linear-gradient(135deg, #7c3aed, #5b21b6); color:#fff; border:none; border-radius:10px; font-size:16px; font-weight:bold; cursor:pointer;">🔍 احسب مكونات اللوحة من الألف للياء</button>
        <div id="pb-out" style="margin-top:18px;"></div>
      </div>
    `;
    document.body.appendChild(pbModal);

    const catModal = document.createElement('div');
    catModal.id = 'catModal';
    catModal.innerHTML = `
      <div class="pb-box" dir="rtl" style="border-color:#0284c7;">
        <button onclick="document.getElementById('catModal').style.display='none'" style="position:absolute; top:15px; left:15px; background:#ef4444; color:#fff; border:none; border-radius:8px; padding:6px 12px; cursor:pointer; font-weight:bold;">✕ إغلاق</button>
        <h2 style="color:#38bdf8; margin-bottom:10px;">📚 كتالوجات وأقسام المتجر الهندسية</h2>
        <p style="color:#94a3b8; font-size:13px; margin-bottom:15px;">اختر القسم لعرض جميع معداته وكتالوجاته المسجلة في قاعدة البيانات:</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px;">
          <button onclick="filterCatalog('كابل')" class="pb-input" style="cursor:pointer; text-align:center;">🔌 كتالوج الكابلات (السويدي)</button>
          <button onclick="filterCatalog('قاطع')" class="pb-input" style="cursor:pointer; text-align:center;">🎛️ كتالوج القواطع والباور</button>
          <button onclick="filterCatalog('محول')" class="pb-input" style="cursor:pointer; text-align:center;">⚡ المحولات والجهد المتوسط</button>
          <button onclick="filterCatalog('محرك')" class="pb-input" style="cursor:pointer; text-align:center;">⚙️ المحركات والطلمبات</button>
          <button onclick="filterCatalog('شمسية')" class="pb-input" style="cursor:pointer; text-align:center;">☀️ الطاقة الشمسية والـ UPS</button>
          <button onclick="filterCatalog('لوحة')" class="pb-input" style="cursor:pointer; text-align:center;">📦 اللوحات والإنارة</button>
        </div>
      </div>
    `;
    document.body.appendChild(catModal);
  }

  window.filterCatalog = function(word) {
    document.getElementById('catModal').style.display = 'none';
    const searchInput = document.querySelector('input[type="text"], input[type="search"]');
    if (searchInput) {
      searchInput.value = word;
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  window.calcPanel = function() {
    const hp = parseFloat(document.getElementById('pb-hp').value) || 5;
    let starter = document.getElementById('pb-starter').value;
    const selectedBrand = document.getElementById('pb-brand').value;
    if (starter === 'auto') starter = hp > 10 ? 'sd' : 'dol';

    const amp = Math.ceil(hp * 1.5);
    const breakerAmp = amp <= 10 ? 16 : amp <= 16 ? 20 : amp <= 25 ? 32 : amp <= 32 ? 40 : amp <= 50 ? 63 : amp <= 80 ? 100 : amp <= 125 ? 160 : 250;
    const contactorAmp = starter === 'dol' ? (amp <= 9 ? 9 : amp <= 12 ? 12 : amp <= 18 ? 18 : amp <= 25 ? 25 : amp <= 32 ? 32 : amp <= 40 ? 40 : 65) : Math.ceil(amp * 0.65);
    const starAmp = Math.ceil(amp * 0.4);
    const cable = amp <= 15 ? '4 مم²' : amp <= 25 ? '6 مم²' : amp <= 36 ? '10 مم²' : amp <= 50 ? '16 مم²' : amp <= 70 ? '25 مم²' : amp <= 95 ? '35 مم²' : '50 مم²';
    const boxSize = starter === 'dol'
      ? (hp <= 7.5 ? '40 × 30 × 20 سم (صاج مجلفن 1.5 مم)' : '50 × 40 × 20 سم (صاج مجلفن 1.5 مم)')
      : (hp <= 25 ? '60 × 40 × 25 سم (صاج مدهون الكتروستاتيك)' : hp <= 60 ? '80 × 60 × 25 سم (صاج 2 مم)' : '100 × 80 × 30 سم (دولاب أرضي)');

    const basePi = Math.round(hp * 12);
    let html = `
      <div style="background:#1e293b; padding:12px; border-radius:10px; border-right:4px solid #fbbf24; margin-bottom:15px; font-size:13px;">
        <b style="color:#fbbf24;">📋 مواصفات اللوحة (${hp} حصان - ${starter === 'dol' ? 'بدء مباشر DOL' : 'ستار دلتا'}):</b><br>
        ⚡ التيار: ~${amp} أمبير | 📦 مقاس الصاج: ${boxSize} | 🔌 كابل السويدي: ${cable}
      </div>
    `;

    const list = selectedBrand === 'all' ? brandsInfo : brandsInfo.filter(b => b.id === selectedBrand);
    list.forEach(b => {
      const total = Math.round(basePi * b.mult);
      html += `
        <div style="background:#111827; border:1px solid #334155; border-radius:12px; padding:14px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <div>
