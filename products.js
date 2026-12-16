/* ── کاتالوگ محصولات زرنگار ──
   برای افزودن محصول جدید، یک شمارهٔ جدید به این آبجکت اضافه کنید.
   cat: glove | cutter | plier | machine                                  */
const PRODUCTS = {

  /* ═══ دستکش‌های صنعتی ═══ */
  1: {
    cat: "glove", catLabel: "دستکش صنعتی",
    fa: "دستکش بافتنی نایلونی ضدآب و ضدسرد",
    en: "Nylon Knitted Gloves — Waterproof, Anti-slip, Cold Protection, Touchscreen-compatible",
    badge: "ضدآب و ضدسرد",
    price: "$1.00", unit: "قیمت هر جفت (سفارش ۲٬۰۰۰ جفت و بیشتر)",
    tiers: [["۲٬۰۰۰ جفت و بیشتر", "$1.00 / جفت"]],
    moq: "۲٬۰۰۰ جفت",
    chips: ["ضدآب", "ضدسرد", "ضد لغزش", "سازگار با صفحه لمسی", "بستن کشی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H9173f00d0a2740b8bcc86178289a43aen.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1355420f0b7f4143b94f7999fdabba2ei.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha79563a0384045b0b2c26f0e8d43f28cA.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "نایلون بافتنی"], ["برند", "ADTO"],
      ["کشور سازنده", "چین"], ["نوع بستن", "کشی (Pull On)"],
      ["محافظت در برابر", "سرما، لغزش و نفوذ آب"], ["قابلیت", "سازگار با صفحه لمسی"],
      ["کاربرد", "کار صنعتی، باغبانی و حفاظت دست"], ["حداقل سفارش", "۲٬۰۰۰ جفت"]
    ],
    desc: "دستکش بافتنی نایلونی با قابلیت <strong>ضدآب و محافظت در برابر سرما</strong>؛ مناسب کارهای صنعتی، باغبانی و استفادهٔ روزمره در محیط‌های مرطوب و سرد. کف ضد لغزش و سازگاری با صفحهٔ لمسی، این دستکش را به انتخابی کاربردی برای کارگران و تکنسین‌ها تبدیل کرده است.",
    supplier: "Changsha Xiangjia Metal Material Trading Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601986873850.html"
  },
  2: {
    cat: "glove", catLabel: "دستکش صنعتی",
    fa: "دستکش ضدبرش سطح ۵ با روکش فوم نیتریل",
    en: "CY EN388 Level 5 Cut Resistant Gloves — Nitrile Foam Coated HPPE Fiber, Level D",
    badge: "ضدبرش EN388",
    price: "$1.30", unit: "قیمت هر عدد (۳٬۰۰۰ تا ۱۱٬۹۹۹ عدد)",
    tiers: [["۳٬۰۰۰ – ۱۱٬۹۹۹ عدد", "$1.30 / عدد"], ["۱۲٬۰۰۰ – ۱۱۹٬۹۹۹ عدد", "$0.91 / عدد"], ["۱۲۰٬۰۰۰ عدد و بیشتر", "$0.89 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["ضدبرش سطح ۵ (Level D)", "ضداستاتیک", "سازگار با صفحه لمسی", "مچ بافتنی", "EN388"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Haa4a2c933c814aeaa1c765381d730c7bB.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0aac18af59e94a74a9d76a10ee5682c4T.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha3cc13ebe3524c5aba6ca74b06808b8ej.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "فوم نیتریل / الیاف HPPE (کولار و الیاف شیشه‌ای)"],
      ["سطح محافظت", "ضدبرش سطح ۵ — EN388 Level D"],
      ["بافت", "صاف (Smooth)"], ["نوع مچ", "بافتنی (Knit Wrist)"],
      ["کارکردها", "ضدبرش، سازگار با صفحه لمسی"],
      ["کاربرد", "فلزکاری، شیشه‌بری، کارهای عمومی صنعتی"],
      ["ضداستاتیک", "دارد"], ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "دستکش ایمنی <strong>ضدبرش سطح ۵ (EN388 Level D)</strong> با روکش فوم نیتریل و الیاف HPPE؛ مناسب کار با فلزات، شیشه و مواد برنده. روکش فوم نیتریل چسبندگی بالایی در محیط‌های روغنی و خشک ایجاد می‌کند و مچ بافتنی از نفوذ گرد و غبار جلوگیری می‌نماید.",
    supplier: "Qingdao Chuangying Safety Products Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601658360694.html"
  },
  3: {
    cat: "glove", catLabel: "دستکش صنعتی",
    fa: "دستکش ضدضربه و مقاوم در برابر شعله (نفت و گاز)",
    en: "Custom Flame Resistant Aramid Palm Oil and Gas Impact Gloves for Pipeline Work",
    badge: "ضدضربه و ضدشعله",
    price: "$5.90", unit: "قیمت هر جفت (۳٬۰۰۰ تا ۵٬۹۹۹ جفت)",
    tiers: [["۳٬۰۰۰ – ۵٬۹۹۹ جفت", "$5.90 / جفت"], ["۶٬۰۰۰ – ۱۱٬۹۹۹ جفت", "$5.70 / جفت"], ["۱۲٬۰۰۰ جفت و بیشتر", "$5.10 / جفت"]],
    moq: "۲٬۰۰۰ جفت",
    chips: ["مقاوم در برابر شعله", "ضدضربه", "ضد لغزش", "مچ ایمنی", "کف آرامید"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfc4d3d8271b94c2b8d8bb8fc81f92dfem.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9a9143301134472f83fef7faa9ecba1eO.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1668ce24960248278244352502312ce9U.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس کف", "آرامید با روکش PVC"],
      ["بافت", "با بافت (Textured)"],
      ["نوع مچ", "مچ ایمنی (Safety Cuff)"],
      ["کارکردها", "ضد لغزش، ضدضربه، ضد ارتعاش، بادوام"],
      ["کاربرد", "لوله‌کشی، صنایع نفت و گاز، عملیات خطوط لوله"],
      ["محافظت", "مقاوم در برابر شعله و ضربه"],
      ["کشور سازنده", "چین (شاندونگ)"], ["حداقل سفارش", "۲٬۰۰۰ جفت"]
    ],
    desc: "دستکش تخصصی <strong>ضدضربه و مقاوم در برابر شعله</strong> با کف آرامید؛ طراحی‌شده برای کار در صنایع نفت و گاز، عملیات خطوط لوله و محیط‌های پرخطر. محافظت TPR در برابر ضربه، مچ ایمنی بلند و کف با بافت، ایمنی و چسبندگی بالایی در کارهای سنگین فراهم می‌کند.",
    supplier: "Qingdao Blue Shield Protection Products Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601941059249.html"
  },
  4: {
    cat: "glove", catLabel: "دستکش صنعتی",
    fa: "دستکش چرمی ضدبرش گاوی سطح A7",
    en: "Durable Anticut Cowhide Split Leather Palm A7 Cut Resistant Work Gloves — Level 5",
    badge: "ضدبرش A7",
    price: "$3.14", unit: "قیمت هر جفت (۱۰۰ تا ۹۹۹ جفت)",
    tiers: [["۱۰۰ – ۹۹۹ جفت", "$3.14 / جفت"], ["۱٬۰۰۰ – ۱٬۹۹۹ جفت", "$2.98 / جفت"], ["۲٬۰۰۰ جفت و بیشتر", "$2.75 / جفت"]],
    moq: "۲٬۰۰۰ جفت",
    chips: ["ضدبرش A7 (سطح ۵)", "چرم گاوی", "بدون لاتکس", "ضد لغزش", "رنگ خاکستری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H6a12a748ed764f4db921fd83cd0d172dR.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8f479ac74b3a42e4a874a2ee66370a70x.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H19aaed4f8eaa4289b164a65dfa8e368br.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "چرم گاوی اسپلیت (Cow Split Leather)"],
      ["سطح محافظت", "ضدبرش A7 — سطح ۵"],
      ["برند", "HY GLOVE"], ["مدل", "HYC12"],
      ["رنگ", "خاکستری"], ["بدون لاتکس", "بله"],
      ["کارکردها", "ضد لغزش، ضدبرش"], ["حداقل سفارش", "۲٬۰۰۰ جفت"]
    ],
    desc: "دستکش چرمی <strong>ضدبرش سطح A7 (سطح ۵)</strong> با کف چرم گاوی اسپلیت؛ ترکیبی از دوام بالا و محافظت مکانیکی برای کارهای سنگین صنعتی. بدون لاتکس و مناسب افراد حساس به لاتکس؛ قابلیت سفارشی‌سازی لوگو و بسته‌بندی برای سفارش‌های عمده وجود دارد.",
    supplier: "Henan Huayi Glove Company Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1600409152307.html"
  },
  5: {
    cat: "glove", catLabel: "دستکش صنعتی",
    fa: "دستکش PVC سنگین ضدآب — لایروبی فاضلاب و تخلیه چاه",
    en: "PVC Coated Heavy Duty Safety Work Gloves — Waterproof, Anti-slip, Sewage & Drain Cleaning, Size L/XL",
    badge: "ویژه فاضلاب",
    price: "$2.60", unit: "قیمت هر جفت (۱۰ تا ۱۹۹ جفت)",
    tiers: [["۱۰ – ۱۹۹ جفت", "$2.60 / جفت"], ["۲۰۰ جفت و بیشتر", "$1.60 / جفت"]],
    moq: "۲٬۰۰۰ جفت",
    chips: ["ضدآب", "ضد لغزش", "روکش PVC", "ویژه فاضلاب", "سایز L و XL"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc6adc4888d004fe78b48cf3862ca58f3k.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfbef8d9838cd4206bddcaa24360d2509W.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf1779cb68d8b41ffbcdde5b41ab1afaaz.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس روکش", "PVC سنگین"],
      ["کارکردها", "ضدآب، ضد لغزش، محافظت سنگین"],
      ["کاربرد", "لایروبی فاضلاب، تخلیه چاه، پاک‌سازی، ساختمان"],
      ["سایزبندی", "L و XL"],
      ["کشور سازنده", "چین"], ["حداقل سفارش", "۲٬۰۰۰ جفت"]
    ],
    desc: "دستکش PVC سنگین <strong>ضدآب و ضد لغزش</strong>، طراحی‌شده به‌طور ویژه برای کار در محیط‌های آلوده و مرطوب؛ ایده‌آل برای <strong>لایروبی فاضلاب، تخلیهٔ چاه، پاک‌سازی خطوط فاضلاب و پروژه‌های آب و فاضلاب خانگی</strong>. روکش PVC ضخیم از دست در برابر رطوبت، مواد شیمیایی رقیق و سایش محافظت می‌کند.",
    supplier: "WISEStone Import and Export Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601912654424.html"
  },

  /* ═══ قیچی لوله ═══ */
  6: {
    cat: "cutter", catLabel: "قیچی لوله",
    fa: "قیچی لوله پلاستیکی PPR و PVC — سایز ۴۲ میلی‌متر",
    en: "42mm Plastic PPR PVC Pipe Tube Cutter",
    badge: "سایز ۴۲ میلی‌متر",
    price: "$1.50", unit: "قیمت هر عدد (۱۰۰ تا ۹۹۹ عدد)",
    tiers: [["۱۰۰ – ۹۹۹ عدد", "$1.50 / عدد"], ["۱٬۰۰۰ عدد و بیشتر", "$1.00 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["برش لوله PPR", "برش لوله PVC", "صنعتی و خانگی", "گارانتی ۱ ساله", "OEM/ODM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Haf490a875651471d8ebe2ccd057ce7f14.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb8753b0712634c3eaa15224f5950f1beu.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He029a3441c174e5aa097d506f5ce7aa64.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "HANBON"], ["مدل", "23020"],
      ["کلاس", "صنعتی و DIY"],
      ["گارانتی", "۱ سال"],
      ["پشتیبانی سفارشی", "OEM, ODM"],
      ["کشور سازنده", "چین (شاندونگ)"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "قیچی لوله‌بر پلاستیکی حرفه‌ای برای برش دقیق و تمیز <strong>لوله‌های PPR و PVC تا سایز ۴۲ میلی‌متر</strong>. با طراحی ارگونومیک و تیغهٔ تیز، مناسب لوله‌کش‌ها، تکنسین‌های تأسیسات و مصارف خانگی. قابلیت سفارشی‌سازی لوگو و بسته‌بندی برای سفارش‌های عمده.",
    supplier: "Shandong Hanbang Tools Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601471207585.html"
  },
  7: {
    cat: "cutter", catLabel: "قیچی لوله",
    fa: "قیچی لوله آهنی زنجیری ۱۴ چرخ — بازه ۱۵ تا ۸۵ میلی‌متر",
    en: "14-Wheel Chain-Type Exhaust Pipe Cutter Pliers, 15-85mm Tailpipe Cutting Tool for Auto Muffler Repair",
    badge: "قیچی لوله آهنی",
    price: "$8.50", unit: "قیمت هر دستگاه (۵۰۴ تا ۱٬۰۰۷ دستگاه)",
    tiers: [["۵۰۴ – ۱٬۰۰۷ دستگاه", "$8.50"], ["۱٬۰۰۸ – ۴٬۹۹۹ دستگاه", "$7.90"], ["۵٬۰۰۰ دستگاه و بیشتر", "$6.76"]],
    moq: "۲٬۰۰۰ دستگاه",
    chips: ["زنجیر ۱۴ چرخ", "بازه ۱۵-۸۵ میلی‌متر", "برش لوله فلزی", "تعمیر اگزوز", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8ebddbb97ea74cd3805e5922bebfde48H.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He213ad877a2349a7b0460875ab1cc359m.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8779f627e738428b88151716cb850b8d6.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "FENGJIE"], ["مدل", "FJ05-085"],
      ["کلاس", "صنعتی و DIY"],
      ["گارانتی", "۱ سال"],
      ["پشتیبانی سفارشی", "OBM, ODM, OEM"],
      ["کاربرد", "برش لوله‌های اگزوز و لوله‌های فلزی ۱۵ تا ۸۵ میلی‌متر"],
      ["حداقل سفارش", "۲٬۰۰۰ دستگاه"]
    ],
    desc: "قیچی لوله‌بر <strong>زنجیری ۱۴ چرخ</strong> برای برش لوله‌های فلزی و اگزوز در بازهٔ <strong>۱۵ تا ۸۵ میلی‌متر</strong>. با مکانیزم زنجیری و چرخ‌های برش پرقدرت، ابزاری استاندارد برای تعمیرگاه‌های خودرو، مجتمع‌های صنعتی و کارهای لوله‌کشی فلزی.",
    supplier: "Ningbo Yinzhou Fengjie Tools Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601236025646.html"
  },

  /* ═══ انبرها و ابزار دستی ═══ */
  8: {
    cat: "plier", catLabel: "انبرها",
    fa: "سری قیچی لوله PVC برای لوله‌کشی",
    en: "Hand Tools Plumbing PVC Pipe Cutter Series",
    badge: "سری کامل",
    price: "$1.90", unit: "قیمت هر عدد (۱٬۲۰۰ تا ۱٬۹۹۹ عدد)",
    tiers: [["۱٬۲۰۰ – ۱٬۹۹۹ عدد", "$1.90 / عدد"], ["۲٬۰۰۰ عدد و بیشتر", "$1.60 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["برش لوله PVC", "کلاس صنعتی", "OEM", "سری چندسایزه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4a9715ae8d104cd9bbe9c6feddd9997fW.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha9f7b13ee8d54988b00ce9b938c37dd88.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H304ffe45a2354ab0a4af2a10ad5b9b5dU.jpg_960x960q80.jpg"
    ],
    specs: [
      ["مدل", "DR-5502006"],
      ["کلاس", "صنعتی"],
      ["پشتیبانی سفارشی", "OEM"],
      ["کاربرد", "برش سریع لوله‌های PVC در لوله‌کشی"],
      ["کشور سازنده", "چین (نینگبو)"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "سری کامل <strong>قیچی لوله‌بر PVC</strong> برای لوله‌کش‌ها و تکنسین‌های تأسیسات؛ برش سریع، تمیز و بدون پلیسه در سایزهای مختلف. طراحی سبک و مقاوم با قابلیت سفارشی‌سازی لوگو و بسته‌بندی.",
    supplier: "Ningbo Dongrun Imp & Exp Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1600067087451.html"
  },
  9: {
    cat: "plier", catLabel: "انبرها",
    fa: "آچار قابل‌تنظیم صنعتی فولاد کربنی — ۱۰۰۰ پوند-اینچ",
    en: "Industrial Carbon Steel Adjustable Wrench Universal Clamp Tool 1000 Lb-in",
    badge: "فولاد کربنی",
    price: "$1.44", unit: "قیمت هر عدد (۱٬۰۰۰ عدد)",
    tiers: [["۱٬۰۰۰ عدد", "$1.44 / عدد"], ["۱٬۰۰۱ – ۲٬۰۰۰ عدد", "$1.38 / عدد"], ["۲٬۰۰۱ عدد و بیشتر", "$1.31 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["گشتاور ۱۰۰۰ پوند-اینچ", "فولاد کربنی ۴۵#", "فک ۱.۵ تا ۳ اینچ", "صنعتی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H7072715578394828a62ddc223edea92d3.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd3b0c6d74a5f488f82b3cbbdc3a3c55ei.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He38197d7914440dbafe1913470c81e2cB.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "فولاد کربنی ۴۵#"],
      ["حداکثر گشتاور", "۱۰۰۰ پوند-اینچ (1000 lb-in)"],
      ["ضخامت", "1/4 اینچ"],
      ["ظرفیت فک", "۱.۵ تا ۳ اینچ"],
      ["گارانتی", "۱ ماه"], ["مدل", "DR-9901006"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "آچار قابل‌تنظیم صنعتی از جنس <strong>فولاد کربنی ۴۵#</strong> با حداکثر گشتاور ۱۰۰۰ پوند-اینچ؛ مقاوم و بادوام برای باز و بستن پیچ‌های سنگین در تعمیرات صنعتی و خودرویی. فک باز ۱.۵ تا ۳ اینچ پوشش کاملی از سایزهای رایج فراهم می‌کند.",
    supplier: "Ningbo Dongrun Imp & Exp Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1600208696804.html"
  },
  10: {
    cat: "plier", catLabel: "انبرها",
    fa: "ست ابزار دستی DONGRUN با جعبه سخت — آچار جغجغه‌ای",
    en: "DONGRUN DR-5801002 Manual Hand Tool Set with Ratchet Wrenches Hard Case for Home Hardware",
    badge: "ست کامل",
    price: "$32", unit: "قیمت هر ست (۵۰۰ تا ۹۹۹ ست)",
    tiers: [["۵۰۰ – ۹۹۹ ست", "$32 / ست"], ["۱٬۰۰۰ ست و بیشتر", "$29 / ست"]],
    moq: "۲٬۰۰۰ ست",
    chips: ["جعبه سخت", "آچار جغجغه‌ای", "منزل و صنعت", "OEM/ODM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb81493feb84e427f976f86c471e46a5d0.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H37e6910a9164436898150d972707c724J.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H116957663a1040019508c25dba73af48e.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "DONGRUN"], ["مدل", "DR-5801002"],
      ["رنگ", "مشکی"],
      ["بسته‌بندی", "جعبه سخت (Hard Case)"],
      ["گارانتی", "۱ ماه"],
      ["پشتیبانی سفارشی", "OEM, ODM"],
      ["حداقل سفارش", "۲٬۰۰۰ ست"]
    ],
    desc: "ست کامل ابزار دستی <strong>DONGRUN</strong> در جعبهٔ سخت مقاوم؛ شامل آچارهای جغجغه‌ای و ابزارهای پرکاربرد برای مصارف خانگی، تعمیرات و کارگاه‌ها. مناسب فروشگاه‌های ابزار و پروژه‌های عمده.",
    supplier: "Ningbo Dongrun Imp & Exp Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1600066379084.html"
  },
  11: {
    cat: "plier", catLabel: "انبرها",
    fa: "ست سوکت و آچار جغجغه‌ای ۴۶ تکه — درایو ۱/۴ اینچ",
    en: "Dongrun 46-Piece 1/4-Inch Drive Steel Socket Ratchet Wrench Set with Hard Case",
    badge: "۴۶ تکه",
    price: "$7.18", unit: "قیمت هر ست",
    tiers: [["۵۰۰ ست و بیشتر", "$7.18 / ست"]],
    moq: "۲٬۰۰۰ ست",
    chips: ["۴۶ تکه", "درایو ۱/۴ اینچ", "جعبه سخت", "تعمیرات خودرو"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha57311caf5bd4feb855b6f6003ba0c37x.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8a218404cdcf462f9b60d27fdd18daa8t.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H66b248b81dfa4bdd825e633e959f8bbf3.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "Dongrun"], ["مدل", "DR46"],
      ["تعداد قطعات", "۴۶ تکه"],
      ["درایو", "۱/۴ اینچ"],
      ["بسته‌بندی", "جعبه سخت (Hard Case)"],
      ["پشتیبانی سفارشی", "OEM, ODM"],
      ["حداقل سفارش", "۲٬۰۰۰ ست"]
    ],
    desc: "ست ۴۶ تکه‌ای سوکت و آچار جغجغه‌ای با درایو <strong>۱/۴ اینچ</strong> و جعبهٔ سخت؛ مناسب تعمیرات خودرو، دوچرخه و کارهای دقیق صنعتی. چیدمان منظم قطعات در جعبه، دسترسی سریع را ممکن می‌سازد.",
    supplier: "Ningbo Dongrun Imp & Exp Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601856167596.html"
  },
  12: {
    cat: "plier", catLabel: "انبرها",
    fa: "جعبه ابزار سنگین تعمیرات خودرو — آچار و سوکت",
    en: "Wholesale Portable Heavy Duty Car Repair Tool Box Hardware Tools Wrench Long Socket Wrench Set",
    badge: "سنگین",
    price: "$32.30", unit: "قیمت هر ست (۵۰۰ تا ۹۹۹ ست)",
    tiers: [["۵۰۰ – ۹۹۹ ست", "$32.30 / ست"], ["۱٬۰۰۰ – ۱٬۹۹۹ ست", "$31 / ست"], ["۲٬۰۰۰ ست و بیشتر", "$29.36 / ست"]],
    moq: "۲٬۰۰۰ ست",
    chips: ["جعبه سخت", "آچار ترکیبی", "میل‌سوکت", "اتصال یونیورسال", "سوکت شمع"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcd0427c5bd254b4397ced5c1ac042ce3w.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H16ac4f5a05954ff8a1c81ad38a118e2aN.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hda3f235f3b1645889af3e70c72b210bc3.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "DONGRUN"],
      ["اقلام شامل", "آچار ترکیبی، میل‌سوکت، اتصال یونیورسال، سوکت شمع، میلغزان"],
      ["بسته‌بندی", "جعبه سخت (Hard Case)"],
      ["گارانتی", "۱ ماه"],
      ["کشور سازنده", "چین (ژجیانگ)"],
      ["حداقل سفارش", "۲٬۰۰۰ ست"]
    ],
    desc: "جعبه ابزار <strong>سنگین تعمیرات خودرو</strong> با مجموعه کامل آچار و سوکت؛ شامل آچارهای ترکیبی، میل‌سوکت، اتصال یونیورسال و سوکت شمع در جعبهٔ سخت حمل‌پذیر. انتخابی حرفه‌ای برای تعمیرگاه‌ها و فروشگاه‌های ابزار.",
    supplier: "Ningbo Dongrun Imp & Exp Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601725901279.html"
  },

  /* ═══ دستگاه‌های صنعتی ═══ */
  13: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه برش لوله لیزری فیبری CNC — ۲ تا ۳ کیلووات",
    en: "Automatic Fiber Laser Tube Cutting Machine 2kw 3kw CNC Pipe Cutter for Stainless Steel Carbon Steel Round Square Tube 6m Length",
    badge: "CNC",
    price: "از $4,600", unit: "قیمت هر دستگاه (بسته به توان لیزر: $4,600 تا $23,000)",
    tiers: [["هر دستگاه", "$4,600 – $23,000"]],
    moq: "۱ دستگاه",
    chips: ["لیزر فیبری", "کنترل CNC", "توان ۱.۵ تا ۶ کیلووات", "برش ۰-۲۰ میلی‌متر", "لوله و پروفیل ۶ متری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H395efcf464f34af48aee435d0ef170feC.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7eb82323a2e54b8e818aea00ce218635I.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H00b7a1f734bb479c939508d8eed168357.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع لیزر", "فیزر فیبری (Fiber Laser)"],
      ["کنترل CNC", "دارد"],
      ["توان لیزر", "1500 / 2000 / 3000 / 6000 وات"],
      ["ضخامت برش", "۰ تا ۲۰ میلی‌متر"],
      ["مواد قابل برش", "فلزات — لوله و پروفیل گرد و مربعی"],
      ["حداکثر طول", "۶ متر"],
      ["گواهی", "RoHS"], ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه برش <strong>لیزر فیبری CNC</strong> برای برش اتوماتیک لوله و پروفیل‌های فلزی (استیل، فولاد کربنی) در اشکال گرد و مربعی تا طول ۶ متر. توان‌های ۱.۵ تا ۶ کیلووات متناسب با نیاز خط تولید قابل انتخاب است.",
    supplier: "Jinan AccTek Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601912744863.html"
  },
  14: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه برش لوله لیزری CNC اقتصادی GOLDMARK",
    en: "GOLDMARK Economical Simple Fiber Laser Tube Cutter CNC Laser Pipe Cutting Machine",
    badge: "اقتصادی",
    price: "$10,500", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$10,500"]],
    moq: "۱ دستگاه",
    chips: ["لیزر فیبری", "کنترل CNC", "برش ۰-۳۰ میلی‌متر", "سیستم کنترل Weihong", "استاندارد اتحادیه اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfab7f5ba8a6b41759f43477910114194P.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H05574715036c4769abd32659d22f05ffg.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9c36a6e64385409b9ea56f602d8a4646e.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع لیزر", "فیبری (Fiber Laser)"],
      ["کنترل CNC", "دارد"],
      ["ضخامت برش", "۰ تا ۳۰ میلی‌متر"],
      ["مواد قابل برش", "آلومینیوم، استیل، فولاد"],
      ["محصول قابل پردازش", "لوله"],
      ["سیستم کنترل", "Weihong"],
      ["گواهی", "مطابق استانداردهای اتحادیه اروپا"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه برش لوله لیزری <strong>اقتصادی GOLDMARK</strong> با سیستم کنترل CNC ویهانگ؛ راه‌حلی به‌صرفه برای برش دقیق لوله‌های آلومینیومی، استیل و فولادی تا ضخامت ۳۰ میلی‌متر. مناسب کارگاه‌ها و خطوط تولید کوچک و متوسط.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1602003143023.html"
  },
  15: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه جوش و برش لیزری دستی GOLDMARK — ۶ محور",
    en: "GOLDMARK CNC Fiber Laser Cutting Machine Welding Handheld Fiber Laser Welding and Cutting Machine",
    badge: "۶ محور",
    price: "$4,900", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$4,900"]],
    moq: "۱ دستگاه",
    chips: ["توان ۳۰۰۰ وات", "۶ محور", "دقت ±۰.۰۵ میلی‌متر", "جوش مداوم", "جوش و برش"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc93770b2b80a4b3ab46f6db19af968aeK.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H21e8548c2aaa49fd914ee936d1641b70v.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H82645f8ffca14547807fb8602591f78aj.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع لیزر", "فیبری (Fiber Laser)"],
      ["توان خروجی", "۳۰۰۰ وات"],
      ["سرعت جوش", "۱۰ تا ۳۰ میلی‌متر بر ثانیه"],
      ["حالت جوش", "مداوم (Continuous)"],
      ["تعداد محورها", "۶ محور"],
      ["دقت تکرارپذیری", "±۰.۰۵ میلی‌متر"],
      ["مواد", "استیل، آلومینیوم، فولاد کربنی، مس، برنج"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه <strong>جوش و برش لیزری دستی GOLDMARK</strong> با ۶ محور حرکتی و دقت تکرارپذیری ±۰.۰۵ میلی‌متر؛ مناسب جوشکاری و برش دقیق قطعات فلزی پیچیده. کاربری آسان و عملکرد پایدار در خطوط تولید.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601574582897.html"
  },
  16: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه خمکاری CNC ورق فلز GOLDMARK",
    en: "GOLDMARK CNC Rolling Bending Machine Iron Bending Machine Hand Metal Sticker Bending Machine",
    badge: "خمکاری",
    price: "$5,999", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$5,999"]],
    moq: "۱ دستگاه",
    chips: ["خمکاری ورق", "نوع همگام‌ساز", "میز ۱۶۰۰ تا ۶۰۰۰ میلی‌متر", "گارانتی ۲ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hdca63a9a53954b82b92da1f32401a70a0.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2dcf6a3b45034e3989be7e97e9dddf11T.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H79747c366d7c45f7a76c9a05cfd37793f.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "GOLDMARK"],
      ["نوع دستگاه", "همگام‌ساز (Synchronized)"],
      ["مواد قابل پردازش", "برنج، مس، استیل، فولاد کربنی، آلومینیوم"],
      ["طول میز کار", "۱۶۰۰ تا ۶۰۰۰ میلی‌متر"],
      ["گارانتی", "۲ سال"],
      ["کشور سازنده", "چین (شاندونگ)"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه <strong>خمکاری CNC ورق فلز</strong> از نوع همگام‌ساز؛ مناسب خمکاری دقیق ورق‌های فلزی در طول‌های ۱.۶ تا ۶ متر. با گارانتی ۲ ساله و سازگاری با انواع فلزات رایج در صنعت.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601579236442.html"
  },
  17: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه سه‌کاره لیزری دستی — جوش، برش، پاک‌سازی",
    en: "Multifunctional Handheld Welding Cutting Cleaning 2000w Fiber Laser Source Metal",
    badge: "سه‌کاره",
    price: "$3,999", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$3,999"]],
    moq: "۱ دستگاه",
    chips: ["جوش، برش، پاک‌سازی", "توان ۱۲۰۰/۱۵۰۰/۲۰۰۰ وات", "گارانتی ۳ ساله", "لیزر فیبری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc838be7831964ba9bf883080cf9085adK.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hbb81ec40265748e49fb509b2f697f1c0n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hee9c003a043b4db0ac0265ef0f2896f2C.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع لیزر", "فیبری (Fiber Laser)"],
      ["توان خروجی", "۱۲۰۰ / ۱۵۰۰ / ۲۰۰۰ وات"],
      ["حالت کار", "مداوم (Continuous)"],
      ["کارکردها", "جوشکاری، برش، پاک‌سازی"],
      ["مواد", "فولاد، آلومینیوم، برنج، فولاد کربنی، مس، فلزات"],
      ["گارانتی", "۳ سال"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه لیزری <strong>چندکارهٔ دستی</strong> با سه کارکرد جوشکاری، برش و پاک‌سازی (زدودن زنگ‌زدگی و رنگ) در یک دستگاه؛ با توان‌های ۱۲۰۰ تا ۲۰۰۰ وات و گارانتی ۳ ساله. صرفه‌جویی بالا در هزینه و فضای کارگاه.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601297339964.html"
  },
  18: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "پرس بریک هیدرولیک CNC صنعتی GOLDMARK",
    en: "GOLDMARK High-Performance CNC Electro-Hydraulic Press Brake Industrial CNC Bending Machine",
    badge: "پرس بریک",
    price: "از $7,999", unit: "قیمت هر دستگاه (بسته به پیکربندی: $7,999 تا $12,999)",
    tiers: [["هر دستگاه", "$7,999 – $12,999"]],
    moq: "۱ دستگاه",
    chips: ["همگام‌ساز", "کورس سنبه ۲۰۰ میلی‌متر", "میز کار ۳۲۰۰ میلی‌متر", "گارانتی ۲ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha1a70c5f362d48efad646006bd24640dQ.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hecffe2aac6c34b679ab5d0279a81fd78a.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H190e7cf4685745ce96447aa007829fe4i.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع دستگاه", "همگام‌ساز (Synchronized)"],
      ["مواد قابل پردازش", "برنج، مس، استیل، فولاد کربنی، آلومینیوم"],
      ["کورس سنبه (Slider Stroke)", "۲۰۰ میلی‌متر"],
      ["عمق گلوگاه (Throat Depth)", "۳۱۰ میلی‌متر"],
      ["عرض میز کار", "۳۲۰۰ میلی‌متر"],
      ["گارانتی", "۲ سال"],
      ["گواهی", "مطابق استانداردهای اتحادیه اروپا"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "پرس بریک <strong>هیدرولیک الکترونیکی CNC</strong> با کارایی بالا برای خمکاری ورق‌های گالوانیزه و فلزی؛ مجهز به سیستم همگام‌ساز، میز کار ۳.۲ متری و عمق گلوگاه ۳۱۰ میلی‌متر. با گارانتی ۲ ساله.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1602013890873.html"
  },
  19: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه جوش لیزری فیبری GOLDMARK — ۱۰۰۰ تا ۲۰۰۰ وات",
    en: "Goldmark Laser 1000W 1500W 2000W Fiber Laser Optic Welder Laser Welding Machine for Metal",
    badge: "جوش لیزری",
    price: "$5,880", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$5,880"]],
    moq: "۱ دستگاه",
    chips: ["توان ۱۰۰۰/۱۵۰۰/۲۰۰۰ وات", "سیستم کنترل Qilin", "کاربری آسان", "لیزر فیبری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H865356ddf5e14c2092ead4ff20f9b357c.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc63cd37f97314918b4f6fa24ccc5ad65E.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hab277ff6fa6c420189a98513a469a9d9V.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع لیزر", "فیبری (Fiber Laser)"],
      ["توان خروجی", "۲۰۰۰ وات (قابل انتخاب ۱۰۰۰/۱۵۰۰/۲۰۰۰)"],
      ["حالت جوش", "مداوم (Continuous)"],
      ["سیستم کنترل", "Qilin"],
      ["مواد", "فولاد کربنی، فلزات، استیل"],
      ["نقطهٔ قوت", "کاربری آسان"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه <strong>جوش لیزری فیبری GOLDMARK</strong> با توان‌های ۱۰۰۰ تا ۲۰۰۰ وات و سیستم کنترل Qilin؛ جوشکاری تمیز و دقیق فلزات با کاربری آسان. مناسب صنایع فلزکاری، ساخت قطعات و تعمیرات صنعتی.",
    supplier: "Jinan Gold Mark CNC Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1600487325933.html"
  },
  20: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "دستگاه برش لوله پلاستیکی نیمه‌اتوماتیک — نازل عطر و لوسیون",
    en: "VANJIA Plastic Pipe Tube Cutting Machine Perfume Sprayer Pump Cutter V Shape Lotion Spray Dip Tube",
    badge: "نیمه‌اتوماتیک",
    price: "$290.89", unit: "قیمت هر دستگاه (۱ تا ۲ دستگاه)",
    tiers: [["۱ – ۲ دستگاه", "$290.89"], ["۳ – ۴ دستگاه", "$285.50"], ["۵ دستگاه و بیشتر", "$280.55"]],
    moq: "۱ دستگاه",
    chips: ["نیمه‌اتوماتیک", "پنوماتیک", "استیل ۳۰۴", "برش لوله غوطه‌ور", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hca6bd2041c9747ee8e2eb5f9e166418aD.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3eb794876ce546dd9f965d1cd57d89a2L.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hbe933f30f6c5474ca5460fdae23bd7241.png_960x960q80.jpg"
    ],
    specs: [
      ["درجهٔ اتوماسیون", "نیمه‌اتوماتیک"],
      ["نوع محرک", "پنوماتیک"],
      ["جنس بدنه", "استیل ۳۰۴"],
      ["قطعهٔ اصلی", "موتور"],
      ["گارانتی", "۱ سال"],
      ["کاربرد", "کالاهای مصرفی، ماشین‌آلات و مواد شیمیایی"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه برش <strong>لوله‌های پلاستیکی غوطه‌ور</strong> (Dip Tube) برای صنایع عطر، لوسیون و اسپری؛ نیمه‌اتوماتیک با محرک پنوماتیک و بدنهٔ استیل ۳۰۴. بخش قابل تنظیم، سازگاری با انواع بطری را ممکن می‌سازد.",
    supplier: "Guangzhou Vanjia Machinery Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601272454082.html"
  },
  21: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "خط تولید لوله جوش لیزری استیل — راه‌اندازی کامل",
    en: "Ushine Stainless Steel Laser Welding Pipe Production Line Energy Saving Turnkey Solution CE Certified",
    badge: "خط تولید",
    price: "$29,500", unit: "قیمت هر خط (۱ تا ۲ خط)",
    tiers: [["۱ – ۲ خط", "$29,500"], ["۳ خط و بیشتر", "$29,000"]],
    moq: "۱ خط",
    chips: ["جوش لیزری", "لوله استیل", "صرفه‌جویی انرژی", "گواهی CE", "راه‌اندازی Turnkey"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H1d95a4e2cb754bd18e533662fb8e0f05g.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb924ff5c119f4f2db39b825ff5fe9e37F.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdfc7fb0b53994ffc861d48ba08bd7399D.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "خط تولید لوله (Pipe Production Line)"],
      ["شکل لوله", "گرد و مربعی"],
      ["جنس لوله", "استیل"],
      ["قطعات اصلی", "PLC، موتور، بلبرینگ، دنده"],
      ["گواهی", "CE"],
      ["بازرسی", "فیلم بازرسی خروجی ارائه می‌شود"],
      ["حداقل سفارش", "۱ خط"]
    ],
    desc: "خط تولید <strong>جوش لیزری لولهٔ استیل</strong> با راه‌حل کلید در دست (Turnkey)، صرفه‌جویی بالای انرژی و گواهی CE؛ مناسب تولید لوله‌های گرد و مربعی استیل. تحویل، نصب و راه‌اندازی کامل توسط تأمین‌کننده انجام می‌شود.",
    supplier: "Foshan Ushine Metal Co. Ltd",
    ship: "حمل و تحویل طبق توافق با مشتری",
    url: "https://www.alibaba.com/product-detail/subject_1601914130335.html"
  },
  22: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "خط تولید لوله استیل ۳ اینچ — دست‌نرده و نرده",
    en: "High Productivity 3 Inch Pipe Handrails Tube Making Machine Production Line Stainless Steel Pipe Mill",
    badge: "پرظرفیت",
    price: "$21,000", unit: "قیمت هر خط (۱ تا ۲ خط)",
    tiers: [["۱ – ۲ خط", "$21,000"], ["۳ – ۴ خط", "$20,800"], ["۵ خط و بیشتر", "$20,300"]],
    moq: "۱ خط",
    chips: ["لوله استیل", "اشکال گرد/مربع/مستطیل", "PLC", "دست‌نرده و نرده", "پرظرفیت"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb3bdd00cc46f4187a5cbba58ac204f58k.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7fe34201bc4c46aca0692141b7f1726cG.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H74a907231e784187b719a5cb1cf2fe777.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "میل لوله (Pipe Mill)"],
      ["شکل لوله", "گرد، مربعی، مستطیلی"],
      ["جنس لوله", "استیل"],
      ["قطعات اصلی", "PLC، موتور، گیربکس، پمپ، ظرف تحت فشار"],
      ["گواهی", "مطابق استانداردهای اتحادیه اروپا"],
      ["بازرسی", "فیلم بازرسی خروجی ارائه می‌شود"],
      ["حداقل سفارش", "۱ خط"]
    ],
    desc: "خط تولید <strong>لوله و میل‌گرد استیل ۳ اینچ</strong> با بهره‌وری بالا؛ مناسب تولید لوله‌های دست‌نرده، نرده و پروفیل‌های ساختمانی در اشکال گرد، مربع و مستطیل. راه‌حل کلید در دست با پشتیبانی فنی کامل.",
    supplier: "Foshan YXH Import & Export Co., Ltd.",
    ship: "حمل و تحویل طبق توافق با مشتری",
    url: "https://www.alibaba.com/product-detail/subject_1600073019439.html"
  },
  23: {
    cat: "machine", catLabel: "دستگاه صنعتی",
    fa: "مرکز ماشین‌کاری CNC افقی BT40 — دوازده‌محوره",
    en: "Hot Sale Horizontal BT40 12-axis CNC Machining Center for Faucet Valve HVAC Drilling Tapping",
    badge: "دوازده‌محوره",
    price: "$48,000", unit: "قیمت هر دستگاه",
    tiers: [["هر دستگاه", "$48,000"]],
    moq: "۱ دستگاه",
    chips: ["افقی", "۱۲ محور", "دقت ±۰.۰۰۱ میلی‌متر", "سوراخ‌کاری و قلاویزکاری", "شیرآلات و HVAC"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H96c5ca839a18437d978f4d4ca08fb7c4X.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3e2ceb62a540414f87ff153652d5974dt.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hce0ca2591f584e199edcd2584b1ee6d3Z.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "افقی (Horizontal)"],
      ["تعداد محورها", "۱۲ محور"],
      ["دقت موقعیت‌یابی", "±۰.۰۰۱ میلی‌متر"],
      ["تکرارپذیری (X/Y/Z)", "±۰.۰۰۱ میلی‌متر"],
      ["حرکت میز (X)", "۳۰۰۰ میلی‌متر"],
      ["وزن", "۲ تن"],
      ["کاربرد", "سوراخ‌کاری و قلاویزکاری شیرآلات، فaucet و تجهیزات HVAC"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "مرکز ماشین‌کاری <strong>CNC افقی BT40 با ۱۲ محور</strong>؛ طراحی‌شده برای سوراخ‌کاری و قلاویزکاری دقیق شیرآلات، قطعات فaucet و تجهیزات تهویهٔ مطبوع (HVAC). دقت موقعیت‌یابی ±۰.۰۰۱ میلی‌متر و حرکت میز ۳ متری.",
    supplier: "Wenzhou Spring Trading Co., Ltd.",
    ship: "حمل دریایی • تحویل تقریبی ۱۷ تا ۲۴ روز کاری",
    url: "https://www.alibaba.com/product-detail/subject_1601253581148.html"
  }
};

/* دسته‌بندی‌های فیلتر */
const CATEGORIES = [
  { key: "all", label: "همه" },
  { key: "glove", label: "دستکش صنعتی" },
  { key: "cutter", label: "قیچی لوله" },
  { key: "plier", label: "انبرها" },
  { key: "machine", label: "دستگاه‌های صنعتی" }
];
