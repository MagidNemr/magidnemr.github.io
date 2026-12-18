let curLang = 'ar';
let lastSelection = null;
let enrichedProductsCache = null;

function getAllProducts() {
  if (enrichedProductsCache) return enrichedProductsCache;
  const base = (window.storeDatabase && window.storeDatabase.length > 0) ? window.storeDatabase : (window.db || []);
  enrichedProductsCache = base;
  return enrichedProductsCache;
}

function translateProductText(txt) {
  if (!txt) return '';
  let clean = String(txt)
    .replace(/كونتاكتورات صناعية/g, 'كونتاكتورات')
    .replace(/صناعية/g, '')
    .replace(/صناعي/g, '')
    .replace(/قدرة /g, '')
    .replace(/بوبينة /g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (curLang === 'ar') return clean;
  const rep = [
    ['كونتاكتور 3 فاز', '3-Phase Contactor'], ['كونتاكتور', 'Contactor'],
    ['قاطع رئيسي', 'Main Circuit Breaker'], ['قاطع فرعي', 'Sub Breaker'], ['قاطع', 'Circuit Breaker'],
    ['أوفرلود حراري', 'Thermal Overload Relay'], ['أوفرلود', 'Overload Relay'],
    ['كابل باور نحاس', 'Copper Power Cable'], ['كابل نحاس', 'Copper Cable'], ['كابل', 'Cable'], ['سلك نحاس مرن', 'Flexible Copper Wire'], ['سلك', 'Wire'],
    ['محرك كهربائي', 'Electric Motor'], ['محرك', 'Motor'], ['مضخة', 'Pump'],
    ['محول', 'Transformer'], ['حساس تقاربي حثي', 'Inductive Proximity Sensor'], ['حساس تقاربي سعوي', 'Capacitive Proximity Sensor'], ['حساس ضوئي عاكس', 'Photoelectric Sensor'], ['حساس', 'Sensor'],
    ['لوحة', 'Panel'], ['أمبير', 'A'], ['فولت', 'V'], ['حصان', 'HP'], ['3 فاز', '3-Phase'], ['1 فاز', '1-Phase']
  ];
  rep.forEach(([ar, en]) => { clean = clean.split(ar).join(en); });
  return clean;
}

function smartLetterSearch() {
  const input = document.getElementById('search-input');
  const dd = document.getElementById('search-dropdown');
  const q = (input.value || '').trim().toLowerCase();
  if (!q) { dd.style.display = 'none'; dd.innerHTML = ''; return; }
  const matches = getAllProducts().filter(item => {
    const t = translateProductText(item.t || '').toLowerCase();
    const b = (item.b || '').toLowerCase();
    const s = (item.s || '').toLowerCase();
    if (q.length === 1) {
      return t.startsWith(q) || b.startsWith(q) || s.startsWith(q);
    }
    return t.startsWith(q) || t.includes(q) || b.includes(q) || s.includes(q);
  }).slice(0, 20);

  dd.innerHTML = '';
  if (matches.length === 0) {
    const div = document.createElement('div');
    div.className = 'dd-item';
    div.style.color = '#94a3b8';
    div.innerText = curLang === 'ar' ? 'لا توجد نتائج مطابقة لهذا الحرف' : 'No matching items';
    dd.appendChild(div);
  } else {
    matches.forEach(m => {
      const div = document.createElement('div');
      div.className = 'dd-item';
      div.onclick = () => pickSingleProduct(m.t, m.b, m.s);
      const sp = document.createElement('span');
      const brandTxt = m.b ? (' — ' + translateProductText(m.b)) : '';
      const modelTxt = m.s ? (' [' + m.s + ']') : '';
      sp.innerText = translateProductText(m.t || '') + brandTxt + modelTxt;
      const st = document.createElement('strong');
      st.style.cssText = 'color:#f59e0b; white-space:nowrap; margin-inline-start:8px;';
      st.innerText = (m.p || 0) + ' Pi';
      div.appendChild(sp);
      div.appendChild(st);
      dd.appendChild(div);
    });
  }
  dd.style.display = 'block';
}

function pickSingleProduct(title, brand, model) {
  const item = getAllProducts().find(x => (x.t || '') === title && (x.b || '') === (brand || '') && (x.s || '') === (model || '')) || getAllProducts().find(x => (x.t || '') === title);
  document.getElementById('search-dropdown').style.display = 'none';
  if (!item) return;
  lastSelection = { type: 'single', list: [item] };
  document.getElementById('search-input').value = translateProductText(item.t) + (item.b ? ' — ' + item.b : '');
  document.getElementById('results-info').innerText = curLang === 'ar' ? 'المنتج المختار:' : 'Selected Product:';
  renderCards([item]);
}

function filterByCat(cat, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const list = getAllProducts().filter(x => (x.c || '').toLowerCase().includes(cat) || (x.cat || '').toLowerCase().includes(cat) || (x.t || '').toLowerCase().includes(cat));
  const key = btn ? btn.getAttribute('data-t') : '';
  lastSelection = { type: 'cat', key: key, list: list };
  document.getElementById('results-info').innerText = (curLang === 'ar' ? 'قسم: ' : 'Category: ') + (btn ? btn.innerText : cat);
  renderCards(list);
}

function filterByBrand(keywords, arName, enName, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const list = getAllProducts().filter(x => {
    const b = (x.b || '').toLowerCase();
    const t = (x.t || '').toLowerCase();
    const d = (x.d || '').toLowerCase();
    return keywords.some(k => b.includes(k) || t.includes(k) || d.includes(k));
  });
  lastSelection = { type: 'brand', ar: arName, en: enName, list: list };
  document.getElementById('results-info').innerText = curLang === 'ar' ? ('منتجات ماركة: ' + arName) : ('Brand Products: ' + enName);
  renderCards(list);
}

function renderCards(list) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  if (!list || list.length === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'color:#94a3b8; grid-column:1/-1; text-align:center; padding:20px;';
    empty.innerText = curLang === 'ar' ? 'لا توجد منتجات مطابقة حالياً.' : 'No matching products found.';
    grid.appendChild(empty);
    return;
  }
  list.forEach(x => {
    const card = document.createElement('div');
    card.className = 'card';
    const top = document.createElement('div');
    const badge = document.createElement('div');
    badge.className = 'card-badge';
    badge.innerText = (x.b ? x.b : translateProductText(x.c || 'Electrical')) + (x.s ? ' • ' + x.s : '');
    const h3 = document.createElement('h3');
    h3.style.cssText = 'margin:0 0 8px; font-size:16px; color:#fff;';
    h3.innerText = translateProductText(x.t || '');
    const p = document.createElement('p');
    p.style.cssText = 'margin:0; font-size:13px; color:#94a3b8;';
    p.innerText = translateProductText(x.d || '');
    top.appendChild(badge);
    top.appendChild(h3);
    top.appendChild(p);

    const footer = document.createElement('div');
    footer.className = 'card-footer';
    const price = document.createElement('span');
    price.style.cssText = 'color:#f59e0b; font-weight:bold; font-size:16px;';
    price.innerText = (x.p || 0) + ' Pi';
    const btn = document.createElement('button');
    btn.style.cssText = 'background:#0284c7; color:#fff; border:none; padding:7px 14px; border-radius:8px; cursor:pointer; font-weight:bold;';
    btn.innerText = curLang === 'ar' ? 'المواصفات' : 'Specs';
    btn.onclick = () => openSpecsByTitle(x.t, x.b, x.s);
    footer.appendChild(price);
    footer.appendChild(btn);

    card.appendChild(top);
    card.appendChild(footer);
    grid.appendChild(card);
  });
}

function getOfficialBrandCatalogUrl(brandStr) {
  const b = (brandStr || '').toLowerCase();
  if (b.includes('schneider') || b.includes('شنايدر')) return 'https://se.com';
  if (b.includes('siemens') || b.includes('سيمنز')) return 'https://siemens.com';
  if (b.includes('abb')) return 'https://abb.com';
  if (b.includes('sewedy') || b.includes('السويدي')) return 'https://elsewedyelectric.com';
  if (b.includes('infra') || b.includes('إنفرا') || b.includes('انفرا')) return 'https://infrainternational.com';
  if (b.includes('selet') || b.includes('سيليت') || b.includes('سيلت')) return 'https://selet.it';
  if (b.includes('chint') || b.includes('شينت')) return 'https://chintglobal.com';
  if (b.includes('lovato') || b.includes('لوفاتو')) return 'https://lovatoelectric.com';
  return 'https://se.com';
}

function openSpecsByTitle(title, brand, model) {
  const x = getAllProducts().find(item => (item.t || '') === title && (item.b || '') === (brand || '') && (item.s || '') === (model || '')) || getAllProducts().find(item => (item.t || '') === title);
  if (!x) return;
  const modal = document.getElementById('specsModal');
  const box = modal.querySelector('.modal-box');
  box.innerHTML = '';

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:10px; margin-bottom:12px;';
  const h3 = document.createElement('h3');
  h3.style.cssText = 'color:#f59e0b; margin:0; font-size:17px;';
  h3.innerText = translateProductText(x.t || '');
  const closeBtn = document.createElement('button');
  closeBtn.style.cssText = 'background:#ef4444; color:#fff; border:none; padding:6px 14px; border-radius:8px; cursor:pointer; font-weight:bold; flex-shrink:0;';
  closeBtn.innerText = curLang === 'ar' ? 'إغلاق ✖' : 'Close ✖';
  closeBtn.onclick = () => { modal.style.display = 'none'; };
  topBar.appendChild(h3);
  topBar.appendChild(closeBtn);
  box.appendChild(topBar);

  const body = document.createElement('div');
  body.style.cssText = 'background:#070d19; padding:14px; border-radius:10px; line-height:1.9; font-size:14px; border:1px solid #1e293b;';
  const activeBrand = x.b || ((lastSelection && lastSelection.type === 'brand') ? lastSelection.en : 'Schneider Electric');
  const allRows = [
    [(curLang === 'ar' ? 'الماركة:' : 'Brand:'), translateProductText(activeBrand)],
    [(curLang === 'ar' ? 'الطراز / الكود:' : 'Model / Code:'), x.s || x.code || 'IEC Standard'],
    [(curLang === 'ar' ? 'الوصف الفني الكامل:' : 'Full Description:'), translateProductText(x.d || '-')],
    [translateProductText(x.m1 || (curLang === 'ar' ? 'المواصفة الأولى' : 'Primary Spec')) + ':', translateProductText(x.v1 || '-')],
    [translateProductText(x.m2 || (curLang === 'ar' ? 'جهد التشغيل / المنشأ' : 'Voltage / Origin')) + ':', translateProductText(x.v2 || '-')],
    [(curLang === 'ar' ? 'المعيار الهندسي:' : 'Engineering Standard:'), 'IEC 60947 / CE Certified'],
    [(curLang === 'ar' ? 'السعر المعتمد:' : 'Official Price:'), (x.p || 0) + ' Pi']
  ];
  allRows.forEach(r => {
    const p = document.createElement('p');
    p.style.margin = '6px 0';
    const st = document.createElement('strong');
    st.style.color = '#38bdf8';
    st.innerText = r[0] + ' ';
    p.appendChild(st);
    p.appendChild(document.createTextNode(r[1]));
    body.appendChild(p);
  });
  box.appendChild(body);

  const catLink = document.createElement('a');
  catLink.href = getOfficialBrandCatalogUrl(activeBrand);
  catLink.target = '_blank';
  catLink.style.cssText = 'display:block; text-align:center; margin-top:12px; background:#0284c7; color:#fff; padding:11px; border-radius:10px; text-decoration:none; font-weight:bold;';
  catLink.innerText = curLang === 'ar' ? ('📄 فتح الكتالوج الرسمي لشركة ' + activeBrand) : ('📄 Open Official ' + activeBrand + ' Catalog');
  box.appendChild(catLink);

  modal.style.display = 'flex';
}
