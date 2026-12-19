/* ساخت کاتالوگ PDF متنی از products.js — بازرگانی پرهام (شیروی)
   اجرا: node scripts/make-catalog-pdf.js  →  catalog.pdf */
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const reshaper = require('arabic-persian-reshaper');
const bidi = require('bidi-js')();

// ── تبدیل متن فارسی به ترتیب بصری برای رسم LTR ──
function fa(text) {
  const shaped = reshaper.PersianShaper.convertArabic(String(text));
  return bidi.getReorderedString(shaped, bidi.getEmbeddingLevels(shaped));
}

// ── شکستن خط از سمت راست برای متن RTL ──
function wrapRtl(visual, font, size, width) {
  const words = visual.split(' ');
  const lines = [];
  let cur = '';
  for (let i = words.length - 1; i >= 0; i--) {
    const cand = cur ? words[i] + ' ' + cur : words[i];
    if (font.widthOfString(cand, { size }) <= width || !cur) {
      cur = cand;
    } else {
      lines.unshift(cur);
      cur = words[i];
    }
  }
  if (cur) lines.unshift(cur);
  return lines;
}

const src = fs.readFileSync(path.join(__dirname, '..', 'products.js'), 'utf8');
const { PRODUCTS, CATEGORIES } = new Function(src + '; return {PRODUCTS, CATEGORIES}')();

const FONTS = {
  regular: path.join(__dirname, '..', 'node_modules', 'vazirmatn', 'misc', 'Farsi-Digits', 'fonts', 'ttf', 'Vazirmatn-FD-Regular.ttf'),
  bold: path.join(__dirname, '..', 'node_modules', 'vazirmatn', 'misc', 'Farsi-Digits', 'fonts', 'ttf', 'Vazirmatn-FD-Bold.ttf'),
  black: path.join(__dirname, '..', 'node_modules', 'vazirmatn', 'misc', 'Farsi-Digits', 'fonts', 'ttf', 'Vazirmatn-FD-Black.ttf'),
};

const doc = new PDFDocument({ size: 'A4', margin: 42, bufferPages: true, info: {
  Title: 'کاتالوگ محصولات — بازرگانی پرهام (شیروی)',
  Author: 'بازرگانی پرهام (شیروی)',
} });
doc.registerFont('reg', FONTS.regular);
doc.registerFont('bold', FONTS.bold);
doc.registerFont('black', FONTS.black);
const out = fs.createWriteStream(path.join(__dirname, '..', 'catalog.pdf'));
doc.pipe(out);

const W = doc.page.width - 84; // عرض قابل استفاده
const R = doc.page.width - 42; // حاشیه راست

function line(visual, { size = 10, font = 'reg', color = '#2b2418', y = null, gap = 4 } = {}) {
  doc.font(font).fontSize(size).fillColor(color);
  const lines = wrapRtl(visual, doc, size, W);
  lines.forEach(l => doc.text(l, 42, y, { width: W, align: 'right', lineGap: 1 }));
  if (y !== null) doc.y = doc.y + gap;
}

function rule(gap = 8) {
  doc.moveDown(0.2);
  doc.moveTo(42, doc.y).lineTo(R, doc.y).lineWidth(0.6).strokeColor('#d9c58a').stroke();
  doc.moveDown(gap / 10);
}

// ── صفحهٔ اول: سربرگ ──
doc.rect(0, 0, doc.page.width, 120).fill('#191509');
doc.font('black').fontSize(24).fillColor('#e9c766');
doc.image(path.join(__dirname, '..', 'assets', 'site-qr.png'), 42, 19, { width: 82, height: 82, link: 'https://mshiravi433-ctrl.github.io/Parham/' });
doc.text(fa('کاتالوگ محصولات صنعتی وارداتی'), 140, 34, { width: W - 98, align: 'right' });
doc.font('bold').fontSize(13).fillColor('#f2ede2');
doc.text(fa('بازرگانی پرهام (شیروی)'), 140, 72, { width: W - 98, align: 'right' });
doc.font('reg').fontSize(9).fillColor('#cbb986');
doc.text(fa('واردات مستقیم • حداقل سفارش طبق محصول • قیمت‌گذاری دلاری'), 140, 94, { width: W - 98, align: 'right' });
doc.y = 150;

line(fa('تأمین محصولات صنعتی برای صنایع گوناگون — ابزار، ماشین‌آلات، رزین، پنل و تجهیزات'), { size: 10.5, font: 'bold', color: '#6b5310' });
rule(6);

line(fa('شرایط قیمت و ارسال'), { size: 12, font: 'bold', color: '#8a6a1f' });
line(fa('• قیمت‌ها بدون احتساب کارمزد و ارسال می‌باشد.'), { size: 9.5 });
line(fa('• ارسال تا درب فروشگاه: حمل دریایی ۷۰ تا ۱۲۰ روز / حمل زمینی ۴۵ تا ۶۰ روز.'), { size: 9.5 });
line(fa('• قیمت ارسال با توجه به ابعاد و وزن محصول متغیر است — لطفاً تماس بگیرید.'), { size: 9.5 });
rule(6);

line(fa('تماس و ثبت درخواست'), { size: 12, font: 'bold', color: '#8a6a1f' });
line(fa('واتساپ: ۰۹۳۹۸۳۸۱۰۶۱ — ایتا: eitaa.com/shiravi433 — تلفن: ۰۳۱۳۳۳۶۴۶۶۴۱'), { size: 9.5 });
line(fa('آدرس: اصفهان، خمینی شهر، میدان قدس، بلوار شهید بهشتی، کوچه علی محمدی، جنب شهرداری منطقه ۴'), { size: 9.5 });
line(fa('ثبت و پیگیری درخواست از طریق واتساپ یا ایتا — ۰۹۳۹۸۳۸۱۰۶۱'), { size: 9.5 });
rule(6);

// ── گروه‌بندی محصولات ──
const ORDER = [
  ['glove', 'دستکش صنعتی'], ['cutter', 'قیچی لوله'],
  ['tool', 'ابزار و تجهیزات'], ['plier', 'انبرها'], ['wrench', 'آچارها'], ['valve', 'شیرالات'],
  ['machine', 'دستگاه‌های صنعتی'], ['foam', 'فوم'], ['resin', 'رزین‌ها و ایزوگام'],
  ['panel', 'پنل‌های PVC'], ['filter', 'فیلترهای آب'], ['elevator', 'آسانسور'],
  ['kitchen', 'آشپزخانه'], ['hvac', 'گرمایش و سرمایش'], ['stone', 'صنعت سنگ و بتن'], ['auto', 'صنعت خودرو'],
];
const GROUP_TITLE = {
  glove: 'دستکش‌های صنعتی', cutter: 'قیچی لوله', tool: 'ابزارها — ابزار و تجهیزات', plier: 'ابزارها — انبرها',
  wrench: 'ابزارها — آچارها', valve: 'ابزارها — شیرالات', machine: 'دستگاه‌های صنعتی', foam: 'فوم', resin: 'رزین‌ها و ایزوگام',
  panel: 'پنل‌های PVC', filter: 'فیلترهای آب', elevator: 'آسانسور',
  kitchen: 'آشپزخانه', hvac: 'گرمایش و سرمایش', stone: 'صنعت سنگ و بتن', auto: 'صنعت خودرو',
};

function shortUnit(unit) {
  const m = String(unit).match(/قیمت (هر [^ (]+)/);
  return m ? m[1] : 'قیمت';
}

let n = 0;
ORDER.forEach(([cat, label]) => {
  const items = Object.entries(PRODUCTS).filter(([, p]) => p.cat === cat);
  if (!items.length) return;
  if (doc.y > doc.page.height - 150) doc.addPage();
  line(fa(GROUP_TITLE[cat] || label), { size: 13, font: 'black', color: '#6b5310', gap: 2 });
  rule(4);
  items.forEach(([id, p]) => {
    if (doc.y > doc.page.height - 80) doc.addPage();
    n++;
    line(fa(`${n}. ${p.fa}`), { size: 9.5, font: 'bold', color: '#221a06' });
    line(fa(`${p.price} ${shortUnit(p.unit)} • حداقل سفارش: ${p.moq} • کد ${id}`), { size: 8.5, color: '#7a6a48' });
    if (p.chips && p.chips.length) line(fa(p.chips.slice(0, 3).join(' • ')), { size: 8, color: '#9a8a64' });
    doc.moveDown(0.35);
    doc.moveTo(42, doc.y).lineTo(R, doc.y).lineWidth(0.3).strokeColor('#e8ddbc').stroke();
    doc.moveDown(0.45);
  });
  doc.moveDown(0.6);
});

// ── شماره صفحات ──
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i++) {
  doc.switchToPage(i);
  doc.font('reg').fontSize(8).fillColor('#a89a72');
  doc.text(fa(`بازرگانی پرهام (شیروی) — صفحهٔ ${i + 1} از ${range.count}`), 42, doc.page.height - 32, { width: W, align: 'center' });
}

doc.end();
out.on('finish', () => {
  const kb = (fs.statSync(path.join(__dirname, '..', 'catalog.pdf')).size / 1024).toFixed(0);
  console.log(`catalog.pdf created — ${kb} KB, ${range.count} pages, ${n} products`);
});
