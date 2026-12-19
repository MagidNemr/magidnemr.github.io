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
  ffr: {
    sub: 'Équipements électriques certifiés, tableaux et catalogues en un seul endroit',
    s1_title: 'Équipements Électriques Certifiés', s1_1: 'Parcourez des centaines de disjoncteurs, contacteurs, câbles et moteurs', s1_2: 'Marques mondiales (Schneider, SIEMENS, ABB, El Sewedy, INFRA, SELET)', s1_3: 'Fiches techniques officielles pour chaque produit',
    s2_title: 'Calculateur de Tableaux Électriques', s2_1: 'Calculez les composants selon la puissance (CV / HP)', s2_2: 'Dimensionnement automatique des disjoncteurs et armoires', s2_3: 'Tarification instantanée en Pi',
    s3_title: 'Connexion avec Pi', s3_desc: 'Plateforme intégrée pour les équipements électriques.', terms_warn: 'Veuillez accepter les conditions d’utilisation.', btn_pi_login: 'Se connecter avec Pi', btn_browse: 'Parcourir la boutique', agree_txt: 'J’accepte les conditions d’utilisation et la politique de confidentialité', privacy: 'Confidentialité', terms: 'Conditions',
    btn_next: 'Suivant', btn_back: '⬅ Retour', btn_search: 'Rechercher', btn_panels: '⚡ Constructeur de Tableaux', btn_catalogs: '📚 Catalogues Officiels',
    lbl_cats: 'Choisir la catégorie:', lbl_brands: 'Choisir la marque:',
    cat_power: 'Puissance & Contacteurs', cat_breakers: 'Disjoncteurs & Sectionneurs', cat_cables: 'Câbles & Fils', cat_auto: 'Automatisme & Capteurs', cat_motors: 'Moteurs & Pompes', cat_trans: 'Transformateurs & MT', cat_solar: 'Énergie Solaire', cat_panels: 'Tableaux, Terre & Éclairage',
    br_schneider: 'Schneider', br_siemens: 'SIEMENS', br_sewedy: 'El Sewedy', br_chint: 'CHINT', br_lovato: 'LOVATO', br_infra: 'INFRA', br_selet: 'SELET',
    btn_close: 'Fermer ✖', cat_modal_title: '📚 Catalogues Techniques Officiels',
    cat_sch: '🟢 Catalogues Schneider Electric', cat_sie: '🔵 Catalogues SIEMENS', cat_abb: '🔴 Catalogues ABB', cat_sew: '🟠 Catalogues El Sewedy', cat_inf: '🟡 Catalogues INFRA Srl', cat_sel: '🔷 Catalogues SELET', cat_chi: '🟣 Catalogues CHINT', cat_lov: '🟢 Catalogues LOVATO',
    pnl_title: '⚡ Constructeur de Tableaux', pnl_hp: 'Puissance Moteur (HP):', pnl_br: 'Marque Souhaitée:', pnl_tp: 'Type de Démarrage:', opt_dol: 'Démarrage Direct (DOL)', opt_sd: 'Étoile-Triangle (Star-Delta)', pnl_calc: 'Calculer les Composants & Prix'
  },
  es: {
    sub: 'Equipos eléctricos certificados, tableros y catálogos en un solo lugar',
    s1_title: 'Equipos Eléctricos Certificados', s1_1: 'Explore cientos de interruptores, contactores, cables y motores', s1_2: 'Marcas globales (Schneider, SIEMENS, ABB, El Sewedy, INFRA, SELET)', s1_3: 'Fichas técnicas oficiales para cada producto',
    s2_title: 'Constructor de Tableros', s2_1: 'Calcule componentes por potencia (HP)', s2_2: 'Dimensionamiento automático de interruptores y gabinetes', s2_3: 'Precios transparentes en Pi',
    s3_title: 'Iniciar sesión con Pi', s3_desc: 'Plataforma integral de equipos eléctricos.', terms_warn: 'Debe aceptar los Términos primero.', btn_pi_login: 'Entrar con Pi', btn_browse: 'Explorar tienda', agree_txt: 'Acepto los Términos de Servicio y Política de Privacidad', privacy: 'Privacidad', terms: 'Términos',
    btn_next: 'Siguiente', btn_back: '⬅ Volver', btn_search: 'Buscar', btn_panels: '⚡ Constructor de Tableros', btn_catalogs: '📚 Catálogos Oficiales',
    lbl_cats: 'Seleccionar Categoría:', lbl_brands: 'Seleccionar Marca:',
    cat_power: 'Potencia y Contactores', cat_breakers: 'Interruptores y Seccionadores', cat_cables: 'Cables y Conductores', cat_auto: 'Automatización y Sensores', cat_motors: 'Motores y Bombas', cat_trans: 'Transformadores y MT', cat_solar: 'Energía Solar', cat_panels: 'Tableros, Tierra e Iluminación',
    br_schneider: 'Schneider', br_siemens: 'SIEMENS', br_sewedy: 'El Sewedy', br_chint: 'CHINT', br_lovato: 'LOVATO', br_infra: 'INFRA', br_selet: 'SELET',
    btn_close: 'Cerrar ✖', cat_modal_title: '📚 Catálogos Técnicos Oficiales',
    cat_sch: '🟢 Catálogos Schneider Electric', cat_sie: '🔵 Catálogos SIEMENS', cat_abb: '🔴 Catálogos ABB', cat_sew: '🟠 Catálogos El Sewedy', cat_inf: '🟡 Catálogos INFRA Srl', cat_sel: '🔷 Catálogos SELET', cat_chi: '🟣 Catálogos CHINT', cat_lov: '🟢 Catálogos LOVATO',
    pnl_title: '⚡ Constructor de Tableros', pnl_hp: 'Potencia del Motor (HP):', pnl_br: 'Marca Preferida:', pnl_tp: 'Tipo de Arranque:', opt_dol: 'Arranque Directo (DOL)', opt_sd: 'Estrella-Triángulo (Star-Delta)', pnl_calc: 'Calcular Componentes y Precio'
  },
  zh: {
    sub: '认证电气设备、控制面板与技术目录一站式平台',
    s1_title: '认证电气设备', s1_1: '浏览数百种断路器、接触器、电缆和电机', s1_2: '国际品牌 (Schneider, SIEMENS, ABB, El Sewedy, INFRA, SELET)', s1_3: '每款产品均提供官方技术规格书',
    s2_title: '智能配电柜计算器', s2_1: '按马力 (HP) 计算控制柜组件', s2_2: '自动匹配断路器、接触器及箱体尺寸', s2_3: 'Pi 币实时透明报价',
    s3_title: '使用 Pi 账号登录', s3_desc: '安全透明的电气设备与配电柜平台。', terms_warn: '请先同意服务条款和隐私政策。', btn_pi_login: 'Pi 账号登录', btn_browse: '直接浏览商店', agree_txt: '我同意服务条款和隐私政策', privacy: '隐私政策', terms: '服务条款',
    btn_next: '下一步', btn_back: '⬅ 返回', btn_search: '搜索', btn_panels: '⚡ 配电柜组装计算器', btn_catalogs: '📚 官方技术目录',
    lbl_cats: '选择分类:', lbl_brands: '选择品牌:',
    cat_power: '电力与接触器', cat_breakers: '断路器与隔离开关', cat_cables: '电缆与电线', cat_auto: '自动化与传感器', cat_motors: '电机与水泵', cat_trans: '变压器与中压设备', cat_solar: '太阳能系统', cat_panels: '配电箱、接地与照明',
    br_schneider: '施耐德 Schneider', br_siemens: '西门子 SIEMENS', br_sewedy: 'El Sewedy 电缆', br_chint: '正泰 CHINT', br_lovato: 'LOVATO', br_infra: 'INFRA 传感器', br_selet: 'SELET 传感器',
    btn_close: '关闭 ✖', cat_modal_title: '📚 官方技术目录',
    cat_sch: '🟢 施耐德电气官方目录', cat_sie: '🔵 西门子官方目录', cat_abb: '🔴 ABB 低压官方目录', cat_sew: '🟠 El Sewedy 电缆目录', cat_inf: '🟡 INFRA 意大利传感器目录', cat_sel: '🔷 SELET 意大利传感器目录', cat_chi: '🟣 正泰 CHINT 官方目录', cat_lov: '🟢 LOVATO 官方目录',
    pnl_title: '⚡ 配电柜组装计算器', pnl_hp: '电机功率 (HP 马力):', pnl_br: '选择品牌:', pnl_tp: '启动方式:', opt_dol: '直接启动 (DOL)', opt_sd: '星三角启动 (Star-Delta)', pnl_calc: '计算组件与价格'
  },
  hi: {
    sub: 'प्रमाणित विद्युत उपकरण, कंट्रोल पैनल और कैटलॉग एक ही स्थान पर',
    s1_title: 'प्रमाणित विद्युत उपकरण', s1_1: 'सैकड़ों ब्रेकर, कॉन्टैक्टर, केबल और मोटर देखें', s1_2: 'विश्वसनीय ब्रांड (Schneider, SIEMENS, ABB, El Sewedy, INFRA, SELET)', s1_3: 'हर उत्पाद के लिए आधिकारिक तकनीकी कैटलॉग',
    s2_title: 'स्मार्ट पैनल बिल्डर', s2_1: 'हॉर्सपावर (HP) के अनुसार पैनल के पुर्जों की गणना करें', s2_2: 'ब्रेकर, कॉन्टैक्टर और बॉक्स साइज का स्वचालित चयन', s2_3: 'Pi में पारदर्शी मूल्य निर्धारण',
    s3_title: 'Pi से लॉगिन करें', s3_desc: 'विद्युत उपकरणों और पैनलों के लिए एक सुरक्षित मंच।', terms_warn: 'कृपया पहले सेवा की शर्तों और गोपनीयता नीति से सहमत हों।', btn_pi_login: 'Pi से लॉगिन करें', btn_browse: 'सीधे स्टोर देखें', agree_txt: 'मैं सेवा की शर्तों और गोपनीयता नीति से सहमत हूँ', privacy: 'गोपनीयता नीति', terms: 'सेवा की शर्तें',
    btn_next: 'आगे बढ़ें', btn_back: '⬅ वापस', btn_search: 'खोजें', btn_panels: '⚡ इलेक्ट्रिकल पैनल बिल्डर', btn_catalogs: '📚 आधिकारिक कैटलॉग',
    lbl_cats: 'श्रेणी चुनें:', lbl_brands: 'ब्रांड चुनें:',
    cat_power: 'पावर और कॉन्टैक्टर', cat_breakers: 'ब्रेकर और आइसोलेटर', cat_cables: 'केबल और तार', cat_auto: 'ऑटोमेशन और सेंसर', cat_motors: 'मोटर और पंप', cat_trans: 'ट्रांसफार्मर और MV', cat_solar: 'सौर ऊर्जा', cat_panels: 'पैनल, अर्थिंग और लाइटिंग',
    br_schneider: 'श्नाइडर Schneider', br_siemens: 'सीमेंस SIEMENS', br_sewedy: 'El Sewedy', br_chint: 'चिंट CHINT', br_lovato: 'लोवाटो LOVATO', br_infra: 'इन्फ्रा INFRA', br_selet: 'सेलेट SELET',
    btn_close: 'बंद करें ✖', cat_modal_title: '📚 आधिकारिक तकनीकी कैटलॉग',
    cat_sch: '🟢 Schneider Electric कैटलॉग', cat_sie: '🔵 SIEMENS कैटलॉग', cat_abb: '🔴 ABB कैटलॉग', cat_sew: '🟠 El Sewedy कैटलॉग', cat_inf: '🟡 INFRA Srl सेंसर कैटलॉग', cat_sel: '🔷 SELET सेंसर कैटलॉग', cat_chi: '🟣 CHINT कैटलॉग', cat_lov: '🟢 LOVATO कैटलॉग',
    pnl_title: '⚡ इलेक्ट्रिकल पैनल बिल्डर', pnl_hp: 'मोटर पावर (HP):', pnl_br: 'पसंदीदा ब्रांड:', pnl_tp: 'स्टार्टर प्रकार:', opt_dol: 'डायरेक्ट ऑन-लाइन (DOL)', opt_sd: 'स्टार-डेल्टा (Star-Delta)', pnl_calc: 'पुर्जे और कीमत की गणना करें'
  }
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
    if (typeof window.Pi === 'undefined') {
      alert(curLang === 'ar' ? '⚠️ جاري تحميل اتصال Pi، انتظر ثانيتين واضغط مرة أخرى.' : '⚠️ Loading Pi SDK, wait 2 seconds and tap again.');
      return;
    }
    try { window.Pi.init({ version: "2.0" }); } catch (e) {}
    const auth = await window.Pi.authenticate(['username', 'payments'], function(p) {});
    if (auth && auth.user && auth.user.username) {
      openStoreView(auth.user.username);
    }
  } catch (e) {
    alert(curLang === 'ar' ? ('⚠️ تعذر الدخول: ' + (e.message || 'تأكد من فتح التطبيق داخل Pi Browser')) : ('⚠️ Login failed: ' + (e.message || 'Open inside Pi Browser')));
  }
}

function enterGuestMode() {
  if (!document.getElementById('agree-terms').checked) { document.getElementById('terms-warning').style.display = 'block'; return; }
  document.getElementById('terms-warning').style.display = 'none';
  openStoreView('');
}

function startLiveClock() {
  const storeDiv = document.getElementById('main-store');
  if (!storeDiv || document.getElementById('live-clock-bar')) return;
  const bar = document.createElement('div');
  bar.id = 'live-clock-bar';
  bar.style.cssText = 'background:linear-gradient(90deg, #090e1a, #131c31, #090e1a); border-bottom:1px solid rgba(245,158,11,0.35); padding:7px 12px; display:flex; justify-content:center; align-items:center; gap:10px; flex-wrap:wrap; font-size:12px;';

  const dateSpan = document.createElement('span');
  dateSpan.style.cssText = 'color:#e2e8f0; font-weight:600;';

  const timeSpan = document.createElement('span');
  timeSpan.style.cssText = 'background:#1e293b; color:#fbbf24; border:1px solid #d4af37; padding:2px 10px; border-radius:8px; font-family:monospace; font-size:13px; font-weight:bold; letter-spacing:1px; box-shadow:0 0 8px rgba(251,191,36,0.25);';

  bar.appendChild(dateSpan);
  bar.appendChild(timeSpan);
  storeDiv.insertBefore(bar, storeDiv.children[1]);

  function updateClock() {
    const now = new Date();
    const locale = (typeof curLang !== 'undefined' && curLang === 'ar') ? 'ar-EG' : 'en-GB';
    dateSpan.innerText = '📅 ' + now.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });
    timeSpan.innerText = '⏰ ' + now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  updateClock();
  setInterval(updateClock, 1000);
}

window.addEventListener('DOMContentLoaded', startLiveClock);
