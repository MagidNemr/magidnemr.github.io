let curLang = 'ar';
let lastSelection = null;
let enrichedProductsCache = null;

function getAllProducts() {
  if (enrichedProductsCache) return enrichedProductsCache;
  const base = (window.storeDatabase && window.storeDatabase.length > 0) ? window.storeDatabase : (window.db || []);
  const extraBrandItems = [
    { t: 'كونتاكتور 3 فاز 18 أمبير', b: 'CHINT', s: 'NXC-18 (220V AC)', c: 'power', p: 14, d: 'كونتاكتور قدرة للتحكم في المحركات فئة AC-3 مع نقطة مساعدة 1NO+1NC', m1: 'التيار المقنن', v1: '18 أمبير', m2: 'بلد المنشأ', v2: 'الصين - درجة أولى' },
    { t: 'قاطع فرعي 3 فاز 32 أمبير', b: 'CHINT', s: 'NXB-63 3P C32', c: 'breakers', p: 9, d: 'قاطع حماية حراري ومغناطيسي سعة قطع 6kA مطابق لمواصفات IEC 60898', m1: 'سعة القطع', v1: '6kA', m2: 'بلد المنشأ', v2: 'الصين - درجة أولى' },
    { t: 'أوفرلود حراري 12-18 أمبير', b: 'CHINT', s: 'NXR-25 (12-18A)', c: 'power', p: 11, d: 'ريليه حماية حرارية للمحركات ضد زيادة الحمل وسقوط الفازة', m1: 'مدى الضبط', v1: '12 - 18 أمبير', m2: 'بلد المنشأ', v2: 'الصين - درجة أولى' },
    { t: 'كونتاكتور 3 فاز 25 أمبير', b: 'LOVATO', s: 'BF2500A230 (220V)', c: 'power', p: 24, d: 'كونتاكتور إيطالي عالي الاعتمادية للخدمة الشاقة AC-3', m1: 'التيار المقنن', v1: '25 أمبير', m2: 'بلد المنشأ', v2: 'إيطاليا (Italy)' },
    { t: 'جهاز قياس رقمي متعدد الوظائف', b: 'LOVATO', s: 'DMG210 Digital Meter', c: 'auto', p: 55, d: 'عداد قياس الفولت والأمبير والتردد ومعامل القدرة للوحات التوزيع', m1: 'الجهد', v1: '100-440V AC', m2: 'بلد المنشأ', v2: 'إيطاليا (Italy)' },
    { t: 'ريليه مراقبة الفازات والجهد', b: 'LOVATO', s: 'PMV50A440 Phase Relay', c: 'auto', p: 28, d: 'حماية شاملة ضد انعكاس وسقوط الفازات وارتفاع وانخفاض الجهد', m1: 'الوظيفة', v1: 'Phase Sequence & Loss', m2: 'بلد المنشأ', v2: 'إيطاليا (Italy)' },
    { t: 'حساس تقاربي حثي M18', b: 'INFRA', s: 'IFM18-08NO Inductive Sensor', c: 'auto', p: 19, d: 'حساس تقاربي معدني إيطالي مدى استشعار 8مم خرج NPN/PNP درجة حماية IP67', m1: 'مدى الاستشعار', v1: '8 مم (Flush)', m2: 'بلد المنشأ', v2: 'إيطاليا (INFRA Srl)' },
    { t: 'حساس ضوئي عاكس (Photoelectric)', b: 'INFRA', s: 'IFR-200P Retro-Reflective', c: 'auto', p: 23, d: 'حساس ضوئي لخطوط الإنتاج والتعبئة بمدى 4 أمتار وخرج ترانزستور سريع', m1: 'الجهد', v1: '10-30V DC', m2: 'بلد المنشأ', v2: 'إيطاليا (INFRA Srl)' },
    { t: 'حساس تقاربي سعوي M30', b: 'SELET', s: 'K01G30NO Capacitive Sensor', c: 'auto', p: 26, d: 'حساس سعوي إيطالي لاستشعار السوائل والبلاستيك والحبيبات بمدى 15مم', m1: 'مدى الاستشعار', v1: '15 مم قابل للضبط', m2: 'بلد المنشأ', v2: 'إيطاليا (SELET)' },
    { t: 'إنكودر دوار لقياس السرعة (Rotary Encoder)', b: 'SELET', s: 'E58S-1000PPR Incremental', c: 'auto', p: 48, d: 'إنكودر إيطالي دقيق 1000 نبضة/لفة للتحكم في سرعة المحركات والماكينات', m1: 'الدقة', v1: '1000 PPR', m2: 'بلد المنشأ', v2: 'إيطاليا (SELET)' }
  ];
  enrichedProductsCache = base.concat(extraBrandItems);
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
    const t = (item.t || '').toLowerCase();
    const b = (item.b || '').toLowerCase();
    const s = (item.s || '').toLowerCase();
    const c = (item.c || '').toLowerCase();
    return t.startsWith(q) || t.includes(q) || b.includes(q) || s.includes(q) || c.includes(q);
  }).slice(0, 15);
  dd.innerHTML = '';
  if (matches.length === 0) {
    const div = document.createElement('div');
    div.className = 'dd-item';
    div.style.color = '#94a3b8';
    div.innerText = curLang === 'ar' ? 'لا توجد نتائج' : 'No results';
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
  document.getElementById('search-input').value = translateProductText(item.t) + (item.b ? ' (' + item.b + ')' : '');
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
  const allRows = [
    [(curLang === 'ar' ? 'الماركة / التصنيف:' : 'Brand / Category:'), translateProductText(x.b || x.c || '-')],
    [(curLang === 'ar' ? 'الطراز / الكود:' : 'Model / Code:'), x.s || x.code || 'IEC Standard'],
    [(curLang === 'ar' ? 'الوصف الفني الكامل:' : 'Full Description:'), translateProductText(x.d || '-')],
    [translateProductText(x.m1 || (curLang === 'ar' ? 'المواصفة الأولى' : 'Primary Spec')) + ':', translateProductText(x.v1 || '-')],
    [translateProductText(x.m2 || (curLang === 'ar' ? 'جهد التشغيل' : 'Operating Voltage')) + ':', translateProductText(x.v2 || '-')],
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

  const activeBrand = (lastSelection && lastSelection.type === 'brand') ? lastSelection.en : (x.b || 'Schneider Siemens ABB');
  const gBase = 'https://google.com' + '/search?q=';
  const catLink = document.createElement('a');
  catLink.href = gBase + encodeURIComponent(activeBrand + ' ' + (x.s || x.t || '') + ' datasheet filetype:pdf');
  catLink.target = '_blank';
  catLink.style.cssText = 'display:block; text-align:center; margin-top:12px; background:#0284c7; color:#fff; padding:11px; border-radius:10px; text-decoration:none; font-weight:bold;';
  catLink.innerText = curLang === 'ar' ? '📄 فتح الكتالوج الفني للمنتج (PDF)' : '📄 Open Technical Datasheet (PDF)';
  box.appendChild(catLink);

  modal.style.display = 'flex';
}
