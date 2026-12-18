function buildPanelCalc() {
  const isAr = (curLang === 'ar');
  const hp = parseFloat(document.getElementById('hp-input').value) || 10;
  const brand = document.getElementById('panel-brand').value;
  const type = document.getElementById('panel-type').value;
  const amp = Math.ceil(hp * 1.5);

  const stdBreakers = new Array(10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 400, 630);
  const stdContactors = new Array(9, 12, 18, 25, 32, 40, 50, 65, 80, 95, 115, 150, 185, 225, 265, 330, 400);
  const breaker = stdBreakers.find(a => a >= amp * 1.25) || Math.ceil(amp * 1.25);
  const contAmp = type === 'sd' ? Math.ceil(amp * 0.58) : amp;
  const contactor = stdContactors.find(a => a >= contAmp) || contAmp;

  const cableMm = amp <= 16 ? '2.5 mm²' : (amp <= 25 ? '4 mm²' : (amp <= 36 ? '6 mm²' : (amp <= 50 ? '10 mm²' : (amp <= 70 ? '16 mm²' : (amp <= 95 ? '25 mm²' : '35 mm²')))));
  const cableMeters = hp <= 15 ? 4 : (hp <= 50 ? 6 : 10);
  const size = hp <= 15 ? '40 × 30 × 20 cm' : (hp <= 50 ? '60 × 40 × 25 cm' : '80 × 60 × 30 cm');
  const busbarSpec = amp <= 63 ? '15 × 3 mm (100A)' : (amp <= 160 ? '20 × 5 mm (250A)' : '30 × 5 mm (400A)');

  const specsDB = {
    Schneider: { name: 'Schneider Electric', origin: isAr ? 'فرنسا / الاتحاد الأوروبي' : 'France / EU', mult: 1.5, brkModel: breaker <= 63 ? 'Acti9 iC60N-3P-' + breaker + 'A' : 'EasyPact CVS100B-3P-' + breaker + 'A', cntModel: 'TeSys D LC1D' + contactor + 'M7', ovlModel: 'TeSys LRD (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A)', ctrlBrk: 'Acti9 iC60N-1P-6A', timerModel: 'Zelio Time RE17RMMW', selModel: 'Harmony XB4BD33', pbOnModel: 'Harmony XB4BA31 (Green 1NO)', pbOffModel: 'Harmony XB4BA42 (Red 1NC)', lampModel: isAr ? 'XB4BVB4 (أحمر) + XB4BVB5 (أصفر) + XB4BVB3 (أخضر)' : 'XB4BVB4 (Red) + XB4BVB5 (Yellow) + XB4BVB3 (Green)', combBar: 'Acti9 Linergy FH 3P Comb Busbar' },
    SIEMENS: { name: 'SIEMENS', origin: isAr ? 'ألمانيا' : 'Germany', mult: 1.6, brkModel: breaker <= 63 ? 'SENTRON 5SL63-' + breaker + 'A' : 'SENTRON 3VA11-' + breaker + 'A', cntModel: 'SIRIUS 3RT202-' + contactor + 'A', ovlModel: 'SIRIUS 3RU21 (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A)', ctrlBrk: 'SENTRON 5SL6106-7', timerModel: 'SIRIUS 3RP2574', selModel: 'SIRIUS ACT 3SU1050-2BL60', pbOnModel: 'SIRIUS ACT 3SU1150-0AB40 (Green 1NO)', pbOffModel: 'SIRIUS ACT 3SU1150-0AB20 (Red 1NC)', lampModel: isAr ? '3SU1156-6AA20 (أحمر) + 3SU1156-6AA30 (أصفر) + 3SU1156-6AA40 (أخضر)' : '3SU1156-6AA20 (Red) + 3SU1156-6AA30 (Yellow) + 3SU1156-6AA40 (Green)', combBar: 'SENTRON 5ST37 3-Phase Pin Busbar' },
    LOVATO: { name: 'LOVATO Electric', origin: isAr ? 'إيطاليا' : 'Italy', mult: 1.3, brkModel: breaker <= 63 ? 'P1MB3PC' + breaker : 'SM3R-' + breaker + 'A', cntModel: 'BF' + contactor + '00A230', ovlModel: 'RF38 (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A)', ctrlBrk: 'P1MB1PC06', timerModel: 'TMST', selModel: '8LM2TS133', pbOnModel: '8LM2TB103 (Green 1NO)', pbOffModel: '8LM2TB104 (Red 1NC)', lampModel: isAr ? '8LM2TIL224 (أحمر) + 8LM2TIL225 (أصفر) + 8LM2TIL223 (أخضر)' : '8LM2TIL224 (Red) + 8LM2TIL225 (Yellow) + 8LM2TIL223 (Green)', combBar: 'P1MB 3-Pole Comb Busbar' },
    CHINT: { name: 'CHINT Electric', origin: isAr ? 'الصين - درجة أولى' : 'China - Grade A', mult: 0.9, brkModel: breaker <= 63 ? 'NXB-63 3P C' + breaker : 'NXM-125S ' + breaker + 'A', cntModel: 'NXC-' + contactor, ovlModel: 'NXR-25 (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A)', ctrlBrk: 'NXB-63 1P C6', timerModel: 'JSZ3A-Y', selModel: 'NP2-BD33', pbOnModel: 'NP2-BA31 (Green 1NO)', pbOffModel: 'NP2-BA42 (Red 1NC)', lampModel: isAr ? 'ND16-22DS/4-R (أحمر) + ND16-22DS/4-Y (أصفر) + ND16-22DS/4-G (أخضر)' : 'ND16-22DS/4-R (Red) + ND16-22DS/4-Y (Yellow) + ND16-22DS/4-G (Green)', combBar: 'CHINT 3P Insulated Comb Busbar' }
  };

  const bInfo = specsDB[brand];
  const uPcs = isAr ? 'عدد' : 'pcs';
  const uMtr = isAr ? 'متر' : 'm';

  const items = [
    { name: isAr ? 'قاطع رئيسي 3 فاز (3P)' : 'Main 3-Pole Circuit Breaker', model: bInfo.brkModel, tech: isAr ? 'تيار مقنن ' + breaker + 'A | سعة قطع 10kA/25kA | جهد عزل Ui 690V | IEC 60947-2' : 'Rated ' + breaker + 'A | 10kA/25kA | Ui 690V | IEC 60947-2', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round((breaker * 0.35 + 4) * bInfo.mult) },
    { name: isAr ? 'كونتاكتور قدرة رئيسي' : 'Main Power Contactor', model: bInfo.cntModel, tech: isAr ? 'سعة ' + contactor + 'A فئة AC-3 | ملف 220V AC | IEC 60947-4-1' : 'Rated ' + contactor + 'A AC-3 | Coil 220V AC | IEC 60947-4-1', brand: bInfo.name, origin: bInfo.origin, qty: type === 'sd' ? 3 : 1, unit: uPcs, price: Math.round((contactor * 0.3 + 3) * bInfo.mult) },
    { name: isAr ? 'أوفرلود حراري (Overload)' : 'Thermal Overload Relay', model: bInfo.ovlModel, tech: isAr ? 'مدى ضبط (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A) | Class 10A' : 'Range (' + Math.floor(amp*0.8) + '-' + Math.ceil(amp*1.1) + 'A) | Class 10A', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round((contactor * 0.2 + 2) * bInfo.mult) },
    { name: isAr ? 'قاطع حماية دائرة التحكم' : 'Control Breaker (1P)', model: bInfo.ctrlBrk, tech: isAr ? 'أحادي القطب 6A منحنى C' : 'Single Pole 6A C-Curve', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round(2 * bInfo.mult) },
    { name: isAr ? 'مفتاح سلكتور 3 أوضاع' : '3-Pos Selector Switch', model: bInfo.selModel, tech: isAr ? 'تحويل يدوي / إيقاف / أوتوماتيك (1-0-2) | IP65' : 'Man / Off / Auto (1-0-2) | IP65', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round(2 * bInfo.mult) },
    { name: isAr ? 'بوش بوتن تشغيل (أخضر ON)' : 'Start Push Button (Green)', model: bInfo.pbOnModel, tech: isAr ? 'مفتاح تشغيل أخضر (1NO) | IP65' : 'Green Start Button (1NO) | IP65', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round(1.5 * bInfo.mult) },
    { name: isAr ? 'بوش بوتن إيقاف (أحمر OFF)' : 'Stop Push Button (Red)', model: bInfo.pbOffModel, tech: isAr ? 'مفتاح إيقاف أحمر (1NC) | IP65' : 'Red Stop Button (1NC) | IP65', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round(1.5 * bInfo.mult) },
    { name: isAr ? 'لمبات بيان LED (3 ألوان)' : 'LED Pilot Lamps (3 Colors)', model: bInfo.lampModel, tech: isAr ? 'طقم 3 لمبات 220V AC (أحمر / أصفر / أخضر)' : 'Set of 3 Lamps 220V AC (Red / Yellow / Green)', brand: bInfo.name, origin: bInfo.origin, qty: 3, unit: uPcs, price: Math.round(1 * bInfo.mult) },
    { name: isAr ? 'بارات نحاس رئيسية + بارة مشط' : 'Main Copper + Comb Busbars', model: bInfo.combBar + ' + ' + busbarSpec, tech: isAr ? 'نحاس 99.9% مقطع ' + busbarSpec + ' + بارة مشط معزولة' : '99.9% Copper ' + busbarSpec + ' + Insulated Comb Busbar', brand: isAr ? bInfo.name + ' / نحاس معتمد' : bInfo.name + ' / Certified Copper', origin: isAr ? 'أوروبي / مصري' : 'EU / Egypt', qty: 1, unit: isAr ? 'طقم' : 'set', price: Math.round(5 * bInfo.mult) },
    { name: isAr ? 'روزتات تجميع على بارة أوميجا' : 'DIN-Rail Terminal Blocks', model: 'UK-2.5B / NSYTRV42 (35mm)', tech: isAr ? 'روزتات 2.5مم² و 4مم² تركب على بارة أوميجا DIN Rail 35mm' : '2.5mm² & 4mm² Terminals on 35mm DIN Rail', brand: isAr ? 'شنايدر / قياسي' : 'Schneider / Standard', origin: isAr ? 'فرنسا / الصين' : 'France / China', qty: 12, unit: uPcs, price: 0.3 },
    { name: isAr ? 'كابل باور نحاس مرن' : 'Copper Power Cable', model: 'El Sewedy NYAF ' + cableMm, tech: isAr ? 'نحاس مرن ' + cableMm + ' عزل PVC 450/750V' : 'Flexible Copper ' + cableMm + ' PVC 450/750V', brand: isAr ? 'السويدي' : 'El Sewedy', origin: isAr ? 'مصر' : 'Egypt', qty: cableMeters, unit: uMtr, price: Math.max(1, Math.round(amp * 0.05)) },
    { name: isAr ? 'سلك كنترول مرن 1.5 مم²' : 'Control Wire 1.5 mm²', model: 'El Sewedy NYAF 1.5mm²', tech: isAr ? 'سلك كنترول نحاس شعر 1.5 مم²' : 'Flexible Copper Control Wire 1.5 mm²', brand: isAr ? 'السويدي' : 'El Sewedy', origin: isAr ? 'مصر' : 'Egypt', qty: 15, unit: uMtr, price: 0.3 },
    { name: isAr ? 'لوحة صاج إلكتروستاتيك IP65' : 'IP65 Steel Panel', model: size, tech: isAr ? 'أبعاد ' + size + ' صاج 1.5مم دهان فرن + بلاتينة وبارة أوميجا' : size + ' 1.5mm Steel Electrostatic Coating + DIN Rail', brand: isAr ? 'تصنيع محلي قياسي' : 'Local Standard Mfg.', origin: isAr ? 'مصر' : 'Egypt', qty: 1, unit: uPcs, price: hp <= 15 ? 12 : (hp <= 50 ? 22 : 35) }
  ];

  if (type === 'sd') {
    items.splice(3, 0, { name: isAr ? 'تايمر ستار دلتا' : 'Star-Delta Timer', model: bInfo.timerModel, tech: isAr ? 'ضبط 0.1 إلى 30 ثانية | 220V AC' : '0.1 - 30s | 220V AC', brand: bInfo.name, origin: bInfo.origin, qty: 1, unit: uPcs, price: Math.round(6 * bInfo.mult) });
  }
 let grandTotal = 0;
  let shareLines = [isAr ? '⚡ مقايسة لوحة كهربائية (' + hp + ' حصان - ' + bInfo.name + '):\n' : '⚡ Electrical Panel BOM (' + hp + ' HP - ' + bInfo.name + '):\n'];
  const alignDir = isAr ? 'right' : 'left';

  const res = document.getElementById('panel-result');
  res.style.display = 'block';
  res.innerHTML = '';

  const printWrap = document.createElement('div');
  printWrap.id = 'printable-panel';

  const headerDiv = document.createElement('div');
  headerDiv.style.cssText = 'color:#f59e0b;font-weight:bold;margin-bottom:8px;';
  headerDiv.innerText = '📋 ' + (isAr ? 'مقايسة لوحة ' + hp + ' حصان' : hp + ' HP Panel BOM') + ' (' + bInfo.name + ')';
  printWrap.appendChild(headerDiv);

  const tbl = document.createElement('table');
  tbl.style.cssText = 'width:100%;border-collapse:collapse;font-size:13px;text-align:' + alignDir + ';';

  const thead = tbl.createTHead();
  const hRow = thead.insertRow();
  hRow.style.cssText = 'background:#1e293b;color:#f59e0b;';
  const headers = isAr ? ['البند والطراز', 'الماركة والصناعة', 'الكمية', 'سعر الوحدة', 'الإجمالي'] : ['Item & Model', 'Brand & Origin', 'Qty', 'Unit Price', 'Total'];
  headers.forEach((hText, idx) => {
    const th = document.createElement('th');
    th.style.padding = '8px 4px';
    if (idx >= 2) th.style.textAlign = 'center';
    th.innerText = hText;
    hRow.appendChild(th);
  });

  const tbody = tbl.createTBody();
  const specsListDiv = document.createElement('div');
  specsListDiv.id = 'printable-specs-only';
  const spTitle = document.createElement('h4');
  spTitle.style.cssText = 'color:#f59e0b;margin-top:0;';
  spTitle.innerText = isAr ? '📑 المواصفات الهندسية التفصيلية لجميع مكونات اللوحة:' : '📑 Detailed Technical Specifications of Panel Components:';
  specsListDiv.appendChild(spTitle);

  items.forEach((it, i) => {
    const sub = +(it.qty * it.price).toFixed(1);
    grandTotal += sub;
    shareLines.push((i + 1) + '. ' + it.name + ' (' + it.model + ') | ' + it.brand + ' - ' + it.origin + ' | ' + it.qty + ' ' + it.unit + ' | ' + sub + ' Pi');

    const tr = tbody.insertRow();
    tr.style.borderBottom = '1px solid #1e293b';

    const td1 = tr.insertCell();
    td1.style.padding = '8px 4px';
    const b1 = document.createElement('strong');
    b1.innerText = it.name;
    const br1 = document.createElement('br');
    const sp1 = document.createElement('span');
    sp1.style.cssText = 'color:#38bdf8;font-size:12px;';
    sp1.innerText = it.model;
    td1.appendChild(b1); td1.appendChild(br1); td1.appendChild(sp1);

    const td2 = tr.insertCell();
    td2.style.cssText = 'padding:8px 4px;font-size:12px;';
    td2.innerText = it.brand + ' (' + it.origin + ')';

    const td3 = tr.insertCell();
    td3.style.cssText = 'padding:8px 4px;text-align:center;';
    td3.innerText = it.qty + ' ' + it.unit;

    const td4 = tr.insertCell();
    td4.style.cssText = 'padding:8px 4px;text-align:center;';
    td4.innerText = it.price + ' Pi';

    const td5 = tr.insertCell();
    td5.style.cssText = 'padding:8px 4px;text-align:center;color:#f59e0b;font-weight:bold;';
    td5.innerText = sub + ' Pi';

    const spItem = document.createElement('div');
    spItem.style.cssText = 'padding:8px 0;border-bottom:1px solid #1e293b;';
    spItem.innerText = (i + 1) + '. ' + it.name + ' [' + it.model + '] — ' + it.tech + ' (' + it.brand + ' - ' + it.origin + ')';
    specsListDiv.appendChild(spItem);
  });

  grandTotal = +grandTotal.toFixed(1);
  shareLines.push(isAr ? '\n💰 الإجمالي الكلي: ' + grandTotal + ' Pi' : '\n💰 Grand Total: ' + grandTotal + ' Pi');
  window.lastPanelShareText = shareLines.join('\n');

  const scrollWrap = document.createElement('div');
  scrollWrap.style.overflowX = 'auto';
  scrollWrap.appendChild(tbl);
  printWrap.appendChild(scrollWrap);

  const totalDiv = document.createElement('div');
  totalDiv.style.cssText = 'margin-top:10px;padding:10px;background:#1e293b;border-radius:10px;display:flex;justify-content:space-between;';
  const tLbl = document.createElement('strong');
  tLbl.innerText = isAr ? 'الإجمالي الكلي:' : 'Grand Total:';
  const tVal = document.createElement('strong');
  tVal.style.cssText = 'color:#22c55e;font-size:18px;';
  tVal.innerText = grandTotal + ' Pi';
  totalDiv.appendChild(tLbl); totalDiv.appendChild(tVal);
  printWrap.appendChild(totalDiv);
  res.appendChild(printWrap);

  const specsBox = document.createElement('div');
  specsBox.style.cssText = 'display:none;margin-top:10px;padding:12px;background:#0b1120;border:1px solid #38bdf8;border-radius:10px;font-size:13px;line-height:1.8;';
  specsBox.appendChild(specsListDiv);

  const btnPrintSpecs = document.createElement('button');
  btnPrintSpecs.style.cssText = 'width:100%;margin-top:10px;background:#0284c7;color:#fff;border:none;padding:10px;border-radius:8px;font-weight:bold;cursor:pointer;';
  btnPrintSpecs.innerText = '🖨️ ' + (isAr ? 'طباعة المواصفات الفنية' : 'Print Technical Specifications');
  btnPrintSpecs.onclick = printTechSpecsOnly;
  specsBox.appendChild(btnPrintSpecs);

  const btnToggleSpecs = document.createElement('button');
  btnToggleSpecs.style.cssText = 'width:100%;margin-top:10px;background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;padding:11px;border-radius:10px;font-weight:bold;cursor:pointer;';
  btnToggleSpecs.innerText = '📋 ' + (isAr ? 'المواصفات الفنية الكاملة لكل مكونات اللوحة' : 'Full Technical Specifications of Components');
  btnToggleSpecs.onclick = () => { specsBox.style.display = specsBox.style.display === 'none' ? 'block' : 'none'; };

  res.appendChild(btnToggleSpecs);
  res.appendChild(specsBox);

  const btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;';

  const btnPrint = document.createElement('button');
  btnPrint.style.cssText = 'background:#0284c7;color:#fff;border:none;padding:11px;border-radius:10px;font-weight:bold;cursor:pointer;';
  btnPrint.innerText = '🖨️ ' + (isAr ? 'طباعة المقايسة' : 'Print BOM');
  btnPrint.onclick = printPanelQuote;

  const btnShare = document.createElement('button');
  btnShare.style.cssText = 'background:#16a34a;color:#fff;border:none;padding:11px;border-radius:10px;font-weight:bold;cursor:pointer;';
  btnShare.innerText = '📤 ' + (isAr ? 'مشاركة / نسخ' : 'Share / Copy');
  btnShare.onclick = sharePanelQuote;

  btnRow.appendChild(btnPrint); btnRow.appendChild(btnShare);
  res.appendChild(btnRow);
}

function printPanelQuote() {
  const dir = curLang === 'ar' ? 'rtl' : 'ltr';
  const align = curLang === 'ar' ? 'right' : 'left';
  const win = window.open('', '', 'width=850,height=650');
  const doc = win.document;
  doc.open();
  doc.write('<!DOCTYPE html><html><head><title>Magid Shop BOM</title></head><body></body></html>');
  doc.close();
  doc.documentElement.dir = dir;
  doc.body.style.cssText = 'font-family:Tahoma,sans-serif;padding:20px;';
  const st = doc.createElement('style');
  st.textContent = 'table{width:100%;border-collapse:collapse;}th,td{border:1px solid #ccc;padding:8px;text-align:' + align + ';}';
  doc.head.appendChild(st);
  const h2 = doc.createElement('h2');
  h2.innerText = '⚡ Magid Shop';
  doc.body.appendChild(h2);
  const div = doc.createElement('div');
  div.innerHTML = document.getElementById('printable-panel').innerHTML;
  doc.body.appendChild(div);
  win.print();
}

function printTechSpecsOnly() {
  const dir = curLang === 'ar' ? 'rtl' : 'ltr';
  const win = window.open('', '', 'width=850,height=650');
  const doc = win.document;
  doc.open();
  doc.write('<!DOCTYPE html><html><head><title>Technical Specs - Magid Shop</title></head><body></body></html>');
  doc.close();
  doc.documentElement.dir = dir;
  doc.body.style.cssText = 'font-family:Tahoma,sans-serif;padding:20px;line-height:1.8;';
  const h2 = doc.createElement('h2');
  h2.innerText = '⚡ Magid Shop - Technical Specifications';
  doc.body.appendChild(h2);
  const div = doc.createElement('div');
  div.innerHTML = document.getElementById('printable-specs-only').innerHTML;
  doc.body.appendChild(div);
  win.print();
}

function sharePanelQuote() {
  navigator.clipboard.writeText(window.lastPanelShareText || '');
  alert(curLang === 'ar' ? 'تم نسخ المقايسة والطرازات بالكامل!' : 'Panel BOM & Models copied to clipboard!');
} 
