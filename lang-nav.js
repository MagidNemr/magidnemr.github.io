let currentStep = 1;

const i18n = {
  ar: {
    sub: 'معدات كهربائية ولوحات تحكم وكتالوجات معتمدة في مكان واحد',
    s1_title: 'المعدات الكهربائية المعتمدة',
    s1_1: 'تصفح مئات القواطع والكونتاكتورات والكابلات والمحركات',
    s1_2: 'ماركات عالمية (شنايدر، سيمنز، ABB، السويدي، إنفرا، سيليت)',
    s1_3: 'كتالوجات فنية ومواصفات قياسية لكل منتج',
    s2_title: 'مُجمّع اللوحات الذكي',
    s2_1: 'احسب مكونات لوحة الباور والكنترول بالقدرة (الحصان)',
    s2_2: 'تحديد القاطع والكونتاكتور والأوفرلود ومقاس الصاج بالسنتيمتر',
    s2_3: 'تسعير فوري وشفاف بعملة Pi',
    s3_title: 'الدخول بحساب Pi',
    s3_desc: 'منصة متكاملة للمعدات الكهربائية واللوحات، وكل خطوة فيها بوضوح وأمان.',
    terms_warn: 'يجب الموافقة على شروط الاستخدام وسياسة الخصوصية أولاً.',
    btn_pi_login: 'الدخول بحساب Pi',
    btn_browse: 'تصفح المتجر مباشرة',
    agree_txt: 'أوافق على شروط الاستخدام وسياسة الخصوصية',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    btn_next: 'التالي',
    btn_back: '⬅ رجوع',
    btn_search: 'بحث',
    btn_panels: '⚡ تجميع اللوحات الكهربائية',
    btn_catalogs: '📚 الكتالوجات المعتمدة',
    lbl_cats: 'اختر القسم:',
    lbl_brands: 'اختر الماركة:',
    cat_power: 'الباور والكونتاكتورات',
    cat_breakers: 'القواطع والعوازل',
    cat_cables: 'الكابلات والأسلاك',
    cat_auto: 'الأوتوميشن والحساسات',
    cat_motors: 'المحركات والمضخات',
    cat_trans: 'المحولات والجهد المتوسط',
    cat_solar: 'الطاقة الشمسية',
    cat_panels: 'اللوحات والتأريض والإنارة',
    br_schneider: 'شنايدر',
    br_siemens: 'سيمنز',
    br_sewedy: 'السويدي',
    br_chint: 'شينت',
    br_lovato: 'لوفاتو',
    br_infra: 'إنفرا',
    br_selet: 'سيليت',
    btn_close: 'إغلاق ✖',
    cat_modal_title: '📚 الكتالوجات الفنية المعتمدة',
    cat_sch: '🟢 كتالوجات شنايدر إلكتريك',
    cat_sie: '🔵 كتالوجات سيمنز',
    cat_abb: '🔴 كتالوجات إيه بي بي',
    cat_sew: '🟠 كتالوجات كابلات السويدي',
    cat_inf: '🟡 كتالوجات إنفرا الإيطالية للحساسات',
    cat_sel: '🔷 كتالوجات سيليت الإيطالية',
    cat_chi: '🟣 كتالوجات شينت',
    cat_lov: '🟢 كتالوجات لوفاتو',
    pnl_title: '⚡ مُجمّع اللوحات الكهربائية',
    pnl_hp: 'قدرة المحرك بالحصان (HP):',
    pnl_br: 'الماركة المطلوبة:',
    pnl_tp: 'نوع التشغيل:',
    opt_sch: 'شنايدر إلكتريك (فرنسا / الاتحاد الأوروبي)',
    opt_sie: 'سيمنز (ألمانيا)',
    opt_lov: 'لوفاتو (إيطاليا)',
    opt_chi: 'شينت (الصين - درجة أولى)',
    opt_dol: 'بدء مباشر (Direct On-Line)',
    opt_sd: 'ستار دلتا (Star-Delta)',
    pnl_calc: 'حساب مكونات اللوحة والسعر'
  },
  en: {
    sub: 'Certified Electrical Equipment, Control Panels & Catalogs in One Place',
    s1_title: 'Certified Electrical Equipment',
    s1_1: 'Browse hundreds of breakers, contactors, cables & motors',
    s1_2: 'Global brands (Schneider, SIEMENS, ABB, El Sewedy, INFRA, SELET)',
    s1_3: 'Official technical datasheets & specifications for every item',
    s2_title: 'Smart Panel Builder',
    s2_1: 'Calculate power & control panel components by Horsepower (HP)',
    s2_2: 'Auto-sizing for breaker, contactor, overload & steel enclosure (cm)',
    s2_3: 'Instant and transparent pricing in Pi',
    s3_title: 'Sign in with Pi',
    s3_desc: 'An integrated platform for electrical equipment and panels, with clarity and trust at every step.',
    terms_warn: 'You must agree to the Terms of Service and Privacy Policy first.',
    btn_pi_login: 'Sign in with Pi',
    btn_browse: 'Browse Store Directly',
    agree_txt: 'I agree to the Terms of Service and Privacy Policy',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    btn_next: 'Next',
    btn_back: '⬅ Back',
    btn_search: 'Search',
    btn_panels: '⚡ Electrical Panel Builder',
    btn_catalogs: '📚 Official Catalogs',
    lbl_cats: 'Select Category:',
    lbl_brands: 'Select Brand:',
    cat_power: 'Power & Contactors',
    cat_breakers: 'Breakers & Isolators',
    cat_cables: 'Cables & Wires',
    cat_auto: 'Automation & Sensors',
    cat_motors: 'Motors & Pumps',
    cat_trans: 'Transformers & MV',
    cat_solar: 'Solar Energy',
    cat_panels: 'Panels, Earthing & Lighting',
    br_schneider: 'Schneider',
    br_siemens: 'SIEMENS',
    br_sewedy: 'El Sewedy',
    br_chint: 'CHINT',
    br_lovato: 'LOVATO',
    br_infra: 'INFRA',
    br_selet: 'SELET',
    btn_close: 'Close ✖',
    cat_modal_title: '📚 Official Technical Catalogs',
    cat_sch: '🟢 Schneider Electric Catalogs',
    cat_sie: '🔵 SIEMENS Catalogs',
    cat_abb: '🔴 ABB Low Voltage Catalogs',
    cat_sew: '🟠 El Sewedy Electric Catalogs',
    cat_inf: '🟡 INFRA Srl Sensors Catalogs',
    cat_sel: '🔷 SELET Sensor Catalogs',
    cat_chi: '🟣 CHINT Global Catalogs',
    cat_lov: '🟢 LOVATO Electric Catalogs',
    pnl_title: '⚡ Electrical Panel Builder',
    pnl_hp: 'Motor Power (HP):',
    pnl_br: 'Preferred Brand:',
    pnl_tp: 'Starter Type:',
    opt_sch: 'Schneider Electric (France / EU)',
    opt_sie: 'SIEMENS (Germany)',
    opt_lov: 'LOVATO Electric (Italy)',
    opt_chi: 'CHINT Electric (China - Grade A)',
    opt_dol: 'Direct On-Line (DOL)',
    opt_sd: 'Star-Delta Starter',
    pnl_calc: 'Calculate Components & Price'
  },
  fr: { btn_next: 'Suivant', btn_back: '⬅ Retour', btn_search: 'Rechercher', btn_panels: '⚡ Constructeur de Tableaux', btn_catalogs: '📚 Catalogues Officiels', btn_close: 'Fermer ✖' },
  es: { btn_next: 'Siguiente', btn_back: '⬅ Volver', btn_search: 'Buscar', btn_panels: '⚡ Constructor de Tableros', btn_catalogs: '📚 Catálogos Oficiales', btn_close: 'Cerrar ✖' },
  zh: { btn_next: '下一步', btn_back: '⬅ 返回', btn_search: '搜索', btn_panels: '⚡ 配电柜计算器', btn_catalogs: '📚 官方技术目录', btn_close: '关闭 ✖' },
  hi: { btn_next: 'आगे बढ़ें', btn_back: '⬅ वापस', btn_search: 'खोजें', btn_panels: '⚡ पैनल बिल्डर', btn_catalogs: '📚 आधिकारिक कैटलॉग', btn_close: 'बंद करें ✖' }
};

function changeAppLang(lang) {
  curLang = lang || 'ar';
  document.documentElement.dir = (curLang === 'ar') ? 'rtl' : 'ltr';
  const s1 = document.getElementById('ob-lang-select');
  const s2 = document.getElementById('store-lang-select');
  if (s1) s1.value = curLang;
  if (s2) s2.value = curLang;
  const dict = i18n[curLang] || i18n['en'];
  const fallback = i18n['en'];
  const si = document.getElementById('search-input');
  if (si) si.placeholder = dict.btn_search || 'Search';
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    el.innerText = dict[key] || fallback[key] || el.innerText;
  });
  if (lastSelection) {
    if (lastSelection.type === 'brand') {
      document.getElementById('results-info').innerText = curLang === 'ar' ? ('منتجات ماركة: ' + lastSelection.ar) : ('Brand Products: ' + lastSelection.en);
    } else if (lastSelection.type === 'cat') {
      const catTitle = (dict[lastSelection.key] || fallback[lastSelection.key] || '');
      document.getElementById('results-info').innerText = (curLang === 'ar' ? 'قسم: ' : 'Category: ') + catTitle;
    } else if (lastSelection.type === 'single') {
      document.getElementById('results-info').innerText = curLang === 'ar' ? 'المنتج المختار:' : 'Selected Product:';
    }
    if (lastSelection.list) renderCards(lastSelection.list);
  }
}

function nextOnboardingStep() {
  if (currentStep < 3) {
    document.getElementById('step-' + currentStep).style.display = 'none';
    document.getElementById('dot-' + currentStep).classList.remove('active');
    currentStep++;
    document.getElementById('step-' + currentStep).style.display = 'block';
    document.getElementById('dot-' + currentStep).classList.add('active');
    if (currentStep === 3) document.getElementById('next-step-btn').style.display = 'none';
  }
}

function resetStoreView() {
  lastSelection = null;
  document.getElementById('search-input').value = '';
  document.getElementById('results-info').innerText = '';
  document.getElementById('products-grid').innerHTML = '';
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
}

function openStoreView(username) {
  localStorage.setItem('magid_store_entered', '1');
  if (username) {
    localStorage.setItem('magid_pi_user', username);
    document.getElementById('user-badge').innerText = '👤 ' + username;
  }
  document.getElementById('onboarding-screen').style.display = 'none';
  document.getElementById('main-store').style.display = 'block';
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('magid_store_entered') === '1') {
    openStoreView(localStorage.getItem('magid_pi_user') || '');
  }
});

async function handlePiLogin() {
  if (!document.getElementById('agree-terms').checked) { document.getElementById('terms-warning').style.display = 'block'; return; }
  document.getElementById('terms-warning').style.display = 'none';
  try {
    if (typeof Pi === 'undefined') { alert(curLang === 'ar' ? 'يرجى فتح المتجر داخل متصفح Pi Browser لتسجيل الدخول بحساب Pi.' : 'Open inside Pi Browser to sign in with Pi.'); return; }
    const auth = await Pi.authenticate(['username', 'payments'], function(p) {});
    if (auth && auth.user && auth.user.username) openStoreView(auth.user.username);
  } catch (e) { alert(curLang === 'ar' ? 'تعذر الدخول بحساب Pi.' : 'Cannot sign in with Pi.'); }
}

function enterGuestMode() {
  if (!document.getElementById('agree-terms').checked) { document.getElementById('terms-warning').style.display = 'block'; return; }
  document.getElementById('terms-warning').style.display = 'none';
  openStoreView('');
}
