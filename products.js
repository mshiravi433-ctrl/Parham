/* ── کاتالوگ محصولات بازرگانی پرهام (شیروی) ──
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["بافت", "صاف (Smooth)"], ["نوع مچ", "بافتنی (Knit Wrist)"], ["رنگ", "قابل سفارشی‌سازی"],
      ["کارکردها", "ضدبرش، سازگار با صفحه لمسی"],
      ["کاربرد", "فلزکاری، شیشه‌بری، کارهای عمومی صنعتی"],
      ["ضداستاتیک", "دارد"], ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "دستکش ایمنی <strong>ضدبرش سطح ۵ (EN388 Level D)</strong> با روکش فوم نیتریل و الیاف HPPE؛ مناسب کار با فلزات، شیشه و مواد برنده. روکش فوم نیتریل چسبندگی بالایی در محیط‌های روغنی و خشک ایجاد می‌کند و مچ بافتنی از نفوذ گرد و غبار جلوگیری می‌نماید.",
    supplier: "Qingdao Chuangying Safety Products Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["قطر لوله در آگهی", "۲۲۰ میلی‌متر (پیکربندی را تأیید کنید)"], ["سیستم کنترل در آگهی", "Cypcut"],
      ["نوع لیزر", "لیزر فیبری (Fiber Laser)"],
      ["کنترل CNC", "دارد"],
      ["توان لیزر", "1500 / 2000 / 3000 / 6000 وات"],
      ["ضخامت برش", "۰ تا ۲۰ میلی‌متر"],
      ["مواد قابل برش", "فلزات — لوله و پروفیل گرد و مربعی"],
      ["حداکثر طول", "۶ متر"],
      ["گواهی", "RoHS"], ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه برش <strong>لیزر فیبری CNC</strong> برای برش اتوماتیک لوله و پروفیل‌های فلزی (استیل، فولاد کربنی) در اشکال گرد و مربعی تا طول ۶ متر. توان‌های ۱.۵ تا ۶ کیلووات متناسب با نیاز خط تولید قابل انتخاب است.",
    supplier: "Jinan AccTek Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["قطر لوله گرد در آگهی", "۶ تا ۱۲۰ میلی‌متر"], ["حداکثر طول لوله در آگهی", "۶۵۰۰ میلی‌متر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["ظرفیت بار بازو در آگهی", "۱۰ کیلوگرم"], ["حداکثر دسترسی بازو", "۱۵۰۰ میلی‌متر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["درجه اتوماسیون در آگهی", "تمام‌اتوماتیک؛ پیکربندی سفارش تأیید شود"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["خنک‌کاری در آگهی", "هواخنک"], ["طول کابل فیبر در آگهی", "۱۵ متر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["توان موتور در آگهی", "۵٫۵ کیلووات"], ["تعداد محور کنترل‌شده در آگهی", "۲"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["طول موج در آگهی", "۱۰۷۰ نانومتر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["ابعاد دستگاه در آگهی", "۳۰۰ × ۲۰۰ × ۴۴۰ میلی‌متر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["قطر لوله در آگهی", "۵۱ تا ۷۶٫۵ میلی‌متر؛ مدل انتخابی تأیید شود"], ["ضخامت در آگهی", "۰٫۳ تا ۳ میلی‌متر"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["قطر لوله در آگهی", "۲۵٫۴ تا ۷۶٫۲ میلی‌متر؛ مدل انتخابی تأیید شود"], ["سرعت تولید در آگهی", "۱ تا ۷ متر بر دقیقه"],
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
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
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
      ["اسپیندل و کنترل در آگهی", "BT40، دوازده اسپیندل، کنترل Siemens؛ تأیید شود"], ["حداقل سفارش آگهی", "۱۰۰ عدد؛ با ۱ دستگاه درج‌شده در سایت متفاوت است و باید استعلام شود"],
      ["نوع", "افقی (Horizontal)"],
      ["تعداد محورها", "۱۲ محور"],
      ["دقت موقعیت‌یابی", "±۰.۰۰۱ میلی‌متر"],
      ["تکرارپذیری (X/Y/Z)", "±۰.۰۰۱ میلی‌متر"],
      ["حرکت میز (X)", "۳۰۰۰ میلی‌متر"],
      ["وزن", "۲ تن"],
      ["کاربرد", "سوراخ‌کاری و قلاویزکاری شیرآلات، شیرآلات و تجهیزات HVAC"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "مرکز ماشین‌کاری <strong>CNC افقی BT40 با ۱۲ محور</strong>؛ طراحی‌شده برای سوراخ‌کاری و قلاویزکاری دقیق شیرآلات، قطعات شیرآلات و تجهیزات تهویهٔ مطبوع (HVAC). دقت موقعیت‌یابی ±۰.۰۰۱ میلی‌متر و حرکت میز ۳ متری.",
    supplier: "Wenzhou Spring Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601253581148.html"
  },

  /* ═══ ابزارها ═══ */
  24: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دستگاه قلاویز برقی لوله — موتور قدرتمند صنعتی",
    en: "High Efficiency Professional Metal Processing Equipment With Durable Motor Heavy Duty Electric Pipe Threading Machine",
    badge: "قلاویز برقی لوله",
    price: "از $133", unit: "قیمت هر دستگاه (سفارش عمده)",
    tiers: [["سفارش عمده", "$133 – $155 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["ولتاژ ۱۱۰/۲۲۰/۳۸۰ ولت", "توان ۲۰۰۰ تا ۲۳۰۰ وات", "ظرفیت ۱ عدد در دقیقه", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/He47d6cd7f777489db1c90011ee44cd0a4.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H06d44e3266204c799e0fa51c7c7562114.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0d18af1146694e258c72f2a00c3437242.jpg_960x960q80.jpg"
    ],
    specs: [
      ["سرعت بی‌باری در آگهی", "۲۶ دور در دقیقه"], ["فرکانس در آگهی", "۵۰ هرتز"],
      ["کشور سازنده", "چین"], ["ولتاژ", "۱۱۰ / ۲۲۰ / ۳۸۰ ولت"],
      ["توان", "۲۰۰۰ تا ۲۳۰۰ وات"], ["ظرفیت تولید", "۱ عدد در دقیقه"],
      ["گزارش تست ماشین‌آلات", "ارائه می‌شود"], ["گارانتی", "۱ ساله"],
      ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "دستگاه قلاویز برقی سنگین برای رزوه‌زنی لوله‌های فلزی با موتور بادوام و راندمان بالا؛ مناسب کارگاه‌ها، تأسیسات و پروژه‌های لوله‌کشی صنعتی.",
    supplier: "Henan Jinfuda Machinery Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601881634221.html"
  },
  25: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پرس لوله هیدرولیک شارژی ۶۰ کیلونیوتن ES-1550 — لوله استیل ۱۵ تا ۵۰ میلی‌متر",
    en: "ES-1550 Hydraulic Pipe Crimping Tool 60KN Cordless Battery Electric Press Machine 6 Dies Stainless Steel Water Pipe 15-50mm",
    badge: "پرس هیدرولیک شارژی",
    price: "$380", unit: "قیمت هر عدد (۲ تا ۹۹ عدد)",
    tiers: [["۲ تا ۹۹ عدد", "$380 / عدد"], ["۱۰۰ تا ۴٬۹۹۹ عدد", "$330 / عدد"], ["۵٬۰۰۰ عدد و بیشتر", "$300 / عدد"]],
    moq: "۱ دستگاه",
    chips: ["پرس هیدرولیک برقی", "نیروی ۶۰ کیلونیوتن", "کورس ۴۰ میلی‌متر", "۶ قالب ۱۵ تا ۵۰ میلی‌متر", "گارانتی ۳ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H978d657b8a25414c85bb51023fc604a4Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6612da6d02954d98a1eb441fdef0072eE.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf0f7fba083ea4dac896e03fcbbd394c1S.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ولتاژ در آگهی", "۱۸ ولت"], ["زمان پرس در آگهی", "۸ تا ۱۰ ثانیه"], ["رنگ در آگهی", "به درخواست مشتری"],
      ["نوع ابزار", "پرس هیدرولیک برقی شارژی"], ["جنس", "فولاد آلیاژی"],
      ["ظرفیت نامی", "۶۰ کیلونیوتن"], ["کورس", "۴۰ میلی‌متر"],
      ["بازه لوله", "۱۵ تا ۵۰ میلی‌متر (۶ قالب)"], ["گارانتی", "۳ ساله"]
    ],
    desc: "پرس لوله هیدرولیک شارژی با نیروی ۶۰ کیلونیوتن و ۶ قالب برای لوله‌های استیل ضدزنگ آب ۱۵ تا ۵۰ میلی‌متر؛ مناسب نصب اتصالات پرسی در تأسیسات آب و فاضلاب. مطابق استانداردهای اتحادیهٔ اروپا.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602021055929.html"
  },
  26: {
    cat: "tool", catLabel: "ابزارها",
    fa: "انبر پرس هیدرولیک شارژی EK-400 — کابل مسی و آلومینیومی ۱۰ تا ۴۰۰ میلی‌متر مربع",
    en: "EK-400 Cordless Battery Powered Hydraulic Crimping Tool for 10-400sqmm Copper-aluminum Cable",
    badge: "پرس کابل شارژی",
    price: "$230", unit: "قیمت هر ست (۱ تا ۹ ست)",
    tiers: [["۱ تا ۹ ست", "$230 / ست"], ["۱۰ ست و بیشتر", "$220 / ست"]],
    moq: "۱ ست",
    chips: ["ولتاژ ۱۸ ولت", "فشار کاری ۷۰۰ بار", "کورس ۳۸ میلی‌متر", "۱۰ تا ۴۰۰ میلی‌متر مربع", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hdc646816a4b14ade9eb550577987a54cq.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0f1289f9f248448a84feb29db7bf4c1dk.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He3c14af444ec41379898d0bd0f525053q.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نیروی پرس در آگهی", "۱۲۰ کیلونیوتن"], ["باتری در آگهی", "۱۸ ولت، ۵ آمپرساعت"],
      ["نوع ابزار", "پرس هیدرولیک برقی شارژی"], ["جنس", "فولاد کربنی و پلاستیک فشرده"],
      ["کورس", "۳۸ میلی‌متر"], ["فشار کاری", "۷۰۰ بار"],
      ["ولتاژ", "۱۸ ولت"], ["بازه کابل", "۱۰ تا ۴۰۰ میلی‌متر مربع"]
    ],
    desc: "انبر پرس هیدرولیک شارژی ۱۸ ولت برای پرس سرکابل‌های مسی و آلومینیومی ۱۰ تا ۴۰۰ میلی‌متر مربع؛ سبک، قابل حمل و مناسب کارهای برقی و تأسیساتی.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601819052805.html"
  },
  27: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پمپ هیدرولیک شارژی قابل‌شارژ EB-700 — باتری ۱۸ ولت",
    en: "EB-700 Battery Powered Rechargeable Electric Pump Hydraulic Pump",
    badge: "پمپ هیدرولیک شارژی",
    price: "$600", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$600 / ست"], ["۵۰ ست و بیشتر", "$560 / ست"]],
    moq: "۱ ست",
    chips: ["فشار نامی ۷۰ مگاپاسکال", "باتری ۱۸ ولت ۵ آمپرساعت", "پشتیبانی OEM/ODM", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H6062911e5d624c8391f4b5e389c20978o.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He418a153385d47a4ae0c75dce8c6b4f7U.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hbe59ca8885dc44a588fea09d25d8f350I.jpg_960x960q80.jpg"
    ],
    specs: [
      ["توان در آگهی", "۴۹۰ وات"], ["حجم روغن در آگهی", "۷۰۰ میلی‌لیتر"],
      ["مبدأ", "ژجیانگ، چین"], ["مدل", "EB-700"],
      ["فشار نامی", "۷۰ مگاپاسکال"], ["باتری", "۱۸ ولت — ۵ آمپرساعت"],
      ["سفارشی‌سازی", "OEM / ODM / OBM"], ["گارانتی", "۱ ساله"]
    ],
    desc: "پمپ هیدرولیک شارژی با فشار نامی ۷۰ مگاپاسکال و باتری بادوام ۱۸ ولت ۵ آمپرساعت؛ مناسب تغذیهٔ ابزارهای هیدرولیک پرسی، برشی و خمکاری در محیط‌های بدون برق شبکه.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600941471605.html"
  },
  28: {
    cat: "tool", catLabel: "ابزارها",
    fa: "قیچی آرماتور هیدرولیک شارژی FC-40L — باتری لیتیومی ۴ آمپرساعت",
    en: "FC-40L 18V Cordless Hydraulic Rebar Cutter 4.0Ah Lithium Ion Battery Tool for Building Construction",
    badge: "برش آرماتور شارژی",
    price: "$200", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$200 / ست"], ["۵۰ ست و بیشتر", "$185 / ست"]],
    moq: "۱ ست",
    chips: ["ولتاژ ۱۸ ولت", "باتری لیتیومی ۴ آمپرساعت", "کورس ۴۰ میلی‌متر", "فولاد آلیاژی", "ساخت و ساز"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H7bd85044d0874812955be0bf514d694bS.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdff60352ba0d450ab3ac7b85d3444b0dd.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4c2446ebfd094b0fbb92c91db732a0bai.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع ابزار", "برش هیدرولیک برقی شارژی"], ["جنس", "فولاد آلیاژی"],
      ["کورس", "۴۰ میلی‌متر"], ["ولتاژ", "۱۸ ولت"],
      ["باتری", "لیتیومی ۴ آمپرساعت"], ["گارانتی", "۱ ساله"]
    ],
    desc: "قیچی برش آرماتور هیدرولیک شارژی ۱۸ ولت با باتری لیتیومی ۴ آمپرساعت؛ مناسب برش سریع میلگرد در پروژه‌های ساختمانی و عمرانی بدون نیاز به برق شبکه.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601994937892.html"
  },
  29: {
    cat: "tool", catLabel: "ابزارها",
    fa: "خم‌کن برقی آرماتور HRB-32 — قابل حمل",
    en: "HRB-32 Electric Rebar Bender - Handheld Steel Bar Bending Tool",
    badge: "خم‌کن آرماتور",
    price: "$535", unit: "قیمت هر دستگاه (۱ تا ۹ دستگاه)",
    tiers: [["۱ تا ۹ دستگاه", "$535 / دستگاه"], ["۱۰ دستگاه و بیشتر", "$525 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["بدنه فولادی", "برند suoli", "ولتاژ سفارشی", "قابل حمل"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H70e1af1ded924730ba1c191b5aaf7711q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4a7e3f66719d4806b7929248c9f92e21X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8d0a8a1e2fb7468dad19a55ee48d3029U.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع ابزار", "خم‌کن هیدرولیک آرماتور"], ["جنس", "فولاد"],
      ["مدل", "HRB-32"], ["برند", "suoli"],
      ["ولتاژ", "سفارشی"], ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "خم‌کن برقی قابل‌حمل آرماتور مدل HRB-32 با بدنهٔ فولادی؛ مناسب خمکاری سریع میلگرد در کارگاه و پروژه‌های ساختمانی.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601521427608.html"
  },
  30: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پانچ باتری‌خور سینی کابل MZS-135 — برش و پانچ ورق",
    en: "MZS-135 Battery-Powered Cable Tray Punch Tool - Electric Sheet Metal Hole Cutter",
    badge: "پانچ سینی کابل",
    price: "$170", unit: "قیمت هر ست (۱ تا ۹ ست)",
    tiers: [["۱ تا ۹ ست", "$170 / ست"], ["۱۰ ست و بیشتر", "$160 / ست"]],
    moq: "۱ ست",
    chips: ["ولتاژ ۲۱ ولت", "ظرفیت ۶۰ کیلونیوتن", "کورس ۲۲ میلی‌متر", "جنس آهن", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb314e753c6fb42318aae0111fa0d4e44L.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha3b1db36dbf7441bba3a1a54428260e3y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H09154a10e65044ac827df3cbdb518840u.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس مورد پردازش در آگهی", "فولاد"],
      ["نوع ابزار", "پرس هیدرولیک پنوماتیک باتری‌خور"], ["جنس", "آهن"],
      ["ظرفیت نامی", "۶۰ کیلونیوتن"], ["کورس", "۲۲ میلی‌متر"],
      ["ولتاژ", "۲۱ ولت"], ["مدل", "MZS-135"]
    ],
    desc: "ابزار پانچ باتری‌خور سینی کابل و برش ورق فلزی با ظرفیت ۶۰ کیلونیوتن؛ مناسب نصب سینی‌های کابل و تابلوهای برق در پروژه‌های صنعتی.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601523615293.html"
  },
  31: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پرس لوله کولر خودرو EZ-71500 — شارژی",
    en: "EZ-71500 Battery Powered Automobile Air Conditioning Pipe Pressing Tool Air Conditioning Pipe Crimping Tool",
    badge: "پرس لوله کولر",
    price: "$400", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$400 / ست"], ["۵۰ ست و بیشتر", "$380 / ست"]],
    moq: "۱ ست",
    chips: ["پرس هیدرولیک برقی", "فشار کاری ۷۰۰ بار", "کورس ۱۵ میلی‌متر", "فولاد آلیاژی", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H6afa2ee59c944e678dc9efd3717c6cc42.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfef5534399be429ab2911100ad9021ffb.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf91275915fad41529c9216d7e39368b0d.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نیروی پرس در آگهی", "۳۵ کیلونیوتن"], ["باتری در آگهی", "۱۸ ولت، ۵ آمپرساعت"],
      ["نوع ابزار", "پرس هیدرولیک برقی شارژی"], ["جنس", "فولاد آلیاژی"],
      ["کورس", "۱۵ میلی‌متر"], ["فشار کاری", "۷۰۰ بار"],
      ["گارانتی", "۱ ساله"], ["کاربرد", "پرس لوله‌های کولر خودرو"]
    ],
    desc: "پرس لوله‌های سیستم تهویهٔ خودرو به‌صورت شارژی و هیدرولیک؛ مناسب تعمیرگاه‌های تخصصی کولر خودرو و خطوط مونتاژ.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600948361389.html"
  },
  32: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پمپ هیدرولیک دستی CP-390",
    en: "CP-390 Manual Hydraulic Pump",
    badge: "پمپ هیدرولیک دستی",
    price: "$50", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$50 / ست"], ["۵۰ ست و بیشتر", "$45 / ست"]],
    moq: "۱ ست",
    chips: ["نیروی دستی", "فشار بالا", "پشتیبانی OEM", "گارانتی ۱ ساله", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H9968566002914edf951dda2873b83634s.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf626d728373b4c1db672278f9a43e58c2.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7615c19492924a61ae5ffa0afd49c48ec.jpg_960x960q80.jpg"
    ],
    specs: [
      ["حجم روغن در آگهی", "۴۰۰ میلی‌لیتر"], ["فشار بالا در آگهی", "۶۰۰ کیلوگرم بر سانتی‌متر مربع"],
      ["کاربرد", "ماشین‌کاری"], ["فشار", "بالا"],
      ["منبع انرژی", "دستی"], ["مبدأ", "ژجیانگ، چین"],
      ["سفارشی‌سازی", "OEM"], ["گارانتی", "۱ ساله"]
    ],
    desc: "پمپ هیدرولیک دستی پرفشار CP-390 برای تغذیهٔ ابزارهای هیدرولیک پرسی و برشی؛ سبک، مقرون‌به‌صرفه و مناسب کارگاه‌ها.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601011644045.html"
  },
  33: {
    cat: "tool", catLabel: "ابزارها",
    fa: "پمپ هیدرولیک جیبی SL-240S — فوق‌العاده جمع‌وجور",
    en: "SL-240S Plug-in Handheld Hydraulic Pump, Ultra-Compact Hydraulic Pump",
    badge: "پمپ هیدرولیک جیبی",
    price: "$110", unit: "قیمت هر عدد (۱ تا ۹ عدد)",
    tiers: [["۱ تا ۹ عدد", "$110 / عدد"], ["۱۰ عدد و بیشتر", "$100 / عدد"]],
    moq: "۱ عدد",
    chips: ["آب‌بندی استیل ضدزنگ", "مخزن روغن ۲۰۰ میلی‌لیتر", "فشار پایین", "OEM/ODM/OBM", "امتیاز ۵.۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H677fae67eb60493297dba156ec0e41b2k.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb0b851d163f9435eb523fbecae1b747bp.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1f89d8cd52854bcaaa21d1c896c926c34.jpg_960x960q80.jpg"
    ],
    specs: [
      ["توان در جدول فروشنده", "۸۰۰ وات؛ پیکربندی تأیید شود"],
      ["فشار", "پایین"], ["مدل", "SL-240S"],
      ["برند", "suoli"], ["آب‌بندی", "استیل ضدزنگ"],
      ["حجم روغن", "۲۰۰ میلی‌لیتر"], ["گارانتی", "۱ ساله"]
    ],
    desc: "پمپ هیدرولیک دستی فوق‌العاده جمع‌وجور با آب‌بندی استیل ضدزنگ و مخزن روغن ۲۰۰ میلی‌لیتری؛ ایده‌آل برای کارهای سبک و میدانی.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601531629071.html"
  },
  34: {
    cat: "tool", catLabel: "ابزارها",
    fa: "انبر پرس باتری‌خور SL-240A — سرکابل ۱۰ تا ۲۴۰ میلی‌متر مربع",
    en: "SL-240A Battery Powered Crimping Tools Cordless Crimping Tool Cable Lug Crimping Tool",
    badge: "پرس سرکابل باتری‌خور",
    price: "$120", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$120 / ست"], ["۵۰ ست و بیشتر", "$110 / ست"]],
    moq: "۱ ست",
    chips: ["نیروی پرس ۹۰ کیلونیوتن", "بازه ۱۰ تا ۲۴۰ میلی‌متر مربع", "کیف پلاستیکی", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hd96b0704eef54e6195f145d207327da7K.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He1a3cae444de4576a2c92427afc7cc73B.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H45471417189742a5917c16771caf3f9fo.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کورس در آگهی", "۱۷ میلی‌متر"],
      ["نام محصول", "ابزار پرس باتری‌خور"], ["مدل", "SL-240A"],
      ["برند", "SUOLI"], ["بازه پرس", "۱۰ تا ۲۴۰ میلی‌متر مربع"],
      ["نیروی پرس", "۹۰ کیلونیوتن"], ["بسته‌بندی", "کیف پلاستیکی"]
    ],
    desc: "انبر پرس باتری‌خور با نیروی پرس ۹۰ کیلونیوتن برای سرکابل‌های ۱۰ تا ۲۴۰ میلی‌متر مربع؛ اتصال مطمئن و سریع در پروژه‌های برقی و تأسیساتی.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601198159131.html"
  },
  35: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دریل چکشی برقی JH-32A — موتور براشلس ۱۳۵۰ وات صنعتی",
    en: "JH-32A Model Electric Hammer Drill 1350W Industrial Grade Brushless Motor High Quality Demolition Tool",
    badge: "دریل چکشی صنعتی",
    price: "$69.40", unit: "قیمت هر عدد (۵۰ تا ۱۹۹ عدد)",
    tiers: [["۵۰ تا ۱۹۹ عدد", "$69.40 / عدد"], ["۲۰۰ عدد و بیشتر", "$65 / عدد"]],
    moq: "۵۰ عدد",
    chips: ["درجه صنعتی", "موتور براشلس", "۱۳۵۰ وات", "ولتاژ ۲۳۰ ولت", "وزن ۵.۴۴ کیلوگرم"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H58d99d0d25f240049b67c04821c31ff52.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd7ac2fea89a4440eba2ba6885ecdbe16S.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H847cca22b1814dc2a1cd763b163c25403.jpg_960x960q80.jpg"
    ],
    specs: [
      ["توان ورودی در آگهی", "۱۳۵۰ وات"], ["رنگ در آگهی", "نارنجی و نقره‌ای"], ["ابزارگیر", "SDS Plus"],
      ["درجه", "صنعتی"], ["ولتاژ", "۲۳۰ ولت"],
      ["نوع دریل", "چکشی چرخشی (Rotary Hammer)"], ["وزن", "۵.۴۴ کیلوگرم"],
      ["مبدأ", "ژجیانگ، چین"], ["گارانتی", "۱ ساله"]
    ],
    desc: "دریل چکشی صنعتی ۱۳۵۰ وات با موتور براشلس پرقدرت؛ مناسب تخریب و سوراخ‌کاری بتن و سازه‌های سنگین.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601076452247.html"
  },
  36: {
    cat: "tool", catLabel: "ابزارها",
    fa: "متهٔ خاک بنزینی ۵۲ سی‌سی EA520 — دو زمانه با مته",
    en: "Seasummer Professional 52cc Earth Auger 2 Stroke Power Drills EA520 Hand Push Drilling Machines With Drill Bit for Sale",
    badge: "متهٔ خاک بنزینی",
    price: "$70.45", unit: "قیمت هر عدد (۳۰ تا ۹۹ عدد)",
    tiers: [["۳۰ تا ۹۹ عدد", "$70.45 / عدد"], ["۱۰۰ تا ۹۹۹ عدد", "$68.90 / عدد"], ["۱٬۰۰۰ عدد و بیشتر", "$67.50 / عدد"]],
    moq: "۳۰ عدد",
    chips: ["درجه صنعتی", "موتور دو زمانه ۵۲ سی‌سی", "گشتاور ۴۸.۹۷ فوت‌پوند", "سوخت بنزین", "پشتیبانی OEM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcd2113c2293f41a6b59011895b695663J.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H08ff749560a74238aa39daf765bd9f0du.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H45aba4e196b2415490c0b353c284627eC.jpg_960x960q80.jpg"
    ],
    specs: [
      ["حجم موتور در آگهی", "۵۱٫۷ سی‌سی"], ["توان در آگهی", "۱٫۶۵ کیلووات"],
      ["درجه", "صنعتی"], ["نوع موتور", "دو زمانه"],
      ["حداکثر گشتاور", "۴۸.۹۷ فوت‌پوند"], ["منبع انرژی", "بنزین"],
      ["سفارشی‌سازی", "OEM"], ["گارانتی", "۱ ساله"]
    ],
    desc: "متهٔ خاک بنزینی حرفه‌ای ۵۲ سی‌سی دو زمانه همراه با مته؛ مناسب حفر چاله در کشاورزی، نصب پایه و پروژه‌های عمرانی.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600884960905.html"
  },
  37: {
    cat: "tool", catLabel: "ابزارها",
    fa: "چکش تخریب برقی ۱۵۰۰ وات — تخریب بتن",
    en: "Concrete Demolition Hammer Impact Capacity Tool Set, Jack Hammer, Demolition Hammer 1500W 220V Electric Hammer Jack Hammer Drill",
    badge: "چکش تخریب بتن",
    price: "$79.60", unit: "قیمت هر عدد (۳۰ تا ۲۹۹ عدد)",
    tiers: [["۳۰ تا ۲۹۹ عدد", "$79.60 / عدد"], ["۳۰۰ تا ۴۹۹ عدد", "$74.80 / عدد"], ["۵۰۰ عدد و بیشتر", "$69.90 / عدد"]],
    moq: "۳۰ عدد",
    chips: ["درجه صنعتی", "برقی ۱۵۰۰ وات ۲۲۰ ولت", "مطابق ماشین‌آلات اتحادیهٔ اروپا", "سفارشی‌سازی لوگو"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H5e5aed420d5d4fe98e39053828fa59d1v.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9bcd32837f214cdbafc9ac1e55bae70a0.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H90a52a7901b74c85b2b168f1ab66efbd0.jpg_960x960q80.jpg"
    ],
    specs: [
      ["وزن ناخالص بسته در آگهی", "۲۳ کیلوگرم؛ مدل و اقلام تأیید شود"],
      ["درجه", "صنعتی"], ["منبع انرژی", "برق"],
      ["نام محصول", "چکش تخریب"], ["مبدأ", "ژجیانگ، چین"],
      ["حداقل سفارش", "۳۰ عدد"]
    ],
    desc: "چکش تخریب برقی ۱۵۰۰ وات ۲۲۰ ولت برای تخریب بتن و سازه‌ها؛ مطابق الزامات ماشین‌آلات اتحادیهٔ اروپا، با امکان سفارشی‌سازی لوگو و بسته‌بندی.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601257110521.html"
  },
  38: {
    cat: "tool", catLabel: "ابزارها",
    fa: "ارهٔ برش بتن بنزینی K770 — ویژه امداد و نجات",
    en: "HUS K770 Industrial Fire Rescue Concrete Cutting Toothless Saw Portable Gasoline Handheld Power Cutter 2-Stroke 76.5cc",
    badge: "ارهٔ برش بتن",
    price: "$642.89", unit: "قیمت هر عدد (۵۰ تا ۴۹۹ عدد)",
    tiers: [["۵۰ تا ۴۹۹ عدد", "$642.89 / عدد"], ["۵۰۰ عدد و بیشتر", "$599.70 / عدد"]],
    moq: "۵۰ عدد",
    chips: ["درجه صنعتی", "موتور دو زمانه ۷۶.۵ سی‌سی", "برش بتن بدون دندانه", "سوخت بنزین", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H71b04c92b12d444fa7cce7f0b4667e0c6.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H48c5ba6914ea43e7b90e34601af25f94v.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb9b2bb599fdb4fc18fca3ad197595d53W.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ابهام نوع محرک", "آگهی هم بنزینی و هم برقی نوشته است؛ پیش از سفارش استعلام شود"],
      ["درجه", "صنعتی"], ["منبع انرژی", "بنزین"],
      ["برند", "Seasummer"], ["سفارشی‌سازی", "OEM"],
      ["مبدأ", "ژجیانگ، چین"], ["گارانتی", "۱ ساله"]
    ],
    desc: "ارهٔ برش بتن بنزینی قابل‌حمل با موتور دو زمانه ۷۶.۵ سی‌سی؛ طراحی‌شده برای عملیات امداد و نجات، برش بتن و کارهای تخریب سنگین.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601602546422.html"
  },
  39: {
    cat: "tool", catLabel: "ابزارها",
    fa: "ژنراتور بنزینی ۳۰۰۰ وات — استارت الکتریکی تک‌فاز",
    en: "3000W Petrol Generator 110V 220V Single Phase Electric Start Gasoline Power Generator for Outdoor Emergency and Household Use",
    badge: "ژنراتور بنزینی",
    price: "$165", unit: "قیمت هر عدد (۴۰ تا ۲۹۹ عدد)",
    tiers: [["۴۰ تا ۲۹۹ عدد", "$165 / عدد"], ["۳۰۰ تا ۴۹۹ عدد", "$164 / عدد"], ["۵۰۰ عدد و بیشتر", "$163 / عدد"]],
    moq: "۴۰ عدد",
    chips: ["توان ۳۰۰۰ وات", "۱۱۰/۲۲۰ ولت تک‌فاز", "استارت الکتریکی", "موتور ۴ زمانه", "مخزن ۱۵ لیتری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha53c2d3f78a7411f9f825ae0c64ad02aN.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9ba4dd20721a48f292087666a2b955f01.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3d19794ec5004c6ea46e6e3ec931dd47c.jpg_960x960q80.jpg"
    ],
    specs: [
      ["حجم موتور در آگهی", "۲۱۰ سی‌سی"], ["استارت در آگهی", "الکتریکی ۱۲ ولت DC"],
      ["نوع موتور", "۴ زمانه"], ["ولتاژ نامی", "۱۱۰ / ۲۲۰ ولت"],
      ["حجم مخزن سوخت", "۱۵ لیتر"], ["برند", "Seasummer"],
      ["مدل", "shenchi"], ["کاربرد", "خانگی، اضطراری و فضای باز"]
    ],
    desc: "ژنراتور بنزینی ۳۰۰۰ وات تک‌فاز با استارت الکتریکی و مخزن ۱۵ لیتری؛ مناسب تأمین برق اضطراری خانگی، کارگاهی و فضای باز.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601786919902.html"
  },
  40: {
    cat: "tool", catLabel: "ابزارها",
    fa: "کارواش برقی ۱۲۰۰ وات — فشار ۷۰ بار",
    en: "New 1200W 70Bar High Pressure Washer Electric Car Washing Pump Surface Cleaner Mini Portable Cleaning Machine",
    badge: "کارواش برقی",
    price: "$42.90", unit: "قیمت هر ست (۳۰ تا ۲۹۹ ست)",
    tiers: [["۳۰ تا ۲۹۹ ست", "$42.90 / ست"], ["۳۰۰ تا ۴۹۹ ست", "$40.70 / ست"], ["۵۰۰ ست و بیشتر", "$38.90 / ست"]],
    moq: "۳۰ ست",
    chips: ["توان ۱۲۰۰ وات", "فشار ۷۰ بار", "شست‌وشوی آب گرم", "قابل حمل", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hbccad398678c41d6ab0712b2b968de563.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2651ebaf72e24bcca54f43c284f6330dM.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3901e4b37d7a403faba2ab921533eab7o.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ابعاد در آگهی", "۲۵ × ۲۲ × ۴۸ سانتی‌متر"],
      ["منبع انرژی", "برق"], ["توان", "۱۲۰۰ وات"],
      ["فشار", "۷۰ بار"], ["کاربرد", "رسوب‌زدایی و شست‌وشو"],
      ["فرآیند شست‌وشو", "آب گرم"], ["گارانتی", "۱ ساله"]
    ],
    desc: "کارواش برقی جمع‌وجور ۱۲۰۰ وات با فشار ۷۰ بار؛ مناسب شست‌وشوی خودرو، نمای ساختمان، تجهیزات صنعتی و رسوب‌زدایی.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601267302075.html"
  },
  41: {
    cat: "tool", catLabel: "ابزارها",
    fa: "ژنراتور اینورتر بی‌صدا ۲.۸ کیلووات BT3000i-K5 — دینام مسی",
    en: "2.8kW Silent Digital Inverter Generator BT3000i-K5 Portable Gasoline Genset with Copper Alternator Outdoor Camping Home Backup",
    badge: "ژنراتور اینورتر بی‌صدا",
    price: "$241", unit: "قیمت هر عدد (۱۰۰ تا ۱۹۹ عدد)",
    tiers: [["۱۰۰ تا ۱۹۹ عدد", "$241 / عدد"], ["۲۰۰ تا ۴۹۹ عدد", "$234 / عدد"], ["۵۰۰ عدد و بیشتر", "$225 / عدد"]],
    moq: "۱۰۰ عدد",
    chips: ["توان ۲.۸ کیلووات", "عملکرد بی‌صدا", "دینام مسی", "موتور ۴ زمانه", "مخزن ۶ لیتری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H414d9ef12b7f4650bbcaed9d71b49af1x.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H67dae732e3bd4ba3ac092b25775914dd0.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H353d202f033444c3ad485fa4f5a20db3U.png_960x960q80.jpg"
    ],
    specs: [
      ["حجم موتور در آگهی", "۱۴۹ سی‌سی"], ["استارت در آگهی", "هندلی"],
      ["نوع موتور", "۴ زمانه"], ["ولتاژ نامی", "۲۲۰ ولت"],
      ["حجم مخزن سوخت", "۶ لیتر"], ["جریان نامی", "۱۲ آمپر"],
      ["مدل", "BT3000i-K5"], ["برند", "Seasummer"]
    ],
    desc: "ژنراتور اینورتر دیجیتال بی‌صدا ۲.۸ کیلووات با دینام مسی؛ مناسب کمپینگ، سفر و برق اضطراری خانگی بدون مزاحمت صوتی.",
    supplier: "Jiaxing Norsun Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601946489502.html"
  },
  42: {
    cat: "tool", catLabel: "ابزارها",
    fa: "متهٔ مارپیچ تیتانیوم M35 KIDEA — فولاد ضدزنگ و آلیاژی",
    en: "KIDEA Fully Ground M35 Industrial Series Titanium Rust-Proof Twist Drill Bits Ideal for Stainless Steel & Alloy Drilling",
    badge: "متهٔ صنعتی M35",
    price: "$0.20", unit: "قیمت هر عدد (۵۰۰ تا ۹٬۹۹۹ عدد)",
    tiers: [["۵۰۰ تا ۹٬۹۹۹ عدد", "$0.20 / عدد"], ["۱۰٬۰۰۰ عدد و بیشتر", "$0.15 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["تمام‌تراش‌خورده M35", "روکش تیتانیوم ضدزنگ", "مناسب فولاد ضدزنگ", "۵۰۰ عدد فروخته‌شده", "OEM/ODM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/A83faaf2ed87949929798ebffc4c4d5b0G.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Aa247e231b9d847e1a16a0e950fc9b797a.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Haf78589592cf49e4a4ec70395e0f3696g.png_960x960q80.jpg"
    ],
    specs: [
      ["اندازه مته در آگهی", "۰٫۵ تا ۲۰ میلی‌متر؛ قطر انتخابی تأیید شود"], ["جنس در آگهی", "M35 کبالت ۵٪؛ گزینه‌های M2 و M42"],
      ["نوع مته", "مارپیچ (Twist Drill Bit)"], ["مبدأ", "جیانگ‌سو، چین"],
      ["برند", "KIDEA TOOLS"], ["کاربرد", "سوراخ‌کاری فلزات"],
      ["سفارشی‌سازی", "OEM / ODM"], ["حداقل سفارش", "۵۰۰ عدد"]
    ],
    desc: "مته‌های مارپیچ سری صنعتی M35 با روکش تیتانیوم و تراشکاری کامل؛ ایده‌آل برای سوراخ‌کاری فولاد ضدزنگ و آلیاژهای سخت. بیش از ۵۰۰ عدد فروش.",
    supplier: "Jiangsu Kidea Industry Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601240366556.html"
  },
  43: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دریل بادی سنگ YT27/YT28 — قابل حمل",
    en: "Hand-Held Yt27/Yt28 Pneumatic Rock Drill with Motor High Drilling Speed Rotary Hammer 19mm Drilling Diameter 5m Depth",
    badge: "دریل بادی سنگ",
    price: "از $300", unit: "قیمت هر ست (سفارش ۲۰ ست و بیشتر)",
    tiers: [["۱ تا ۹ ست", "$510 / ست"], ["۱۰ تا ۱۹ ست", "$430 / ست"], ["۲۰ ست و بیشتر", "$300 / ست"]],
    moq: "۱ ست",
    chips: ["پنوماتیک", "قطر مته ۱۹ میلی‌متر", "عمق حفاری ۵ متر", "فشار ۰.۴ تا ۰.۶۳ مگاپاسکال", "برند ZhongMei"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H345195c530854372b40da2681c2a21b85.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha654a9141178438d8527e573907bde43X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H196aa9df5f8947608125efdfbd7777a8W.jpg_960x960q80.jpg"
    ],
    specs: [
      ["عمق حفاری در آگهی", "۵ متر"], ["قطر مته در آگهی", "۳۴ تا ۴۲ میلی‌متر؛ با عدد ۱۹ میلی‌متر در بخش دیگر آگهی مغایر است و باید استعلام شود"],
      ["نوع", "دریل بادی با پایه"], ["کاربرد", "تونل‌سازی و معادن"],
      ["مبدأ", "شاندونگ، چین"], ["برند", "ZhongMei"],
      ["فشار کاری", "۰.۴ تا ۰.۶۳ مگاپاسکال"], ["حداقل سفارش", "۱ ست"]
    ],
    desc: "دریل بادی سنگ دستی سری YT27/YT28 با سرعت حفاری بالا؛ مناسب تونل‌سازی، معادن و کارهای سنگین عمرانی.",
    supplier: "Yimei Machinery Equipment Manufacturing Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601040686439.html"
  },
  44: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دریل ضربه‌ای برقی ۵۰۰ وات — سه نظام ۱۳ میلی‌متر",
    en: "Hot Selling OEM Electric Impact Drill Machine 500W 13mm with 3-Year Warranty",
    badge: "دریل ضربه‌ای برقی",
    price: "$11", unit: "قیمت هر عدد (۵۰۰ تا ۹۹۹ عدد)",
    tiers: [["۵۰۰ تا ۹۹۹ عدد", "$11 / عدد"], ["۱٬۰۰۰ تا ۴٬۹۹۹ عدد", "$10.50 / عدد"], ["۵٬۰۰۰ عدد و بیشتر", "$9.65 / عدد"]],
    moq: "۵۰۰ عدد",
    chips: ["توان ۵۰۰ وات", "سه نظام ۱۳ میلی‌متر", "گارانتی ۳ ساله", "وزن ۱.۸ کیلوگرم", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H1e1cecb6d15b4b7a834c0d75e3dc616fl.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H16f73bc1f49b484db839c49cf61272cfu.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H533004fbc7b2449f82bfa51b268ecd334.jpg_960x960q80.jpg"
    ],
    specs: [
      ["سرعت بی‌باری در آگهی", "۰ تا ۳۰۰۰ دور در دقیقه"], ["توان ورودی در آگهی", "۵۰۰ وات"],
      ["درجه", "DIY"], ["نوع دریل", "ضربه‌ای (Impact Drill)"],
      ["حداکثر قطر سوراخ", "۱۳ میلی‌متر"], ["وزن", "۱.۸ کیلوگرم"],
      ["مدل", "PH136"], ["گارانتی", "۳ ساله"]
    ],
    desc: "دریل ضربه‌ای برقی ۵۰۰ وات با سه نظام ۱۳ میلی‌متر و گارانتی ۳ ساله؛ مناسب سوراخ‌کاری چوب و فلز در مصارف خانگی و نیمه‌صنعتی.",
    supplier: "Ningbo Mind Import&Export Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_60443105173.html"
  },
  45: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دریل ضربه‌ای شارژی ۲۱ ولت — گشتاور ۳۲ نیوتن‌متر",
    en: "13MM High Quality 21V Lithium Battery Cordless Impact Drill Variable Speed 32N.m Torque Home Use DIY OEM Customizable",
    badge: "دریل شارژی ۲۱ ولت",
    price: "$14.40", unit: "قیمت هر عدد (۱۰ تا ۹۹ عدد)",
    tiers: [["۱۰ تا ۹۹ عدد", "$14.40 / عدد"], ["۱۰۰ تا ۹۹۹ عدد", "$13.95 / عدد"], ["۱٬۰۰۰ تا ۹٬۹۹۹ عدد", "$13.32 / عدد"], ["۱۰٬۰۰۰ عدد و بیشتر", "$12.60 / عدد"]],
    moq: "۱۰ عدد",
    chips: ["باتری لیتیومی ۲۱ ولت", "سه نظام ۱۳ میلی‌متر", "گشتاور ۳۲ نیوتن‌متر", "۲۴ تکه لوازم جانبی", "گارانتی ۳ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4f323f00ba834e458089f834934c00949.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Haa53baca616b49b0aad7aa041638d66eF.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2db068649cb2407d869d2f82d902bdb4z.png_960x960q80.jpg"
    ],
    specs: [
      ["سرعت بی‌باری در آگهی", "۰ تا ۴۵۰ / ۰ تا ۱۸۰۰ دور در دقیقه"], ["ظرفیت باتری در آگهی", "۱٫۳ / ۱٫۵ / ۲ آمپرساعت؛ گزینه انتخابی تأیید شود"],
      ["لوازم جانبی", "۲۴ تکه"], ["درجه", "DIY"],
      ["نوع دریل", "شارژی (Cordless)"], ["وزن", "۲ کیلوگرم"],
      ["مبدأ", "ژجیانگ، چین"], ["گارانتی", "۳ ساله"]
    ],
    desc: "دریل ضربه‌ای شارژی ۲۱ ولت با کنترل سرعت متغیر، سه نظام ۱۳ میلی‌متر و گشتاور ۳۲ نیوتن‌متر؛ همراه ۲۴ تکه لوازم جانبی، مناسب خانه و DIY.",
    supplier: "Jiangsu Zhuoqi Electronic Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601669636300.html"
  },
  46: {
    cat: "tool", catLabel: "ابزارها",
    fa: "نشت‌یاب هوشمند آب PQ-128E — اولتراسونیک خطوط زیرزمینی",
    en: "PQWT PQ-128E Smart Electronic Water Leak Detector Ultrasonic Underground Pipeline Detection Indoor Outdoor",
    badge: "نشت‌یاب آب حرفه‌ای",
    price: "$3,907", unit: "قیمت هر دستگاه",
    tiers: [["حداقل سفارش ۱ دستگاه", "$3,907 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["تشخیص اولتراسونیک", "دقت ±۵٪", "برند PQWT", "تشخیص نشت داخلی و خارجی", "پشتیبانی OEM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hae8db7a5603347a3922ed360a95f61d1c.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb5f9bff701434a84a0fc38775b28f84d9.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H233a693df9f346859510bcee6b1c0cfe3.png_960x960q80.jpg"
    ],
    specs: [
      ["درجه حفاظت در آگهی", "IP55؛ برای مدل انتخابی تأیید شود"], ["گارانتی اعلامی آگهی", "۲ سال؛ شرایط تأیید شود"],
      ["نوع", "دستگاه تست"], ["کلاس دقت", "بالا"],
      ["دقت", "±۵٪"], ["برند", "PQWT"],
      ["مبدأ", "شاندونگ، چین"], ["سفارشی‌سازی", "OEM"]
    ],
    desc: "دستگاه نشت‌یاب هوشمند آب سری PQ-128E با فناوری اولتراسونیک برای تشخیص نشت خطوط لولهٔ زیرزمینی در فضای داخلی و خارجی؛ ابزاری تخصصی برای شرکت‌های آب و فاضلاب.",
    supplier: "Yantai Bede Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601820562944.html"
  },
  47: {
    cat: "tool", catLabel: "ابزارها",
    fa: "نشت‌یاب آب PQWT-L50 — دیوار و زیرزمین",
    en: "PQWT-L50 Plumb Kit Indoor Pipeline Water Leak Detector Underground and Walls Leakage Detection",
    badge: "نشت‌یاب آب دیوار و زیرزمین",
    price: "$669", unit: "قیمت هر دستگاه",
    tiers: [["حداقل سفارش ۱ دستگاه", "$669 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["دقت ۹۰٪", "سنسور افقی و عمودی", "برند PQWT", "تشخیص نشت لوله‌های داخلی", "پشتیبانی OEM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8e32a38bb7b7450aa9b43792597e2a5cy.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H21def763c159478388868e3ded571b7cE.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He2cff4e13b594b3f94404034fa169746W.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "دستگاه تست"], ["دقت", "۹۰٪"],
      ["برند", "PQWT"], ["مبدأ", "هونان، چین"],
      ["سفارشی‌سازی", "OEM / لوله"], ["کاربرد", "تست خودکار"]
    ],
    desc: "کیت نشت‌یاب آب PQWT-L50 برای تشخیص نشت لوله‌های داخلی، دیوارها و زیرزمین؛ با سنسورهای افقی و عمودی برای موقعیت‌یابی دقیق نشتی.",
    supplier: "Yantai Bede Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601605397033.html"
  },
  48: {
    cat: "tool", catLabel: "ابزارها",
    fa: "دوربین حرارتی صنعتی UNI-T UTi120B — رزولوشن ۱۲۰×۹۰",
    en: "UNI-T UTi120B 120x90 Pixel Industrial Thermal Imager Handheld Thermograph Camera",
    badge: "دوربین حرارتی صنعتی",
    price: "$215", unit: "قیمت هر ست (۱ تا ۴ ست)",
    tiers: [["۱ تا ۴ ست", "$215 / ست"], ["۵ ست و بیشتر", "$210 / ست"]],
    moq: "۱ ست",
    chips: ["رزولوشن ۱۲۰×۹۰ پیکسل", "۷ پالت رنگی حرارتی", "برند UNI-T", "قابل حمل", "تشخیص نشت حرارتی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hafaae332a94948b28bb46e1f90a7844bR.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H97a3e5ebe82449dea3f5d25dc7ed41431.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9e6b6f0695a644d7b5a634096925590ev.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پالت‌های رنگی", "۷ پالت"], ["پیکسل تصویر حرارتی", "۱۲۰×۹۰"],
      ["مدل", "UTi120B"], ["برند", "UNI-T UTi"],
      ["مبدأ", "شاندونگ، چین"], ["حداقل سفارش", "۱ ست"]
    ],
    desc: "دوربین تصویربرداری حرارتی صنعتی UNI-T مدل UTi120B با رزولوشن ۱۲۰×۹۰؛ مناسب بازرسی تأسیسات، تشخیص نشت حرارتی لوله‌ها و عیب‌یابی تجهیزات الکتریکی.",
    supplier: "Yantai Bede Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601414547311.html"
  },
  49: {
    cat: "tool", catLabel: "ابزارها",
    fa: "نوار چسب بوتیل آلومینیومی — ضدنشت لوله و عایق رطوبتی",
    en: "Modern Design Aluminum Foil Butyl Tape Heat Resistant and Leakproof Seal for Pipes Waterproof Tape",
    badge: "نوار ضدنشت بوتیل",
    price: "$0.62", unit: "قیمت هر متر مربع (۳٬۰۰۰ تا ۴٬۹۹۹ مترمربع)",
    tiers: [["۳٬۰۰۰ تا ۴٬۹۹۹ مترمربع", "$0.62 / مترمربع"], ["۵٬۰۰۰ تا ۹٬۹۹۹ مترمربع", "$0.61 / مترمربع"], ["۱۰٬۰۰۰ مترمربع و بیشتر", "$0.60 / مترمربع"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["روکش آلومینیوم", "ضدآب و ضدنشت", "مقاوم به حرارت", "برند GIANT", "سفارشی‌سازی لوگو"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb2a5c48a19814d23bb974de973f823397.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hff701607b9a446bb8cfa1c80dd99edb0A.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H47261ba2effb476ea2c0572c5b001582G.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ترکیب چسب در عنوان آگهی بوتیل و در توضیحات چسب اکریلیکی/لاستیکی ذکر شده؛ نوع دقیق تأیید شود."],
      ["جنس", "آلومینیوم"], ["کاربرد", "آب‌بندی لوله و ساختمان"],
      ["نوع", "محصولات آلومینیوم سیلیکاتی"], ["مبدأ", "جیانگ‌سو، چین"],
      ["برند", "GIANT"], ["حداقل سفارش", "۲٬۰۰۰ مترمربع"]
    ],
    desc: "نوار چسب بوتیل با روکش آلومینیوم، مقاوم به حرارت و کاملاً ضدنشت؛ مناسب آب‌بندی لوله‌ها، درزهای سقف، پنجره و تعمیر نشتی‌های ساختمانی.",
    supplier: "Wuxi Giant Brand Thermal Insulation Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601374788432.html"
  },
  50: {
    cat: "tool", catLabel: "ابزارها",
    fa: "چسب سیلیکونی خنثی مقاوم به حرارت — آب‌بندی لوله و صنعتی",
    en: "High Temperature Resistance Neutral Silicone Sealant for Industrial Pipe Sealing Oven Gasket Waterproof RTV Glue",
    badge: "سیلیکون خنثی مقاوم به حرارت",
    price: "از $0.10", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$0.10 – $0.70 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["مقاوم به حرارت", "ضدآب RTV", "مواد اولیه سیلیکون", "برند KANGHONG", "امتیاز ۵.۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0a0965174af24d7fab3e9c67901275e2s.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H508abcf6120d405494f4e3be77b41153x.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9f40463daaf843989fdf3cbe8eda69d8S.jpg_960x960q80.jpg"
    ],
    specs: [
      ["طبقه‌بندی", "درزگیرها"], ["ماده اولیه", "سیلیکون"],
      ["برند", "KANGHONG"], ["مبدأ", "شاندونگ، چین"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "چسب سیلیکونی خنثی مقاوم به حرارت برای آب‌بندی صنعتی لوله‌ها، واشر اجاق و درزگیری‌های ضدآب؛ دارای امتیاز ۵.۰ از خریداران.",
    supplier: "Weifang Kanghong Adhesive Industry Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601906235132.html"
  },
  51: {
    cat: "tool", catLabel: "ابزارها",
    fa: "درزگیر آکریلیک پایه آب — انعطاف‌پذیر برای درز و ترک",
    en: "Acrylic Caulk Water Based Flexible Sealant for Door Frame Window Sill Crack Gap Filler Construction Joint",
    badge: "درزگیر آکریلیک پایه آب",
    price: "از $0.10", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$0.10 – $0.28 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["پایه آب", "انعطاف‌پذیر", "قابل رنگ‌آمیزی", "برند KANGHONG", "پرکننده درز و ترک"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H5cc1968cd9c04f39be8d5d6bb6794390m.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H45858dad4e8741d8b836bc51f5a6bfe8I.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2d8d6eb3ce734b6eb824b268cb5122e10.png_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "آکریلیک"], ["طبقه‌بندی", "سایر چسب‌ها"],
      ["برند", "KANGHONG"], ["مبدأ", "شاندونگ، چین"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "درزگیر آکریلیک پایه آب با انعطاف‌پذیری بالا برای پرکردن درز و ترک قاب در و پنجره، دیوارها و اتصالات ساختمانی؛ قابل رنگ‌آمیزی پس از خشک‌شدن.",
    supplier: "Weifang Kanghong Adhesive Industry Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601907253481.html"
  },
  52: {
    cat: "tool", catLabel: "ابزارها",
    fa: "چسب واشرساز RTV PINSU — مقاوم به حرارت، ضدآب",
    en: "PINSU High Temp Waterproof Automotive Engine Headlight Thread Sealant RTV Silicone Gasket Maker",
    badge: "واشرساز RTV",
    price: "$0.40", unit: "قیمت هر عدد (۱۴۴ تا ۱٬۴۳۹ عدد)",
    tiers: [["۱۴۴ تا ۱٬۴۳۹ عدد", "$0.40 / عدد"], ["۱٬۴۴۰ تا ۱۰٬۷۹۹ عدد", "$0.36 / عدد"], ["۱۰٬۸۰۰ تا ۲۳٬۹۹۹ عدد", "$0.30 / عدد"], ["۲۴٬۰۰۰ عدد و بیشتر", "$0.22 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["مقاوم به حرارت", "ضدآب", "رنگ‌های مشکی/خاکستری/قرمز", "برند PINSU", "کاربرد موتور و چراغ"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hbb79a8303eb741709d9bd4b943559cd2n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H487a5066318d41e983729ae998828786w.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3f1516b6ecaf484aa5bbe7f30f439b81C.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "سیلیکون"], ["طبقه‌بندی", "سایر چسب‌ها"],
      ["برند", "PINSU"], ["مبدأ", "ژجیانگ، چین"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "چسب واشرساز RTV سیلیکونی PINSU با مقاومت حرارتی بالا و خاصیت ضدآب؛ مناسب ساخت واشر موتور، آب‌بندی چراغ و اتصالات صنعتی.",
    supplier: "Hangzhou Jialibang New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601348828749.html"
  },

  /* ═══ فوم ═══ */
  53: {
    cat: "foam", catLabel: "فوم",
    fa: "فوم پلی‌اورتان دولایهٔ عایق صدا PU-66 — انبساط ۵۰ برابر",
    en: "Two Component Polyurethane Sound Insulation Foam, 50X Water Blown Free Expanding Acoustic Foam for Cavity Injection, PU-66",
    badge: "فوم عایق صدا",
    price: "$2.50", unit: "قیمت هر کیلوگرم (۴۰۰ تا ۹٬۹۹۹ کیلوگرم)",
    tiers: [["۴۰۰ تا ۹٬۹۹۹ کیلوگرم", "$2.50 / کیلوگرم"], ["۱۰٬۰۰۰ کیلوگرم و بیشتر", "$2.30 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["سیستم دولایه", "انبساط ۵۰ برابر", "تزریق به حفره‌ها", "دوستدار محیط زیست", "۳٬۴۵۷ کیلوگرم فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha1cf1e0dd19c47dda7c3e7a3c390ed42D.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha5a367a8ca464d3da24ec912f5af012dx.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4ad3e2c4e3c946e5818aa3b0c99c4b1cs.png_960x960q80.jpg"
    ],
    specs: [
      ["طبقه‌بندی", "چسب‌های دولایه"], ["ماده اولیه", "پلی‌اورتان"],
      ["برند", "INGADA"], ["مبدأ", "پکن، چین"],
      ["حداقل سفارش", "۲٬۰۰۰ کیلوگرم"]
    ],
    desc: "فوم پلی‌اورتان دولایه با انبساط آزاد ۵۰ برابری برای تزریق به حفره‌ها و عایق‌بندی صوتی؛ مناسب سالن‌های سینما، استودیو و ساختمان‌های مسکونی.",
    supplier: "Beijing Ingada Technology Development Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601708685982.html"
  },
  54: {
    cat: "foam", catLabel: "فوم",
    fa: "فوم اسپری پلی‌اورتان BILIN — عایق ساختمانی",
    en: "Factory Construction Polyurethane Spray Foam Insulation Mounting Expanding Spray PU Foam",
    badge: "فوم اسپری عایق",
    price: "از $0.26", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$0.26 – $0.96 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["تحمل -۴۰ تا +۸۰ درجه", "انبساط بالا، جمع‌شدگی کم", "برند BILIN", "۹٬۷۹۲ عدد فروخته‌شده", "ISO 9001 / CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0aeabeb861c84b72906d9c4053e08085l.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H15e6f42ea98e4b0295bcdc86ab384a5e6.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H440f84bc531f40a9b971052c2c417a1e8.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "پلی‌اورتان"], ["برند", "BILIN"],
      ["مبدأ", "هنان، چین"], ["مقاومت حرارتی", "-۴۰ تا +۸۰ درجهٔ سانتی‌گراد"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "فوم اسپری پلی‌اورتان ساختمانی با انبساط بالا و جمع‌شدگی بسیار کم؛ مناسب پرکردن درزها، عایق‌کاری و آب‌بندی. بیش از ۹٬۷۰۰ عدد فروش و گواهی ISO 9001 و CE.",
    supplier: "Zhengzhou Bilin New Materials Manufacturing Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601196891323.html"
  },
  55: {
    cat: "foam", catLabel: "فوم",
    fa: "فوم پلی‌اورتان تک‌جزئی اسپری SONGCHEN — لوله، دیوار و سقف",
    en: "Pu Foam One Component Aerosol Pipe Polyurethane Foam Spray for Wall Roof Insulation",
    badge: "فوم اسپری تک‌جزئی",
    price: "$1.51", unit: "قیمت هر عدد (۲٬۵۰۰ تا ۴٬۹۹۹ عدد)",
    tiers: [["۲٬۵۰۰ تا ۴٬۹۹۹ عدد", "$1.51 / عدد"], ["۵٬۰۰۰ تا ۷٬۹۹۹ عدد", "$1.50 / عدد"], ["۸٬۰۰۰ تا ۹٬۹۹۹ عدد", "$1.49 / عدد"], ["۱۰٬۰۰۰ عدد و بیشتر", "$1.48 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["تک‌جزئی", "هدایت حرارتی 0.036 W/m·K", "تحمل -۶۵ تا +۱۱۵ درجه", "حجم ۷۵۰ میلی‌لیتر", "ماندگاری ۱۲ ماه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc5100fa62c084e9b83dfecf26007b6e9O.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3023bb0088644ee5ae2623bc6760afbfQ.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H811bad69fefb4f179f3bcedd3853eb24a.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "تک‌جزئی"], ["ماده اولیه", "پلی‌اورتان"],
      ["برند", "SONGCHEN"], ["حجم", "۷۵۰ میلی‌لیتر"],
      ["بسته‌بندی", "۱۲ عدد در کارتن"], ["ماندگاری", "۱۲ ماه"]
    ],
    desc: "فوم اسپری پلی‌اورتان تک‌جزئی با هدایت حرارتی بسیار پایین؛ مناسب عایق‌کاری لوله‌ها، دیوار و سقف با تحمل دمایی -۶۵ تا +۱۱۵ درجه.",
    supplier: "Shandong Songchen International Trade Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601206563673.html"
  },
  56: {
    cat: "foam", catLabel: "فوم",
    fa: "فوم اسپری خودانبساطی SONGCHEN مدل A1 — عایق حرارتی ساختمانی",
    en: "SONGCHEN Self-Expanding Thermal Insulating Polyurethane Spray Foam Multi-Use PU Foam for Construction Easy Installation",
    badge: "فوم خودانبساطی",
    price: "از $1.49", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$1.49 – $1.66 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["خودانبساطی", "نصب آسان", "وزن ۹۰۰ گرم", "۱۲ عدد در کارتن", "ماندگاری ۱۲ ماه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H537553b9a6844c7d8dc0cf4a4494b1e3X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb55c60a057ff42bf8cf5c27fd75fdecbf.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfecc5d3e561c4517a73fc58ad12885d1U.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "پلی‌اورتان"], ["مدل", "A1"],
      ["برند", "SONGCHEN"], ["وزن", "۹۰۰ گرم"],
      ["بسته‌بندی", "۱۲ عدد در کارتن"], ["ماندگاری", "۱۲ ماه"]
    ],
    desc: "فوم اسپری پلی‌اورتان خودانبساطی مدل A1 با عملکرد آسان؛ مناسب عایق‌کاری حرارتی، پرکردن درزها و آب‌بندی در پروژه‌های ساختمانی.",
    supplier: "Shandong Songchen International Trade Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601352078932.html"
  },
  57: {
    cat: "foam", catLabel: "فوم",
    fa: "تفنگ اسپری فوم پلی‌اورتان — بدنه استیل",
    en: "Polyurethane PU Foam Spray Gun Polyurethane Spray Foam Gun",
    badge: "تفنگ اسپری فوم",
    price: "$2.10", unit: "قیمت هر عدد (۱ تا ۹۹۹ عدد)",
    tiers: [["۱ تا ۹۹۹ عدد", "$2.10 / عدد"], ["۱٬۰۰۰ عدد و بیشتر", "$2 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["بدنه استیل", "دسته پلاستیکی", "نسبت فشار ۱۰:۱", "منبع انرژی دستی", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/He64f40c8c36041988c91cf2ebc6f39f7z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Haecd1a6703b547069ee040a3bde170eca.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H53190e62865346dab19cd24c3ce84c17s.jpg_960x960q80.jpg"
    ],
    specs: [
      ["مدل", "SC01"], ["جنس بدنه", "استیل"],
      ["جنس آداپتور", "آلومینیوم"], ["منبع انرژی", "دستی"],
      ["برند", "Songchen"], ["گارانتی", "۱ ساله"]
    ],
    desc: "تفنگ اسپری فوم پلی‌اورتان با بدنهٔ استیل و دستهٔ پلاستیکی؛ مناسب اعمال دقیق فوم‌های درزگیر و عایق در کارهای ساختمانی.",
    supplier: "Shandong Songchen International Trade Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601204732889.html"
  },
  58: {
    cat: "foam", catLabel: "فوم",
    fa: "فوم درزگیر دولایهٔ پلی‌اورتان — ضدآب دکوراسیون منزل",
    en: "High Performance Two-component Polyurethane Foam Sealant Waterproof PU Foam for Home Decoration",
    badge: "فوم درزگیر دولایه",
    price: "$0.58", unit: "قیمت هر عدد (۵۰۰ تا ۱٬۹۹۹ عدد)",
    tiers: [["۵۰۰ تا ۱٬۹۹۹ عدد", "$0.58 / عدد"], ["۲٬۰۰۰ عدد و بیشتر", "$0.38 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["سیستم دولایه", "ضدآب", "مناسب دکوراسیون منزل", "OEM/ODM", "۲۰ خط تولید درزگیر"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc5c70f77199a4786b0dc4a388073da15L.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H28e979b211204d3b9b030d8d225ff1f3A.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hba7df9a6aec444d9a33f9a027c402f5dw.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی در مشخصات یک جزء و در توضیحات دو جزء بیان کرده؛ نوع دقیق تأیید شود."],
      ["ماده اولیه", "پلی‌اورتان"], ["طبقه‌بندی", "سایر چسب‌ها"],
      ["برند", "OEM / ODM"], ["مبدأ", "شاندونگ، چین"],
      ["حداقل سفارش", "۲٬۰۰۰ عدد"]
    ],
    desc: "فوم درزگیر دولایهٔ پلی‌اورتان با عملکرد ضدآب و کیفیت بالا؛ مناسب درزگیری و عایق‌کاری در دکوراسیون داخلی منزل.",
    supplier: "Weifang More Spring New Material Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601983028130.html"
  },

  /* ═══ دستگاه‌های صنعتی (جدید) ═══ */
  59: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خم‌کن ورق دستی — ماشین فرم‌دهی ورق فلزی",
    en: "Quality Manual Metalworking Tool Designed to Shape Various Metal Parts Manual Metal Forming Machine Sheet Metal Brake Machine",
    badge: "خم‌کن ورق دستی",
    price: "$275", unit: "قیمت هر دستگاه (۱ تا ۴۹ دستگاه)",
    tiers: [["۱ تا ۴۹ دستگاه", "$275 / دستگاه"], ["۵۰ تا ۴۹۹ دستگاه", "$240 / دستگاه"], ["۵۰۰ دستگاه و بیشتر", "$200 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["عملکرد دستی", "۲ غلتک", "طول کار ۳۰۵ میلی‌متر", "ضخامت تا ۱ میلی‌متر", "۲ عدد فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H887a780461774054ace4e5ccac577bebc.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8614cd13a0f2433e83f0ec14aa776235u.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H64bd2f4c1e6147b6844ae27ae274a3ac7.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع دستگاه", "خم‌کاری رولی (Coiling Bending)"], ["تعداد غلتک", "۲"],
      ["حداکثر طول کار", "۳۰۵ میلی‌متر"], ["حداکثر ضخامت ورق", "۱ میلی‌متر"],
      ["اتوماسیون", "دستی"], ["مواد قابل پردازش", "ورق فلزی"]
    ],
    desc: "دستگاه خم‌کن ورق دستی برای فرم‌دهی قطعات فلزی و ورق‌ها؛ مناسب کارگاه‌های کوچک فلزکاری و ساخت قطعات سفارشی.",
    supplier: "Henan Jinfuda Machinery Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601901124076.html"
  },
  60: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه قلاویز برقی ستونی — سوراخ‌کاری و رزوه‌زنی فلزات",
    en: "Rubber Tree Electric Tapping Machine for Tapping Threading Metal Parts",
    badge: "قلاویز برقی ستونی",
    price: "$399", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$399 / ست"], ["۵۰ تا ۹۹ ست", "$369 / ست"], ["۱۰۰ ست و بیشتر", "$339 / ست"]],
    moq: "۱ دستگاه",
    chips: ["دستگاه ستونی", "قطر سوراخ‌کاری تا ۱۶ میلی‌متر", "ولتاژ ۲۲۰ ولت", "سرعت ۳۱۲ دور در دقیقه", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/He1bcab623efa45faa782df06ab7312b2O.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H89a2d96169694faa9736df9a7d9bd0b3s.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H31a7ba6d716b4089a4940ea24b260b93u.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی مدل‌های M3–M12 تا M6–M36 با توان و وزن متفاوت دارد؛ مدل مورد سفارش تأیید شود."],
      ["نوع", "دستگاه دریل ستونی"], ["حداکثر قطر سوراخ", "۱۶ میلی‌متر"],
      ["ولتاژ", "۲۲۰ ولت"], ["بازه دور میله", "۱ تا ۳۱۲ دور در دقیقه"],
      ["مبدأ", "چین"], ["گارانتی", "۱ ساله"]
    ],
    desc: "دستگاه قلاویز برقی ستونی برای رزوه‌زنی و سوراخ‌کاری قطعات فلزی با سرعت ۳۱۲ دور در دقیقه؛ مناسب خطوط تولید و کارگاه‌های ماشین‌کاری.",
    supplier: "Henan Jinfuda Machinery Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601797410957.html"
  },
  61: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "قیچی کابل هیدرولیک شارژی — تعمیر اضطراری میدانی کابل",
    en: "Cordless Battery Powered Hydraulic Cable Cutter for Field Emergency Cable Repair",
    badge: "قیچی کابل شارژی",
    price: "$349", unit: "قیمت هر دستگاه (۱ تا ۴ دستگاه)",
    tiers: [["۱ تا ۴ دستگاه", "$349 / دستگاه"], ["۵ تا ۹ دستگاه", "$340 / دستگاه"], ["۱۰ دستگاه و بیشتر", "$325 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["شارژی بدون سیم", "ولتاژ ۱۸ ولت DC", "وزن ۱۲ کیلوگرم", "تعمیر میدانی کابل", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8db5680d0fa94b478ef9e1e20c4eed995.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha0368d111aa3456b818825b38a2f342an.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2c7d3872f3a6422d8ea535dcf19fffd0Y.jpg_960x960q80.jpg"
    ],
    specs: [
      ["مبدأ", "هنان، چین"], ["وزن", "۱۲ کیلوگرم"],
      ["ولتاژ", "۱۸ ولت DC"], ["گزارش تست ماشین‌آلات", "ارائه می‌شود"],
      ["گارانتی", "۱ ساله"], ["حداقل سفارش", "۱ دستگاه"]
    ],
    desc: "قیچی برش کابل هیدرولیک شارژی بدون محدودیت سیم برق؛ مناسب تعمیرات اضطراری میدانی کابل و عملیات خدماتی.",
    supplier: "Henan Jinfuda Machinery Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601879849425.html"
  },
  62: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه پیش‌انبساط خودکار EPS — تولید جعبه و بلوک فومی",
    en: "High Productivity GUIJU EPS Automatic Batch Pre-expander Styrofoam Batch Foaming Machine for Making Foam Box and Foam Block",
    badge: "دستگاه فوم EPS",
    price: "$28,000", unit: "قیمت هر دستگاه (۱ تا ۲ دستگاه)",
    tiers: [["۱ تا ۲ دستگاه", "$28,000 / دستگاه"], ["۳ دستگاه و بیشتر", "$27,500 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["عملکرد خودکار", "برند GUIJU", "وزن ۴٬۵۰۰ کیلوگرم", "مطابق استاندارد اتحادیهٔ اروپا", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H45f4aa3f01cd46fb8f1ee0f352b34ad6b.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7aef6b07db9a43929cf4ea6f0cd85ffcI.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hada62ab2600e44e1bf63e9a798bdb94cu.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "GUIJU"], ["مبدأ", "ژجیانگ، چین"],
      ["کاربرد", "انبساط مواد اولیه EPS"], ["محصول", "فوم EPS"],
      ["وزن", "۴٬۵۰۰ کیلوگرم"], ["گارانتی", "۱ ساله"]
    ],
    desc: "دستگاه پیش‌انبساط دسته‌ای خودکار EPS برای تولید جعبه و بلوک‌های فومی؛ با بهره‌وری بالا و مطابق استانداردهای اتحادیهٔ اروپا.",
    supplier: "Zhejiang Guiju Plastic Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_11000034107441.html"
  },

  /* ═══ آچارها ═══ */
  63: {
    cat: "wrench", catLabel: "آچارها",
    fa: "پرس لوله هیدرولیک دستی CW-1930",
    en: "CW-1930 Manual Hydraulic Pipe Pressing Tool Pipe Crimping Tool",
    badge: "پرس لوله دستی",
    price: "$120", unit: "قیمت هر ست (۱ تا ۹ ست)",
    tiers: [["۱ تا ۹ ست", "$120 / ست"], ["۱۰ ست و بیشتر", "$110 / ست"]],
    moq: "۱ ست",
    chips: ["هیدرولیک دستی", "برند suoli", "گارانتی ۳ ساله", "پشتیبانی OEM", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfdddbeac88ce4324a3ced6188318d084n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc1dd75f2921d457d8e3970185ad161c3V.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H854e4a0c52f84ed2a586d4625b048d74K.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "suoli"], ["درجه", "DIY"],
      ["مدل", "CW-1930"], ["مبدأ", "آنهویی، چین"],
      ["سفارشی‌سازی", "OEM"], ["گارانتی", "۳ ساله"]
    ],
    desc: "ابزار پرس لوله هیدرولیک دستی مدل CW-1930 برای پرس اتصالات لوله‌های آب؛ سبک، دقیق و با گارانتی ۳ ساله.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601536218522.html"
  },
  64: {
    cat: "wrench", catLabel: "آچارها",
    fa: "خم‌کن کابل CCD — ابزار برقکاری",
    en: "CCD Cable Bender Electrician's Wire Bender",
    badge: "خم‌کن کابل",
    price: "$90", unit: "قیمت هر عدد (۱ تا ۹ عدد)",
    tiers: [["۱ تا ۹ عدد", "$90 / عدد"], ["۱۰ عدد و بیشتر", "$85 / عدد"]],
    moq: "۱ عدد",
    chips: ["برند suoli", "گارانتی ۳ ساله", "پشتیبانی OEM", "درجهٔ DIY", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H687be6e0901345698649d569cc9b391am.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6418dc654ee242a2a44cafb5a1bb611e8.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha797d0e94cb1429d977bd9cc14caa6aan.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "suoli"], ["مدل", "CCD"],
      ["درجه", "DIY"], ["گارانتی", "۳ ساله"],
      ["سفارشی‌سازی", "OEM"]
    ],
    desc: "ابزار خم‌کن کابل مخصوص برقکاران برای شکل‌دهی سیم و کابل؛ سبک و دقیق با گارانتی ۳ ساله.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601524819051.html"
  },
  65: {
    cat: "wrench", catLabel: "آچارها",
    fa: "کشندهٔ یاتاقان هیدرولیک ۵ تنی YL-5T",
    en: "China Integral Manual Gear Puller 5 Ton Hydraulic Bearing Puller Tools",
    badge: "کشندهٔ یاتاقان",
    price: "$22", unit: "قیمت هر ست (۱ تا ۴۹ ست)",
    tiers: [["۱ تا ۴۹ ست", "$22 / ست"], ["۵۰ ست و بیشتر", "$20 / ست"]],
    moq: "۱ ست",
    chips: ["ظرفیت ۵ تن", "کشش عرضی تا ۲۰۰ میلی‌متر", "کشش طولی تا ۱۴۰ میلی‌متر", "کورس ۵۰ میلی‌متر", "۲ ست فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H6fbd50759bbf4e7bb5612029902ed95aH.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9ef8d96b24a749fb847e4547d02cfb42X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H38d196e2aa16457dad7cbfdcb53ebc3eS.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نام محصول", "کشندهٔ هیدرولیک دستی یکپارچه"], ["مدل", "YL-5T"],
      ["برند", "SUOLI"], ["حداکثر کشش عرضی", "۲۰۰ میلی‌متر"],
      ["حداکثر کشش طولی", "۱۴۰ میلی‌متر"], ["کورس", "۵۰ میلی‌متر"]
    ],
    desc: "کشندهٔ یاتاقان و چرخ‌دنده هیدرولیک دستی یکپارچه با ظرفیت ۵ تن؛ مناسب درآوردن یاتاقان‌ها و قطعات فشرده در تعمیرگاه‌ها و صنایع.",
    supplier: "Yuhuan Suoli Hydraulic Tools Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600978060780.html"
  },
  66: {
    cat: "wrench", catLabel: "آچارها",
    fa: "چکش چنگالی آمریکایی با دستهٔ فولادی XZJL-0023",
    en: "Factory Direct Wholesale High Quality XZJL-0023 American Type Claw Hammer with Steel Handle",
    badge: "چکش چنگالی فولادی",
    price: "$1.30", unit: "قیمت هر عدد (۳٬۰۰۰ تا ۴٬۹۹۹ عدد)",
    tiers: [["۳٬۰۰۰ تا ۴٬۹۹۹ عدد", "$1.30 / عدد"], ["۵٬۰۰۰ تا ۷٬۹۹۹ عدد", "$1.23 / عدد"], ["۸٬۰۰۰ تا ۹٬۹۹۹ عدد", "$1.18 / عدد"], ["۱۰٬۰۰۰ عدد و بیشتر", "$1.12 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["فولاد C-45 آهنگری‌شده", "سختی HRC ۴۸ تا ۵۲", "دسته پلاستیکی", "برند Eterna", "OEM / ODM"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H877aec4a94b94bf6afdd5729fa00b958U.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1UmSodAKWBuNjy1zjq6AOypXa0.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1d3vUKpXXXXacXFXXq6xXFXXXr.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "چکش چنگالی"], ["جنس دسته", "پلاستیک"],
      ["مدل", "XZJL-0023"], ["برند", "Eterna"],
      ["مبدأ", "شانگهای، چین"]
    ],
    desc: "چکش چنگالی آمریکایی با بدنهٔ فولاد C-45 آهنگری‌شده و سختی HRC ۴۸–۵۲؛ بادوام برای کارهای سنگین ساختمانی و نجاری.",
    supplier: "Pental Eterna Brushes & Tools Making Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1266494732.html"
  },
  67: {
    cat: "wrench", catLabel: "آچارها",
    fa: "چکش چنگالی با دستهٔ فایبرگلاس ضد لغزش",
    en: "Anti-slip TPR Coated Fiberglass Handle Smooth Face Straight Rip Claw Hammer",
    badge: "چکش فایبرگلاسی",
    price: "$3.49", unit: "قیمت هر ست (۱٬۰۰۰ تا ۹٬۹۹۹ ست)",
    tiers: [["۱٬۰۰۰ تا ۹٬۹۹۹ ست", "$3.49 / ست"], ["۱۰٬۰۰۰ ست و بیشتر", "$2.86 / ست"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["دستهٔ فایبرگلاس با روکش TPR", "ضد لغزش", "OEM / ODM", "۱ ست فروخته‌شده", "گواهی‌دار"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H7e84495678b24aacbe26153a741f1817R.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfb7a9b8547ff440b8cf548edcae0f64dX.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hde68af4608be46caabf6c5be085e99efc.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "چکش چنگالی"], ["جنس دسته", "فایبرگلاس با روکش TPR"],
      ["مدل", "2022120504"], ["سفارشی‌سازی", "OEM / ODM"]
    ],
    desc: "چکش چنگالی صاف با دستهٔ فایبرگلاس روکش‌دار TPR ضد لغزش؛ مناسب کارهای ساختمانی، نصب و تعمیرات.",
    supplier: "Jiangsu Hexon Imp. & Exp. Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600698525742.html"
  },

  /* ═══ رزین‌ها و ایزوگام ═══ */
  68: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "کفپوش اپوکسی خودتراز شونده با افکت مرمر — ضد لغزش",
    en: "Self-leveling Eco-friendly Marble-effect Anti-slip Wear-resistant Cement Floor Paint Epoxy Colored Sand Floor Coating",
    badge: "کفپوش اپوکسی مرمری",
    price: "$3.50", unit: "قیمت هر کیلوگرم (۲۰ تا ۹۹۹ کیلوگرم)",
    tiers: [["۲۰ تا ۹۹۹ کیلوگرم", "$3.50 / کیلوگرم"], ["۱٬۰۰۰ کیلوگرم و بیشتر", "$3 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["خودتراز شونده", "افکت مرمر", "ضد لغزش و مقاوم به سایش", "دوستدار محیط زیست RoHS", "۲۳۳ کیلوگرم فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb945e43e9ed14540a09f12b6ab8e972fJ.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc8885414b80443f39d8900263fc5cda63.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2960200b231f4ac1a36d9cb2a73ab3ddv.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "اپوکسی"], ["برند", "BZJ"],
      ["مبدأ", "جیانگ‌شی، چین"], ["روش اجرا", "قلم‌مو"],
      ["حداقل سفارش", "۲٬۰۰۰ کیلوگرم"]
    ],
    desc: "کفپوش اپوکسی خودتراز شونده با افکت مرمر و ماسه‌های رنگی؛ مقاوم به سایش، ضد لغزش و سازگار با محیط زیست (RoHS). مناسب کف سالن‌های صنعتی و تجاری.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601672317232.html"
  },
  69: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "رنگ ضدآب لاستیکی قرمز — آب‌بندی پشت‌بام و دیوار",
    en: "Modern Red Rubber Waterproof Paint for Outdoor Roof Water Stop Material for Building Warehouse",
    badge: "پوشش ضدآب لاستیکی",
    price: "$2.50", unit: "قیمت هر کیلوگرم (۲۰ تا ۹۹۹ کیلوگرم)",
    tiers: [["۲۰ تا ۹۹۹ کیلوگرم", "$2.50 / کیلوگرم"], ["۱٬۰۰۰ تا ۹٬۹۹۹ کیلوگرم", "$2.10 / کیلوگرم"], ["۱۰٬۰۰۰ کیلوگرم و بیشتر", "$1.80 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["ضدآب لاستیکی", "مناسب پشت‌بام و انبار", "دیوار خارجی", "شکل مایع", "مقاوم در برابر پیری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H28d3197e85684b61bb239bf57260faafn.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H398cee3850224f44997eff45997a7f48n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2c58d72ec4be4b1e82ec26eb8e0ce2139.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "لاستیک"], ["نوع", "پوشش ضدآب"],
      ["شکل", "مایع"], ["کاربرد", "پشت‌بام، انبار، دیوار خارجی"]
    ],
    desc: "رنگ ضدآب لاستیکی قرمز برای آب‌بندی پشت‌بام، انبارها و دیوارهای خارجی ساختمان‌ها؛ با دوام بالا و مقاومت در برابر پیری.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601600398939.html"
  },
  70: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "کفپوش اپوکسی براق با افکت مرمر — مناسب گاراژ و کارخانه",
    en: "OEM High-gloss Marble Effect Epoxy Floor Coating Paint Garage Floor Paint",
    badge: "کفپوش اپوکسی براق",
    price: "$3.50", unit: "قیمت هر کیلوگرم (۲۰ تا ۹۹۹ کیلوگرم)",
    tiers: [["۲۰ تا ۹۹۹ کیلوگرم", "$3.50 / کیلوگرم"], ["۱٬۰۰۰ کیلوگرم و بیشتر", "$3 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["براق", "افکت مرمر", "مناسب گاراژ و کارخانه", "ضدآب", "۱۶۴ کیلوگرم فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8d7d8cbcabd94a6296e6965ff4d6170cD.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha722f483e33746ad8645f130b4ee7338R.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb6f5743dbb2d4d9db3ab5c199e025ad9z.jpg_960x960q80.jpg"
    ],
    specs: [
      ["ماده اولیه", "اپوکسی"], ["برند", "BZJ"],
      ["مبدأ", "جیانگ‌شی، چین"], ["روش اجرا", "قلم‌مو"],
      ["حداقل سفارش", "۲٬۰۰۰ کیلوگرم"]
    ],
    desc: "کفپوش اپوکسی براق با افکت مرمر و مقاومت بالا در برابر ضربه؛ مناسب گاراژ، کارخانه‌ها و فضاهای پرتردد. امکان سفارشی‌سازی لوگو.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601597000096.html"
  },
  71: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "نوار ضدآب بوتیل با روکش آلومینیوم — تعمیر نشت پشت‌بام فلزی",
    en: "Waterproof Tape, Aluminum Foil Self Adhesive Sealing Tape for Metal Roof Leak Repair Butyl Hot Melt",
    badge: "نوار بوتیل فویل‌دار",
    price: "از $0.725", unit: "قیمت هر رول (سفارش عمده)",
    tiers: [["سفارش عمده", "$0.725 – $2.50 / رول"]],
    moq: "۲٬۰۰۰ رول",
    chips: ["روکش فویل آلومینیوم", "چسب گرم‌ذوب بوتیل", "تعمیر نشت پشت‌بام", "مقاوم در برابر پیری", "سفارشی‌سازی ضخامت"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcce5faee607f4041a9ac11ed3e9b509fi.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb1ed8129e7b74699be61268e17c83f5cM.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H12dc5fe75e7748f1bab6912993583e007.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "طول نمونه در آگهی ۵ متر و رنگ آبی ذکر شده؛ طول و رنگ سفارش تأیید شود."],
      ["جنس", "فویل آلومینیوم"], ["کاربرد", "ضدآب‌سازی پشت‌بام"],
      ["طول", "سفارشی"], ["ویژگی‌ها", "ضدآب، ضد پیری، مقاومت بالا"]
    ],
    desc: "نوار چسب خودچسب بوتیل گرم‌ذوب با روکش فویل آلومینیوم؛ مناسب تعمیر نشتی پشت‌بام‌های فلزی و آب‌بندی درزها.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601960138757.html"
  },
  72: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "درزگیر تزریقی پلی‌اورا BZJ-800 — آب‌بندی بتن، گارانتی ۵ ساله",
    en: "BZJ-800 High Strength Concrete Waterproofing Eco-Friendly Liquid Polyurea Grouting Sealant",
    badge: "پلی‌اورای تزریقی",
    price: "$2.70", unit: "قیمت هر کیلوگرم (۵۰۰ تا ۴٬۹۹۹ کیلوگرم)",
    tiers: [["۵۰۰ تا ۴٬۹۹۹ کیلوگرم", "$2.70 / کیلوگرم"], ["۵٬۰۰۰ تا ۹٬۹۹۹ کیلوگرم", "$2.40 / کیلوگرم"], ["۱۰٬۰۰۰ کیلوگرم و بیشتر", "$2.10 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["پلی‌اورا", "آب‌بندی بتن", "گارانتی ۵ ساله", "دوستدار محیط زیست", "شکل مایع"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/He38c957edd564b64b3e4743c1751c70aA.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdd76410f953c47038615a5638ea9ee27D.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hcbd0111530004a7e96565ab05b49cd8cD.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "پلی‌اورا"], ["کاربرد", "سازه‌های بتنی و ساختمان‌های اداری"],
      ["شکل", "مایع"], ["فرمت", "آب‌بند (Water Stop)"],
      ["گارانتی", "۵ ساله"]
    ],
    desc: "درزگیر تزریقی پلی‌اورا با مقاومت بالا برای آب‌بندی سازه‌های بتنی؛ دوستدار محیط زیست، بادوام و با گارانتی ۵ ساله. مناسب ترمیم ترک و نشتی سازه‌ها.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601781789643.html"
  },
  73: {
    cat: "resin", catLabel: "رزین‌ها و ایزوگام",
    fa: "پوشش ضدآب نانویی شفاف Merys — نمای بیرونی ساختمان",
    en: "High Quality Merys Transparent Waterproof Paint Outdoor Application Nano Coating",
    badge: "پوشش نانویی شفاف",
    price: "$2.30", unit: "قیمت هر کیلوگرم (۲۰ تا ۹۹۸ کیلوگرم)",
    tiers: [["۲۰ تا ۹۹۸ کیلوگرم", "$2.30 / کیلوگرم"], ["۹۹۹ کیلوگرم و بیشتر", "$2.10 – $1.90 / کیلوگرم"]],
    moq: "۲٬۰۰۰ کیلوگرم",
    chips: ["نانویی و شفاف", "کاربرد فضای باز", "اکریلیک خالص", "ضدآب نامرئی", "سفارشی‌سازی لوگو"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hea998145155c4899a5e951d1670e907dz.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0fd00de27ac14eb79c52d87c7f8b7cf6r.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfcabe66e06f247e3a246eaaa563a41d3I.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "امولسیون اکریلیک خالص"], ["کاربرد", "فضای باز"],
      ["نوع", "چسب ضدآب شفاف نمای بیرونی"], ["شکل", "مایع"]
    ],
    desc: "پوشش ضدآب نانویی کاملاً شفاف برای نمای بیرونی ساختمان؛ بدون تغییر ظاهر سطح، نفوذناپذیر در برابر آب باران و رطوبت.",
    supplier: "Jiangxi Zhengjie New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600978154667.html"
  },

  /* ═══ پنل‌های PVC ═══ */
  74: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "پنل دیواری PVC براق با طرح مرمر — ضدآب و ضد رطوبت",
    en: "High Glossy PVC Wall Panels with Marble Designs Waterproof Moisture-proof for Hotel and Office",
    badge: "پنل PVC طرح مرمر",
    price: "$2.99", unit: "قیمت هر مترمربع (۱٬۰۰۰ تا ۲٬۹۹۹ مترمربع)",
    tiers: [["۱٬۰۰۰ تا ۲٬۹۹۹ مترمربع", "$2.99 / مترمربع"], ["۳٬۰۰۰ مترمربع و بیشتر", "$1.99 / مترمربع"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["سطح براق", "طرح مرمر", "ضدآب و ضد رطوبت", "ضد اشتعال", "۲٬۱۲۶ مترمربع فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3f4260ce2fec4afd8913cda73b3844cey.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hff847ab0ce3542e590c10b145d9e180eD.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3782ca3b85f64b31a08e4933ef9d2eb4H.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "رنگ قابل سفارشی‌سازی است؛ وزن به ابعاد و ضخامت پنل بستگی دارد."],
      ["جنس", "پلاستیک (PVC)"], ["نصب", "آسان"],
      ["کاربرد", "هتل، دفتر و منزل"], ["ویژگی‌ها", "ضدآب، ضد اشتعال، ضد رطوبت، تمیزکاری آسان"],
      ["سطح", "براق صیقلی"]
    ],
    desc: "پنل دیواری PVC براق با طرح‌های مرمری؛ ضدآب، ضد رطوبت و ضد اشتعال با نصب آسان. مناسب هتل‌ها، دفاتر و فضاهای مسکونی. بیش از ۲٬۱۰۰ مترمربع فروش.",
    supplier: "Linyi Lusheng Decoration Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601439375261.html"
  },
  75: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "پنل دیواری PS ضد رطوبت — نصب آسان",
    en: "High Quality Moisture Resistant Eco Easy to Install Modern PS Wall Panel for House Decoration",
    badge: "پنل دیواری PS",
    price: "از $0.75", unit: "قیمت هر متر (سفارش عمده)",
    tiers: [["سفارش عمده", "$0.75 – $1.99 / متر"]],
    moq: "۲٬۰۰۰ متر",
    chips: ["ضد رطوبت", "ضد کپک و ضد الکتریسیته ساکن", "ضدآب و ضد اشتعال", "گارانتی ۵ ساله", "۱۲۱ عدد فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H40bbdf0075244e4293695df1bad31614u.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H44795edd74694fae85334c16ea9966acZ.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H92b37854104a45cc86ee8a5df599a386R.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "پلی‌استایرن (PS)"], ["مبدأ", "شاندونگ، چین"],
      ["کاربرد", "دیوار داخلی هتل، ویلا، آشپزخانه، حمام"], ["گارانتی", "۵ ساله"]
    ],
    desc: "پنل دیواری مدرن PS با خاصیت ضد رطوبت، ضد کپک و ضد اشتعال؛ نصب آسان و مناسب دکوراسیون داخلی منزل، هتل و ویلا.",
    supplier: "Linyi Lusheng Decoration Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601895553454.html"
  },
  76: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "پنل آکوستیک روکش‌دار چوبی — عایق حرارتی و صوتی",
    en: "Wood Veneer Faced Indoor Thermal Insulating Acoustic Wall Panel for Commercial Spaces",
    badge: "پنل آکوستیک چوبی",
    price: "از $5.99", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$5.99 – $12.99 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["روکش چوب", "جذب صدای بالا", "عایق حرارتی", "MDF", "۲۰ عدد فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb6b54aee7dce48d79eee7469fc2154b81.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H36798dee575a44da90c6d19b804e1aecF.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H79aba6c11eaa4cae8d3745a207e42202p.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "MDF با روکش چوب"], ["ویژگی‌ها", "عایق صوتی، جذب صدای مؤثر، دوستدار محیط زیست"],
      ["کاربرد", "هتل، ویلا، اداره، بیمارستان، سالن"], ["سبک", "مدرن"]
    ],
    desc: "پنل دیواری آکوستیک با روکش چوب طبیعی برای جذب صدا و عایق‌کاری حرارتی؛ مناسب سالن‌های کنفرانس، هتل‌ها و فضاهای اداری.",
    supplier: "Linyi Lusheng Decoration Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601935393042.html"
  },

  /* ═══ فیلترهای آب ═══ */
  77: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "فیلتر آب فوق‌العاده ریز خانگی ۵٬۰۰۰ لیتری — بدنه استیل، شیر خودکار",
    en: "5000LPH Whole House Stainless Steel Housing Ultrafiltration Water Filter Automatic Valve Head Backwash",
    badge: "فیلتر UF خانگی",
    price: "$136", unit: "قیمت هر عدد (۴ تا ۴۹ عدد)",
    tiers: [["۴ تا ۴۹ عدد", "$136 / عدد"], ["۵۰ تا ۹۹ عدد", "$133 / عدد"], ["۱۰۰ عدد و بیشتر", "$130 / عدد"]],
    moq: "۴ عدد",
    chips: ["دبی ۵٬۰۰۰ لیتر بر ساعت", "بدنه استیل", "شیر خودکار بک‌واش", "عمر فیلتر ۱۸ ماه", "امتیاز ۵.۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha86b8186b2b443d79747c4f6c385223eF.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb8b5780461984b4d90b55f24cead6109K.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H27df411f02e74510ba6c338b49457ec1z.png_960x960q80.jpg"
    ],
    specs: [
      ["مراحل تصفیه", "۱ مرحله"], ["دبی", "۵٬۰۰۰ لیتر بر ساعت"],
      ["عمر فیلتر UF", "۱۸ ماه"], ["نوع", "دیواری"],
      ["برند", "cheero"], ["کاربرد", "خانگی، هتل، تجاری"]
    ],
    desc: "فیلتر فوق‌العاده ریز (UF) کل خانه با بدنهٔ استیل و شیر خودکار بک‌واش؛ مناسب خانه، هتل و مصارف تجاری با دبی ۵٬۰۰۰ لیتر بر ساعت.",
    supplier: "Cheero Environmental Protection Technology (Shenzhen) Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601765038689.html"
  },
  78: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "فیلتر دوش دوبل زغالی با هشدار الکتریکی — حذف کلر",
    en: "Electric Double Filter Shower Head Activated Carbon Water Filter with Replaceable Chlorine Filter",
    badge: "فیلتر دوش زغالی",
    price: "$40", unit: "قیمت هر عدد (۱ تا ۹۹ عدد)",
    tiers: [["۱ تا ۹۹ عدد", "$40 / عدد"], ["۱۰۰ تا ۴۹۹ عدد", "$19 / عدد"], ["۵۰۰ عدد و بیشتر", "$18.50 / عدد"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["دو فیلتره", "زغال فعال", "حذف کلر", "هشدار تعویض فیلتر", "سازگار با همهٔ سردوش‌ها"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/HTB1d88paN2rK1RkSnhJq6ykdpXaK.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1YT8haLLsK1Rjy0Fbq6xSEXXav.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1zeBoaIrrK1RjSspaq6AREXXaJ.jpg_960x960q80.jpg"
    ],
    specs: [
      ["دبی", "3000 GPD"], ["جنس", "پلاستیک"],
      ["نوع", "زغال فعال"], ["منبع انرژی", "الکتریکی / دستی"],
      ["برند", "miniwell"], ["مبدأ", "گوانگ‌دونگ، چین"]
    ],
    desc: "فیلتر دوش دو مرحله‌ای با زغال فعال و کارتریج قابل تعویض برای حذف کلر و مواد مضر؛ مجهز به هشدار الکتریکی تعویض فیلتر و سازگار با تمام سردوش‌ها.",
    supplier: "Guangzhou Lanquan Household Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_60838759781.html"
  },
  79: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "یونیزه‌کنندهٔ آب قلیایی هوشمند — همراه کارتریج",
    en: "Water Ionizer Alkaline Intelligent Automatic with a Cartridge",
    badge: "یونیزه‌کنندهٔ آب",
    price: "از $100", unit: "قیمت هر عدد (سفارش عمده)",
    tiers: [["سفارش عمده", "$100 – $400 / عدد"]],
    moq: "۵۰ عدد",
    chips: ["قلیایی", "هوشمند خودکار", "همراه کارتریج", "برند miniwell", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/HTB1Qnx1KXXXXXbWXpXXq6xXFXXXY.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1V9XaKXXXXXX5XVXX760XFXXXE.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/HTB1Kd0CKXXXXXXhXXXX760XFXXXd.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "برای این دستگاه وزن و مشخصات انتخابی همراه کارتریج باید از فروشنده استعلام شود."],
      ["نوع", "یونیزه‌کننده"], ["برند", "miniwell"],
      ["کاربرد", "هتل، تجاری، خانگی"], ["منبع انرژی", "الکتریکی"],
      ["گارانتی", "۱ ساله"]
    ],
    desc: "دستگاه یونیزه‌کنندهٔ آب قلیایی هوشمند با کارتریج؛ مناسب هتل‌ها، مصارف تجاری و خانگی با گارانتی یک‌ساله.",
    supplier: "Guangzhou Lanquan Household Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_60470236732.html"
  },
  80: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "تصفیه‌آب RO زیرسینکی Nobana مدل ۸۰۰–۱۰۰۰G — بدون مخزن، خودتمیزشونده",
    en: "Nobana 800-1000G Household Under Sink Reverse Osmosis System Electric Self-Cleaning Water Purifier Tankless",
    badge: "تصفیه‌آب RO خانگی",
    price: "از $89", unit: "قیمت هر ست (سفارش عمده)",
    tiers: [["سفارش عمده", "$89 – $128 / ست"]],
    moq: "۱ ست",
    chips: ["۸۰۰ تا ۱٬۰۰۰ گالن در روز", "بدون مخزن", "خودتمیزشونده", "۵ مرحله تصفیه", "۱٬۱۱۷ دستگاه فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H228b46a4fd4f4bdcaa5f297489375792V.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb83bd8437ca347b6873ffac87363e797Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H75cefe20a4e74fe6a43cd2fc6db169deG.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "زیرسینکی"], ["دبی", "۱٬۰۰۰ گالن در روز"],
      ["عملکردها", "پایش TDS، خودتمیزشونده، نمایش عمر فیلتر، شیر هوشمند"],
      ["بدون مخزن", "بله"], ["عمر فیلتر", "۲۴ ماه"], ["گارانتی", "۳ ساله"]
    ],
    desc: "دستگاه تصفیه‌آب اسمز معکوس زیرسینکی Nobana با طراحی بدون مخزن، ۵ مرحله تصفیه تا دقت 0.0001 میکرون و قابلیت خودتمیزشوندگی؛ بیش از ۱٬۱۰۰ دستگاه فروش.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601381624555.html"
  },
  81: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "آبسردکن-آبگرمکن رومیزی Nobana با یخ‌ساز — صفحه لمسی",
    en: "Nobana Auto Self-Cleaning Smart Touch Screen Countertop Ice Maker Hot and Cold Water Dispenser",
    badge: "آبسردکن یخ‌ساز",
    price: "$413", unit: "قیمت هر عدد (۱ تا ۱۹ عدد)",
    tiers: [["۱ تا ۱۹ عدد", "$413 / عدد"], ["۲۰ تا ۴۹ عدد", "$380 / عدد"], ["۵۰ تا ۹۹ عدد", "$362 / عدد"], ["۱۰۰ عدد و بیشتر", "$345 / عدد"]],
    moq: "۱ عدد",
    chips: ["یخ‌ساز", "صفحه لمسی هوشمند", "خودتمیزشونده", "آب سرد و گرم", "۱٬۷۸۱ عدد فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H06ef232acbc84087b82dfa4e3a269113T.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H24285586a72b400db54a4ccda1d6d793I.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha09fce889652442aad6428b71c271671Q.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "سرد و گرم"], ["منبع انرژی", "الکتریکی"],
      ["جنس بدنه", "پلاستیک"], ["توان", "۲٬۲۰۰ وات"],
      ["برند", "Nobana یا OEM"], ["کاربرد", "هتل و منزل"]
    ],
    desc: "دستگاه آبسردکن-آبگرمکن رومیزی Nobana مجهز به یخ‌ساز، صفحه لمسی هوشمند و سیستم خودتمیزشونده؛ مناسب منزل و هتل. بیش از ۱٬۷۰۰ عدد فروش.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601831212219.html"
  },
  82: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "تصفیه‌آب RO زیرسینکی Nobana 600GPD — بدون مخزن",
    en: "Nobana 600GPD Electric Under Sink RO Water Purifier Tankless Design for Household Use",
    badge: "تصفیه‌آب RO 600GPD",
    price: "$343", unit: "قیمت هر ست (۱ تا ۱۹ ست)",
    tiers: [["۱ تا ۱۹ ست", "$343 / ست"], ["۲۰ تا ۴۹ ست", "$315 / ست"], ["۵۰ تا ۹۹ ست", "$300 / ست"], ["۱۰۰ ست و بیشتر", "$286 / ست"]],
    moq: "۱ ست",
    chips: ["۶۰۰ گالن در روز", "بدون مخزن", "پایش TDS", "شیر هوشمند", "دقت 0.0001 میکرون"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3564c9f764634b34b705ed394ff79eff1.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9cd7940034924b299b328f3907b93a71X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3504bc6cff2f4d7bb08938ec3f29775ae.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "زیرسینکی"], ["دبی", "۶۰۰ گالن در روز"],
      ["عملکردها", "پایش TDS، نمایش عمر فیلتر، شیر هوشمند"],
      ["بدون مخزن", "بله"], ["عمر فیلتر", "۲۴ ماه"]
    ],
    desc: "تصفیه‌آب اسمز معکوس زیرسینکی Nobana با دبی ۶۰۰ گالن در روز، طراحی بدون مخزن و دقت تصفیه 0.0001 میکرون؛ امتیاز ۵.۰ از خریداران.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600736360804.html"
  },
  83: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "تصفیه‌آب RO قلیایی Nobana 600GPD — خودتمیزشونده",
    en: "Nobana 600GPD Electric Self-Cleaning Alkaline Reverse Osmosis Under-Sink Water Purifier",
    badge: "تصفیه‌آب قلیایی",
    price: "$191", unit: "قیمت هر ست (۱ تا ۱۹ ست)",
    tiers: [["۱ تا ۱۹ ست", "$191 / ست"], ["۲۰ تا ۴۹ ست", "$175 / ست"], ["۵۰ تا ۹۹ ست", "$167 / ست"], ["۱۰۰ ست و بیشتر", "$159 / ست"]],
    moq: "۱ ست",
    chips: ["قلیایی", "خودتمیزشونده", "۵ مرحله تصفیه", "بدون مخزن", "۱۲۰ دستگاه فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H999395b72dec47a1836d779219f0d719r.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha4c0957ea0db491bb6081af18b2ecc5dH.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd6e5a39c9e3a4f27957f739063f5e230Q.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "زیرسینکی"], ["دبی", "۶۰۰ گالن در روز"],
      ["عملکردها", "پایش TDS، خودتمیزشونده، نمایش عمر فیلتر، شیر هوشمند"],
      ["بدون مخزن", "بله"], ["عمر فیلتر", "۲۴ ماه"]
    ],
    desc: "تصفیه‌آب اسمز معکوس قلیایی زیرسینکی Nobana با ۵ مرحله تصفیه و سیستم خودتمیزشونده؛ امتیاز ۵.۰ و مناسب مصرف روزانهٔ خانوار.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600648224466.html"
  },
  84: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "آبسردکن-آبگرمکن دیواری Nobana با UV — کوچک خودکار",
    en: "Nobana Electric UV Hot & Cold Mini Automatic Wall-Mounted Water Dispenser",
    badge: "آبسردکن دیواری UV",
    price: "$98", unit: "قیمت هر ست (۱ تا ۱۹ ست)",
    tiers: [["۱ تا ۱۹ ست", "$98 / ست"], ["۲۰ تا ۴۹ ست", "$90 / ست"], ["۵۰ تا ۹۹ ست", "$86 / ست"], ["۱۰۰ ست و بیشتر", "$82 / ست"]],
    moq: "۱ ست",
    chips: ["دیواری", "UV", "آب سرد و گرم", "پلاستیک گرید غذایی", "۱۱۳ عدد فروخته‌شده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hf71233a6c2944e9a97392b0b6c9a5fdfl.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb29fa6e592c6435c8e549ef77a56f95eK.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1869a954f70043cab2a24130632aff4d9.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "سرد و گرم"], ["منبع انرژی", "الکتریکی"],
      ["جنس بدنه", "پلاستیک گرید غذایی"], ["ولتاژ", "۲۲۰ تا ۲۴۰ ولت"],
      ["برند", "Nobana یا OEM"]
    ],
    desc: "آبسردکن-آبگرمکن دیواری کوچک Nobana با لامپ UV و قابلیت تأمین آب سرد و گرم؛ صرفه‌جویی در فضا و مناسب منزل و هتل.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601560564989.html"
  },
  85: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "تصفیه‌آب RO قابل حمل Nobana 75GPD — ۵ مرحله‌ای زیرسینکی",
    en: "Nobana 75GPD Portable 5 Stages Under Sink Reverse Osmosis System Water Purifier",
    badge: "تصفیه‌آب RO قابل حمل",
    price: "$70", unit: "قیمت هر عدد (۱ تا ۱۹ عدد)",
    tiers: [["۱ تا ۱۹ عدد", "$70 / عدد"], ["۲۰ تا ۴۹ عدد", "$64 / عدد"], ["۵۰ تا ۹۹ عدد", "$61 / عدد"], ["۱۰۰ عدد و بیشتر", "$58 / عدد"]],
    moq: "۱ عدد",
    chips: ["۷۵ گالن در روز", "۵ مرحله تصفیه", "خودتمیزشونده", "بدون مخزن", "دوستدار محیط زیست"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfd391b46c8c84210862058470016470ez.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hff28e1e7597b4fee84613415df37ca26x.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H775ce1fce3c740a2a67742cc378b0e96I.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "زیرسینکی"], ["دبی", "۷۵ گالن در روز"],
      ["عملکرد", "خودتمیزشونده"], ["بدون مخزن", "بله"],
      ["عمر فیلتر", "۲۴ ماه"]
    ],
    desc: "تصفیه‌آب اسمز معکوس قابل حمل Nobana با ۵ مرحله تصفیه و طراحی بدون مخزن؛ انتخابی اقتصادی برای مصارف خانگی.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600913100126.html"
  },
  86: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "تصفیه‌آب UF پنج‌مرحله‌ای استیل — مناسب فضای باز",
    en: "Household 5-Stage Stainless Steel UF Water Purifier with Ultra Filter Membrane Tankless for Outdoor Use",
    badge: "تصفیه‌آب UF استیل",
    price: "$52", unit: "قیمت هر عدد (۱ تا ۱۹ عدد)",
    tiers: [["۱ تا ۱۹ عدد", "$52 / عدد"], ["۲۰ تا ۴۹ عدد", "$47 / عدد"], ["۵۰ تا ۹۹ عدد", "$45 / عدد"], ["۱۰۰ عدد و بیشتر", "$43 / عدد"]],
    moq: "۱ عدد",
    chips: ["۵ مرحله تصفیه", "بدنه استیل", "بدون مخزن", "مناسب فضای باز", "عمر فیلتر ۲۴ ماه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8b9cd8f01c5b42d18525a23216364364S.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H971106383e694191822b2184cd23a6a5z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdeb3e43b3ddf41a3ac94ee8714d26676M.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی نرخ جریان ۹۰ لیتر در ساعت و همچنین ۶۰۰ گالن در روز نوشته؛ مقدار مدل انتخابی تأیید شود."],
      ["مراحل تصفیه", "۵ مرحله"], ["دبی", "۶۰۰ گالن در روز"],
      ["عمر فیلتر UF", "۲۴ ماه"], ["نوع", "زیرسینکی / رومیزی"],
      ["کاربرد", "گاراژ، هتل، منزل، فضای باز"]
    ],
    desc: "تصفیه‌آب فوق‌العاده ریز پنج‌مرحله‌ای با بدنهٔ استیل و طراحی بدون مخزن؛ مناسب فضای باز، گاراژ و مصارف خانگی.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601763497656.html"
  },
  87: {
    cat: "filter", catLabel: "فیلترهای آب",
    fa: "شیر آب الکترونیکی استیل ۳۰۴ با نمایشگر TDS — دو مسیره",
    en: "High Quality 2 Ways 304 Stainless Steel TDS Display Electronic Water Faucet",
    badge: "شیر هوشمند TDS",
    price: "$25", unit: "قیمت هر ست",
    tiers: [["سفارش عمده", "$25 / ست"]],
    moq: "۱۰۰ ست",
    chips: ["استیل ۳۰۴", "نمایشگر TDS", "دو مسیره", "نصب آسان", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3f1d64e7324f419d83007f4d5e6b9f7dB.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0459ecc3c0524a4692a756640b37aa09W.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdfdcb738dcc74fe58c060410842590b3g.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "جدول توضیحات آگهی مشخصات یک دستگاه تصفیه را نشان می‌دهد؛ مشخصات و وزن شیر جداگانه تأیید شود."],
      ["جنس", "استیل ۳۰۴"], ["نوع", "تصفیه‌کننده با شیر الکترونیکی"],
      ["کاربرد", "هتل و منزل"], ["ویژگی‌ها", "دوستدار محیط زیست، نصب آسان، هوشمند، ایمن"],
      ["گارانتی", "۱ ساله"]
    ],
    desc: "شیر آب الکترونیکی دو مسیره از جنس استیل ۳۰۴ با نمایشگر دیجیتال TDS؛ مناسب سیستم‌های تصفیه‌آب خانگی و هتلی.",
    supplier: "Shenzhen Nobana Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601452587130.html"
  },

  /* ═══ آسانسور ═══ */
  88: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "موتور گیرلس آسانسور Montanari — ماشین کششی",
    en: "Montanari Gearless Elevator Motor Elevator Traction Machine Motor",
    badge: "موتور گیرلس آسانسور",
    price: "از $500", unit: "قیمت هر دستگاه (سفارش عمده)",
    tiers: [["سفارش عمده", "$500 – $2,000 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["موتور گیرلس", "برند Montanari", "جنس فولاد", "گارانتی ۱ ساله", "پشتیبانی فنی آنلاین"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcbf7e20e3f1747ad8d33411ce0ed5e0cb.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H03c35d8e268943c9828706c039ce81ca5.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H02a1be298480432385eb58d4e3557b515.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "فولاد"], ["کاربرد", "آسانسور"],
      ["گارانتی", "۱ ساله"], ["سبک", "سنتی"],
      ["خدمات پس از فروش", "پشتیبانی فنی آنلاین"]
    ],
    desc: "موتور گیرلس ماشین کششی آسانسور از نوع Montanari با بدنهٔ فولادی؛ مناسب آسانسورهای مسافری و باری با گارانتی یک‌ساله.",
    supplier: "MERTI ELEVATOR (WUXI) CO., LTD.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601718496857.html"
  },
  89: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "موتور الکتریکی سه‌فاز زیمنس — پمپ، آسانسور، نوار نقاله",
    en: "Siemens Electric Motor 22kW AC 40hp Three Phase Induction Motor for Mixer Pump Lift Conveyor Elevator",
    badge: "موتور القایی زیمنس",
    price: "$50", unit: "قیمت هر دستگاه",
    tiers: [["سفارش عمده", "$50 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["برند زیمنس", "سه‌فاز", "۲۲ کیلووات / ۴۰ اسب", "۱٬۵۰۰ دور در دقیقه", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4d42f11e57594a6ba073d248d9fdc843A.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha9fc9664f1f347b9bd1747f8ff1a8d808.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha7cdf077ea1141418f9a762092efd5f6I.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل، توان و اصالت برند در سفارش باید از تأمین‌کننده تأیید شود."],
      ["ولتاژ", "۲۰۸ تا ۲۳۰/۲۴۰ ولت"], ["فاز", "سه‌فاز"],
      ["توان نامی", "۲۲ کیلووات"], ["دور نامی", "۱٬۵۰۰ دور در دقیقه"],
      ["برند", "Siemens"]
    ],
    desc: "موتور القایی سه‌فاز زیمنس با توان ۲۲ کیلووات؛ مناسب پمپ‌ها، میکسر، نوار نقاله، آسانسور و بالابرهای صنعتی.",
    supplier: "Victory Machinery Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601462235849.html"
  },
  90: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "قطعات آسانسور ساختمانی GOHIGHER SC200/200 — موتور و کابل",
    en: "GOHIGHER SC200/200 Construction Elevator Accessories Building Hoist Parts Cable Engine 2000kg",
    badge: "قطعات آسانسور ساختمانی",
    price: "$10", unit: "قیمت هر ست",
    tiers: [["سفارش عمده", "$10 / ست"]],
    moq: "۱ ست",
    chips: ["برند GOHIGHER", "ظرفیت ۲٬۰۰۰ کیلوگرم", "۲۲۰/۳۸۰ ولت", "گزارش تست ماشین‌آلات", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hace2cb391b57423e9a76760bf07d9a3eR.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd0a73a3e296a47c1b4072e12690a3096q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5e4354b563ab44859fc70da99b1122cfv.png_960x960q80.jpg"
    ],
    specs: [
      ["قطعه اصلی", "موتور"], ["برند", "GOHIGHER"],
      ["مبدأ", "پکن، چین"], ["ظرفیت نامی", "۲٬۰۰۰ کیلوگرم"],
      ["گارانتی", "۱ ساله"]
    ],
    desc: "قطعات آسانسور ساختمانی SC200/200 شامل موتور و کابل با ظرفیت ۲٬۰۰۰ کیلوگرم؛ مناسب بالابرهای ساختمانی مسافری و باری.",
    supplier: "Beijing Go Higher Construction Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600280478481.html"
  },
  91: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "غلتک نایلونی راهنمای بالابر مسافری — قطعه یدکی",
    en: "Passenger Hoist Cable Counter Roller Guide Roller Gate Roller Nylon Wheel Spare Parts",
    badge: "غلتک نایلونی",
    price: "$15", unit: "قیمت هر ست (۱ تا ۹ ست)",
    tiers: [["۱ تا ۹ ست", "$15 / ست"], ["۱۰ ست و بیشتر", "$12 / ست"]],
    moq: "۱ ست",
    chips: ["نایلونی", "غلتک راهنما و دروازه", "قطعات یدکی بالابر", "برند GOHIGHER", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ue1b7cf175fe6480885d5d60bc6574bc0X.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/U708d11fcb58a4b468e6655ccc9ee541fl.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Uc1ce0fe24cc843d2b5e0894154cb49ac6.jpeg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "نایلون"], ["کاربرد", "غلتک کابل، راهنما و دروازهٔ بالابر"],
      ["برند", "GOHIGHER"], ["مبدأ", "پکن، چین"],
      ["گارانتی", "۱ ساله"]
    ],
    desc: "غلتک‌های نایلونی راهنما و دروازه برای بالابرهای مسافری ساختمانی؛ قطعات یدکی با دوام و سازگار با سیستم‌های SC.",
    supplier: "Beijing Go Higher Construction Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1700006621328.html"
  },
  92: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "مکانیزم حرکتی آسانسور مسافری SC200/200 — موتور سه‌فاز",
    en: "SC200/200 Passenger Hoist Drive Mechanism Electric Motor Construction Elevator Gear 3 Phase Motor",
    badge: "مکانیزم حرکتی SC200/200",
    price: "$860", unit: "قیمت هر ست (۱ تا ۹ ست)",
    tiers: [["۱ تا ۹ ست", "$860 / ست"], ["۱۰ ست و بیشتر", "$780 / ست"]],
    moq: "۱ ست",
    chips: ["موتور سه‌فاز", "برند GOHIGHER", "ظرفیت ۲٬۰۰۰ کیلوگرم", "پروژه‌های بلندمرتبه", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Uab4a9b890c3044c4b78d00ee9efb830d0.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4b9bc347d3174f9ebcddf372c24899e3k.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdccf0c89f1e44df898d613fbf3ca6298Z.jpg_960x960q80.jpg"
    ],
    specs: [
      ["قطعه اصلی", "موتور"], ["برند", "GOHIGHER"],
      ["مبدأ", "پکن، چین"], ["ظرفیت نامی", "۲٬۰۰۰ کیلوگرم"],
      ["گارانتی", "۱ ساله"]
    ],
    desc: "مکانیزم حرکتی آسانسور مسافری SC200/200 با موتور سه‌فاز؛ مناسب پروژه‌های ساختمانی بلندمرتبه با ظرفیت ۲٬۰۰۰ کیلوگرم.",
    supplier: "Beijing Go Higher Construction Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1700006489567.html"
  },
  93: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "سیم‌بکسل آسانسور MRL قطر ۱۰ میلی‌متر — 8×19S+IWRC",
    en: "8*19S+IWRC MRL Elevator Rope 10mm Compact Traction Cable for Machine Roomless Lift System",
    badge: "سیم‌بکسل آسانسور",
    price: "$0.45", unit: "قیمت هر متر (۱٬۰۰۰ تا ۵٬۹۹۹ متر)",
    tiers: [["۱٬۰۰۰ تا ۵٬۹۹۹ متر", "$0.45 / متر"], ["۶٬۰۰۰ تا ۹٬۹۹۹ متر", "$0.42 / متر"], ["۱۰٬۰۰۰ متر و بیشتر", "$0.28 / متر"]],
    moq: "۲٬۰۰۰ متر",
    chips: ["قطر ۱۰ میلی‌متر", "ساختار 8×19S+IWRC", "گالوانیزه", "فولاد ۶۰/۷۰/۸۰", "آسانسور بدون موتورخانه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3fc7ffacd6d44a508ec187577255f3a05.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H47ebcab0f82349ea92356738a9d013bfi.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2018ec437b9648dfae0ba52c17f5665di.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "قطر، ساختار و مشخصات ایمنی سیم‌بکسل برای پروژه آسانسور باید تأیید شود."],
      ["درجه فولاد", "Steel 60"], ["گرید فولاد", "Steel 70/80"],
      ["تلورانس", "±5%"], ["نوع", "گالوانیزه"],
      ["آلیاژی", "غیرآلیاژی"]
    ],
    desc: "سیم‌بکسل فشردهٔ 8×19S+IWRC با قطر ۱۰ میلی‌متر مخصوص سیستم‌های آسانسور بدون موتورخانه (MRL)؛ گالوانیزه و پوشش‌دار.",
    supplier: "Nantong Solite Rope Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601927648113.html"
  },
  94: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "پنل دیواری کربن کریستال با ظاهر آلومینیوم برس‌خورده — روکش آسانسور",
    en: "Brushed Aluminum Look Carbon Crystal Wall Panel Waterproof Bamboo Charcoal Board for Hotel Elevator Cladding",
    badge: "پنل روکش آسانسور",
    price: "$2", unit: "قیمت هر مترمربع (۲ تا ۱۹۹ مترمربع)",
    tiers: [["۲ تا ۱۹۹ مترمربع", "$2 / مترمربع"], ["۲۰۰ مترمربع و بیشتر", "$1.80 / مترمربع"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["ظاهر آلومینیوم برس‌خورده", "ضدآب", "ذغال‌بامبو", "ضد حریق و مقاوم به حرارت", "ضخامت ۳٫۱ تا ۱۲ میلی‌متر"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H2cd6e900b9a84a42b0f296ba5f3a245dM.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb118612b2cfe4723a90a337580450121O.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H686d8da82b4d43e7891d0e01b57d82f5r.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "PVC"], ["ضخامت", "۳٫۱ تا ۱۲ میلی‌متر (سفارشی)"],
      ["خدمات پردازش", "برش و قالب‌گیری"], ["ویژگی‌ها", "ضد حریق، مقاوم به حرارت"],
      ["برند", "Hansolid"]
    ],
    desc: "پنل دیواری کربن کریستال با ظاهر آلومینیوم برس‌خورده از جنس ذغال‌بامبو؛ ضدآب و ضد حریق، مناسب روکش داخل کابین آسانسور هتل‌ها.",
    supplier: "Shanghai Hansolid Industrial Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602026478639.html"
  },
  95: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "پنل فرمان داخل کابین COP استیل ۳۰۴ — دکمه‌های مربعی",
    en: "Elevator 304 Stainless Steel COP Square Push Button Wall Mounted Car Operating Panel",
    badge: "پنل COP استیل",
    price: "$130", unit: "قیمت هر عدد (۲ تا ۱۹۹ عدد)",
    tiers: [["۲ تا ۱۹۹ عدد", "$130 / عدد"], ["۲۰۰ عدد و بیشتر", "$70 / عدد"]],
    moq: "۲ عدد",
    chips: ["استیل ۳۰۴", "دکمه‌های مربعی", "نصب دیواری", "گارانتی ۱ ساله", "مطابق استاندارد اتحادیهٔ اروپا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H6dee0203bbf84fe19aa05ca7023db359y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfd05259b60944726b36542d6e9c33a22F.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H500b214fbcd84479b621b32701a099c7s.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "هتل"], ["گارانتی", "۱ ساله"],
      ["سبک", "مدرن"], ["مبدأ", "چین"],
      ["خدمات پس از فروش", "پشتیبانی فنی آنلاین"]
    ],
    desc: "پنل فرمان داخل کابین (COP) از جنس استیل ۳۰۴ با دکمه‌های مربعی و نصب دیواری؛ مناسب آسانسورهای مسافری هتل‌ها و ساختمان‌های مدرن.",
    supplier: "Ningbo GNL Elevator Spare Parts Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600706260245.html"
  },
  96: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "پنل فرمان طبقه (LOP) لمسی با نمایشگر ۴٫۳ اینچی",
    en: "Wall Type Touch LOP with 4.3 inch Display Elevator Wall Mounted Touch Button LOP",
    badge: "پنل LOP لمسی",
    price: "$40", unit: "قیمت هر عدد (۱۰ تا ۴۹ عدد)",
    tiers: [["۱۰ تا ۴۹ عدد", "$40 / عدد"], ["۵۰ تا ۱۹۹ عدد", "$30 / عدد"], ["۲۰۰ تا ۴۹۹ عدد", "$24 / عدد"], ["۵۰۰ عدد و بیشتر", "$20 / عدد"]],
    moq: "۱۰ عدد",
    chips: ["لمسی", "نمایشگر ۴٫۳ اینچی رنگی", "جنس اکریلیک", "ولتاژ ۲۲۰/۳۸۰ ولت", "آسانسور مسافری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Sdb252adc579243f1a2b659de3f598f6fl.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/S00c18944230643ab968428f2d8b3ae2fS.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/S5e21d5985c1b4db392d379dbca264189W.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "آسانسور خانگی، هتل، ویلا، بیمارستان"], ["نوع آسانسور", "مسافری"],
      ["جنس", "اکریلیک"], ["ولتاژ", "۲۲۰ / ۳۸۰ ولت"],
      ["نوع حرکت", "کششی (TRACTION)"]
    ],
    desc: "پنل فرمان طبقهٔ لمسی با نمایشگر رنگی ۴٫۳ اینچی؛ مناسب آسانسورهای مسافری هتل‌ها، بیمارستان‌ها و ساختمان‌های مسکونی.",
    supplier: "Ningbo GNL Elevator Spare Parts Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_10000030122846.html"
  },
  97: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "پنل COP/LOP آسانسور با دکمه‌های هوشمند — طراحی جدید",
    en: "Elevator Lift COP LOP with Smart Push Button Display Type Panel New Design",
    badge: "پنل دکمه‌های هوشمند",
    price: "$25", unit: "قیمت هر عدد (۵۰ تا ۱۹۹ عدد)",
    tiers: [["۵۰ تا ۱۹۹ عدد", "$25 / عدد"], ["۲۰۰ عدد و بیشتر", "$20 / عدد"]],
    moq: "۵۰ عدد",
    chips: ["دکمه‌های هوشمند", "طراحی جدید", "مطابق استاندارد اتحادیهٔ اروپا", "گارانتی ۱ ساله", "ارسال اقتصادی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H445ae3ccd393416a83bf44166fe200adS.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H445ae3ccd393416a83bf44166fe200adS.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H445ae3ccd393416a83bf44166fe200adS.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "هتل"], ["گارانتی", "۱ ساله"],
      ["سبک", "مدرن"], ["مبدأ", "ژجیانگ، چین"],
      ["خدمات پس از فروش", "پشتیبانی فنی آنلاین"]
    ],
    desc: "پنل‌های COP و LOP آسانسور با دکمه‌های هوشمند و نمایشگر در طراحی جدید؛ مطابق استانداردهای اتحادیهٔ اروپا با گارانتی یک‌ساله.",
    supplier: "Ningbo GNL Elevator Spare Parts Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601202195145.html"
  },
  98: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "پنل لمسی LED آسانسور — کنترل هوشمند کابین",
    en: "LED Elevator Touch Screen Panel Smart Touch Control Operating Panel for Passenger Lift",
    badge: "پنل لمسی LED",
    price: "$129", unit: "قیمت هر عدد (۱ تا ۴ عدد)",
    tiers: [["۱ تا ۴ عدد", "$129 / عدد"], ["۵ تا ۱۹ عدد", "$119 / عدد"], ["۲۰ تا ۴۹ عدد", "$109 / عدد"], ["۵۰ عدد و بیشتر", "$99.50 / عدد"]],
    moq: "۱ عدد",
    chips: ["صفحه لمسی LED", "بدنه استیل", "گارانتی ۱ ساله", "قطعات یدکی رایگان", "سبک مدرن"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H67719bd48f434843807c242c7bf7a76dg.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha14403ab075b43f0a2bb2b5bbd87fb1dQ.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1cc3869cabef4f36b1ec87c2449c6863g.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ابعاد، رنگ نمایشگر و ولتاژ بسته به مدل متفاوت است؛ سازگاری با کنترلر تأیید شود."],
      ["جنس", "فلز / استیل"], ["کاربرد", "هتل، آپارتمان، ویلا، بیمارستان"],
      ["گارانتی", "۱ ساله"], ["سبک", "مدرن"],
      ["خدمات پس از فروش", "پشتیبانی فنی آنلاین + قطعات یدکی رایگان"]
    ],
    desc: "پنل کنترل لمسی LED آسانسور مسافری با بدنهٔ استیل و رابط کاربری هوشمند؛ مناسب هتل‌ها، آپارتمان‌ها و مراکز درمانی.",
    supplier: "Shanghai Fifty Meters Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601934381654.html"
  },
  99: {
    cat: "elevator", catLabel: "آسانسور",
    fa: "موتور کششی گیرلس VVVF — بازسازی آسانسور مسافری و باری",
    en: "High Torque VVVF Gearless Traction Motor Custom Elevator Machine for Passenger Cargo Lift Modernization",
    badge: "موتور کششی VVVF",
    price: "$1,280", unit: "قیمت هر دستگاه (۱ دستگاه)",
    tiers: [["۱ دستگاه", "$1,280 / دستگاه"], ["۲ تا ۴ دستگاه", "$1,220 / دستگاه"], ["۵ تا ۹ دستگاه", "$1,160 / دستگاه"], ["۱۰ دستگاه و بیشتر", "$1,090 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["گیرلس VVVF", "گشتاور بالا", "گارانتی ۲ ساله", "بازسازی پروژه‌ها", "بدنه فولادی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hd5a3a562b24e48d1b35b7e307dccdf22z.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9a95e23fb5ad474a9b55d6dce489535cH.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H20b6c8d1a1a2496693fc3022f17c7613C.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "فلز / فولاد"], ["کاربرد", "هتل، ویلا، آپارتمان، بیمارستان"],
      ["گارانتی", "۲ ساله"], ["سبک", "مدرن"],
      ["خدمات پس از فروش", "پشتیبانی فنی آنلاین + تعویض و بازگشت"]
    ],
    desc: "موتور کششی گیرلس VVVF با گشتاور بالا برای آسانسورهای مسافری و باری؛ مناسب پروژه‌های بازسازی و نوسازی با گارانتی ۲ ساله.",
    supplier: "Shanghai Fifty Meters Trading Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601939598799.html"
  },
  101: {
    cat: "valve", catLabel: "شیرالات",
    fa: "پنل دوش ترموستاتیک استیل با نور LED — بارانی و جت ماساژ",
    en: "Thermostatic Stainless Steel Shower Panel LED Rainfall Jet Massage Wall Mounted Polished Triple Handle Bathroom",
    badge: "ترموستاتیک LED",
    price: "$45", unit: "قیمت هر عدد",
    tiers: [[50, "$45"], [200, "$44"], [500, "$43"]],
    moq: "۵۰ عدد",
    chips: ["استیل ضدزنگ", "ترموستاتیک", "نور LED", "جت ماساژ"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H2a74439e0a094b5582ec5a9ae28e7c43w.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He8a843a323da44abaf4668d43eea1461N.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7d0a9268a5dd43fb8b191d49f6e9d25di.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی نصب دیواری، مغزی سرامیکی و سه دسته را ذکر کرده؛ رنگ، جنس و اقلام سفارش تأیید شود."],
      ["جنس", "استیل ضدزنگ"], ["شکل سردوش", "مربع"], ["پرداخت سطح", "استیل صیقلی"],
      ["نوع نصب", "دیواری"], ["ویژگی", "ست دوش، شیر ترموستاتیک"], ["گارانتی", "۳ ساله"]
    ],
    desc: "پنل دوش ترموستاتیک استیل با سردوش بارانی، جت‌های ماساژ و نور LED؛ نصب دیواری با سه دستهٔ مستقل برای هتل‌ها، ویلا و سرویس‌های لوکس.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772207332.html"
  },
  103: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر ظرفشویی فنری استیل ۳۰۴ با شلنگ کششی — سرد و گرم",
    en: "Rotating Ceramic Pull Spring Stainless Steel Kitchen Cold Hot Water Tap Sink Pulldown Stainless Steel Kitchen Faucet",
    badge: "فنری کششی",
    price: "از $9", unit: "قیمت هر عدد (بسته به رنگ: $9 تا $10)",
    tiers: [["سفارش عمده", "$9 – $10 / عدد"]],
    moq: "۱ عدد",
    chips: ["استیل ۳۰۴", "شلنگ کششی", "چرخش ۳۶۰ درجه", "سرد و گرم"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3f9fd18ea98940d6979af30b7e09350e6.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha7e3b4dc123b47598181d922d4a15fe6a.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc153a938de3644fabb79bd14ae66c687F.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی مدل WX235 با چرخش ۳۶۰ درجه و مغزی سرامیکی را ذکر می‌کند؛ جنس و اقلام مدل تأیید شود."],
      ["کاربرد", "شیر ظرفشویی و سینک"], ["جنس", "استیل ۳۰۴"], ["نوع نصب", "روکار"],
      ["تعداد دسته", "۱ دسته"], ["ویژگی", "شلنگ کششی، چرخش ۳۶۰ درجه"]
    ],
    desc: "شیر سینک آشپزخانه با بدنهٔ استیل ۳۰۴، شلنگ کششی فنری و چرخش ۳۶۰ درجه؛ مناسب سینک‌های خانگی و حرفه‌ای با آب سرد و گرم.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772800434.html"
  },
  104: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی مات مشکی تک‌دسته — نصب روکار با صفحهٔ تکمیلی",
    en: "Matte Black Bathroom Basin Faucet Single Handle Mixer Tap Square Deck Mounted Wash Hand Tap With Extension Cover Plate and Water",
    badge: "مات مشکی",
    price: "$4.75", unit: "قیمت هر ست",
    tiers: [[1, "$4.75"], [100, "$4.15"], [1000, "$3.80"]],
    moq: "۱ ست",
    chips: ["بدنه استیل", "تک‌دسته", "نصب روکار", "کنترل مصرف"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H5ac67658c35a45a4ac691216663f3693j.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H131db561933d4f4b9e15f6fec70cbfa3C.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf6fac445a3d044f18b254b7861e10bb4S.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی مدل 8028B، نصب تک‌سوراخ و مغزی سرامیکی را ذکر می‌کند؛ نوع کنترل و جنس تأیید شود."],
      ["کاربرد", "روشویی، هتل، آپارتمان، بیمارستان"], ["جنس", "استیل ضدزنگ"], ["نوع نصب", "روکار"],
      ["تعداد دسته", "تک‌دسته"], ["نوع", "شیر روشویی"], ["ویژگی", "کنترل مصرف آب"]
    ],
    desc: "شیر روشویی مات مشکی با طراحی مربعی و نصب روکار؛ به‌همراه صفحهٔ تکمیلی و شیلنگ‌های اتصال، مناسب پروژه‌های هتلی و مسکونی.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601919179045.html"
  },
  105: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست شاور توالت دیواری با شیر برنجی — اکو و نصب آسان",
    en: "Modern Eco-Friendly Wall-Mounted Handheld Bidet Sprayer Set with Brass Faucet for Toilet Hotel Bathroom Kitchen & Apartment Use",
    badge: "شیر برنجی",
    price: "$15", unit: "قیمت هر عدد",
    tiers: [[1, "$15"], [100, "$14.90"], [500, "$14.50"], [1000, "$14"]],
    moq: "۱ عدد",
    chips: ["شیر برنجی", "نصب دیواری", "دوستدار محیط زیست", "نصب آسان"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfc385bc553c84e6a91d6e3764e3092d7B.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha74a6991dd794a4fa37b1edcf52edb38s.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H288139df94d043f68b98cf9e7f2204c7E.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "برنج"], ["نوع نصب", "دیواری"], ["نوع", "شاور توالت دستی"],
      ["شکل", "گرد"], ["ویژگی", "سازگار با محیط زیست، نصب آسان"]
    ],
    desc: "ست شاور توالت دیواری با شیر برنجی و نازل دستی؛ مناسب منازل، هتل‌ها و آپارتمان‌ها با نصب سریع و مصرف بهینهٔ آب.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772089608.html"
  },
  107: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی کششی مشکی با نمایشگر LED — پاشش چرخشی",
    en: "Black Pull Out Basin Mixer Faucet LED Display Swivel Spray Single Handle Deck Mounted for Bathroom Sink",
    badge: "نمایشگر LED",
    price: "$26", unit: "قیمت هر عدد",
    tiers: [[1, "$26"]],
    moq: "۱ عدد",
    chips: ["شلنگ کششی", "نمایشگر LED", "پاشش چرخشی", "گارانتی ۵ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H5027e381f1e4422caf42d81aa4d54e27i.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb094733eefdf4f57b57b7d95a5e6f208J.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H00fd5d27bda14c48a2ae96718ab0a80fx.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل DL-0519 و جنس آلیاژ روی در آگهی ذکر شده؛ اقلام بسته تأیید شود."],
      ["نوع نصب", "روکار"], ["سبک طراحی", "مدرن"], ["سوراخ نصب", "تک‌سوراخ"],
      ["ویژگی", "شلنگ کششی، نور LED، کنترل مصرف"], ["گارانتی", "۵ ساله"]
    ],
    desc: "شیر روشویی کششی مشکی با نمایشگر LED دما و پاشش چرخشی؛ طراحی مدرن تک‌دسته برای سینک‌های روشویی مدرن.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772739459.html"
  },
  108: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شاور توالت دستی با میکسر آب گرم و سرد — برنجی و ABS",
    en: "Handheld Bidet Sprayer Brass and ABS Material Hot and Cold Water Mixing Valve for Bathroom Use",
    badge: "میکسر گرم و سرد",
    price: "$12", unit: "قیمت هر عدد",
    tiers: [[2, "$12"], [50, "$11.90"], [100, "$11.30"], [500, "$10.80"]],
    moq: "۲ عدد",
    chips: ["بدنه برنجی", "میکسر گرم و سرد", "خودشویی نازل", "نصب دیواری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H33c967181e804641a6be5aa82a50efd68.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8a189ef5b6824eaebddf38055708e015d.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfb060da6f9e246fe96416b6fe9836fb6d.png_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "برنج"], ["نوع نصب", "دیواری"], ["شکل", "مستطیل"],
      ["ویژگی", "نصب آسان، خودشویی نازل، سازگار با محیط زیست"], ["کاربرد", "حمام و سرویس بهداشتی"]
    ],
    desc: "شاور توالت دستی با میکسر آب گرم و سرد و بدنهٔ برنجی/ABS؛ نصب دیواری آسان با نازل خودشویی.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601648173491.html"
  },
  110: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست دوش ۴ کارهٔ هتلی ویلایی — مات مشکی با ریل و دو دسته",
    en: "Modern 4-Function Hotel Villa Shower Set Dual Handle Slide Bar Soft Spray Rainfall Ceramic Matte Black Bathroom Faucet System",
    badge: "۴ کاره مات مشکی",
    price: "$14", unit: "قیمت هر عدد",
    tiers: [[1, "$14"], [1000, "$13.07"], [50000, "$13"]],
    moq: "۱ عدد",
    chips: ["۴ کاره", "دو دسته", "ریل تنظیم", "سردوش مربع"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H67d6ed26766545a1a0b880739258ea588.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H98107178f05340d9949e97d009b24296e.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9a1ef31d69e345fd93b1c0ccf2f97650D.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "فلز"], ["شکل سردوش", "مربع"], ["پرداخت سطح", "مات مشکی"],
      ["نوع نصب", "دیواری"], ["ویژگی", "آب سرد و گرم"], ["گارانتی", "۳ ساله"]
    ],
    desc: "ست دوش چهارکاره با سردوش بارانی، پاشش نرم، دستهٔ دوم و ریل تنظیم ارتفاع؛ پرداخت مات مشکی مناسب هتل‌ها و ویلاها.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772178262.html"
  },
  100: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست دوش بارانی پیانویی لوکس با نمایشگر LCD — مات مشکی",
    en: "Luxury Metal Piano Rain Shower Mixer Faucet Set with LCD Display Bathroom Shower System for Hotel Home",
    badge: "پیانویی LCD",
    price: "$18.90", unit: "قیمت هر عدد",
    tiers: [[1, "$18.90"]],
    moq: "۱ عدد",
    chips: ["نمایشگر LCD", "ترموستاتیک", "بدنه آلومینیومی", "مات مشکی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H04f11a546b87427cb1d17de8f3d114e0i.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6af928ebb782431bb918c9e30a0a35469.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He7fee430b96445f283487058ebf18924k.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "حمام"], ["جنس", "آلومینیوم"], ["ویژگی", "شیر ترموستاتیک"],
      ["نوع", "ست دوش"], ["پرداخت سطح", "مات مشکی"], ["سبک", "مدرن"]
    ],
    desc: "ست دوش بارانی لوکس با کلیدهای پیانویی و نمایشگر LCD دما؛ بدنهٔ آلومینیومی مات مشکی مناسب هتل‌ها و منازل لوکس.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601761744870.html"
  },
  102: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست دوش دوکارهٔ مات مشکی دیواری — بارانی و آبشاری",
    en: "2 Function Matte Black Wall Mounted Shower System, Rainfall & Waterfall Bathroom Shower Set for Hotel Project Wholesale OEM",
    badge: "دوکاره آبشاری",
    price: "$50", unit: "قیمت هر عدد",
    tiers: [[2, "$50"], [50, "$49"], [200, "$48"]],
    moq: "۲ عدد",
    chips: ["برنج و استیل", "بارانی و آبشاری", "پرفشار", "فیلتردار"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4cd8c96611bc403492787c454ad48b04O.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd94be9eeb38d47ebb3009c2fc788dceec.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H62bf0a890579444d8a16b2d74b584c99G.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "جنس در آگهی برنج و استیل ذکر شده؛ طرح و مشخصات دقیق مدل انتخابی تأیید شود."],
      ["جنس", "برنج و استیل ضدزنگ"], ["شکل سردوش", "مثلثی"], ["پرداخت سطح", "برنجی"],
      ["نوع نصب", "دیواری"], ["ویژگی", "ترموستاتیک، پرفشار، آبشاری، فیلتردار"], ["گارانتی", "۵ ساله"]
    ],
    desc: "ست دوش دوکاره با خروجی بارانی و آبشاری، شیر ترموستاتیک و فیلتر داخلی؛ پرداخت مات مشکی با ۵ رنگ بدنه، مناسب پروژه‌های هتلی.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772424310.html"
  },
  109: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست دوش آب سرد گان‌متال — سردوش مربع با کلید پیانویی",
    en: "Single Cold Water Shower Set Brushed Gunmetal Square Rainfall Head Hand Shower Riser Rail with Piano Key Diverter",
    badge: "گان‌متال برس‌خورده",
    price: "$11.90", unit: "قیمت هر عدد",
    tiers: [[1, "$11.90"]],
    moq: "۱ عدد",
    chips: ["گان‌متال برس‌خورده", "کلید پیانویی", "ریل تنظیم", "گارانتی ۵ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hf8c8bf5ca81f475695ccb756340124d0X.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H00e8683d967e4a289de7b3b9a825d3501.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He7ef5aaa8d2344359ba14637301f28eaD.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "عنوان آگهی آب سرد و بخش مشخصات شیر ترموستاتیک ذکر می‌کند؛ نوع ورودی و عملکرد از فروشنده تأیید شود."],
      ["جنس", "آلومینیوم"], ["شکل سردوش", "مربع"], ["پرداخت سطح", "نیکل برس‌خورده"],
      ["نوع نصب", "دیواری"], ["ویژگی", "کنترل مصرف، ترموستاتیک"], ["گارانتی", "۵ ساله"]
    ],
    desc: "ست دوش تک‌شاخه با سردوش مربع بارانی، دوش دستی، ریل تنظیم ارتفاع و کلید توزیع پیانویی؛ پرداخت گان‌متال برس‌خورده.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601970225965.html"
  },
  111: {
    cat: "valve", catLabel: "شیرالات",
    fa: "پنل دوش ترموستاتیک روکار برنجی — بارانی، دستی و ریلی",
    en: "Thermostatic Exposed Shower Panel Rainfall Shower Head Handheld Sprayer Mixer Faucet Brass Bathroom Shower Set with Slide Bar",
    badge: "ترموستاتیک روکار",
    price: "$129", unit: "قیمت هر ست",
    tiers: [[1, "$129"], [20, "$128"], [100, "$126"], [500, "$116"]],
    moq: "۱ ست",
    chips: ["بدنه برنجی", "ترموستاتیک", "شیر حسگری", "ریل تنظیم"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hebacffd1cf4843fd945380cd7b9b66cdk.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfebf833112b34ac9a15fc0a22553d8eez.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1b569cb4257849799e13ba65440ad7589.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل 8856 و بدنه برنجی در آگهی ذکر شده؛ نوع نصب و تعداد ست در بسته تأیید شود."],
      ["جنس", "برنج"], ["شکل سردوش", "مستطیل"], ["پرداخت سطح", "برنج و استیل"],
      ["ویژگی", "شیر حسگری، ترموستاتیک"], ["گارانتی", "۳ ساله"], ["دبی", "۱.۶ تا بیش از ۷ گالن بر دقیقه"]
    ],
    desc: "پنل دوش روکار ترموستاتیک با بدنهٔ برنجی، سردوش بارانی، دوش دستی و ریل تنظیم؛ مناسب پروژه‌های هتلی و لوکس.",
    supplier: "Quanzhou Rongxin Sanitary Ware Group Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601511926364.html"
  },
  112: {
    cat: "valve", catLabel: "شیرالات",
    fa: "سیستم دوش لوکس ۴ کارهٔ ترموستاتیک — ماساژ شانه و نمایشگر LED",
    en: "Luxury Shower System Thermostatic with 4 Functions Shoulder Massage Jet Spray Digital Display LED Light Brass Piano Buttons",
    badge: "ماساژ شانه LED",
    price: "از $95.80", unit: "قیمت هر ست (بسته به مدل: $95.80 تا $99.80)",
    tiers: [["سفارش عمده", "$95.80 – $99.80 / ست"]],
    moq: "۱ ست",
    chips: ["۴ کاره", "ماساژ شانه و کمر", "نمایشگر LED", "کلیدهای برنجی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H82f31aa602724356907d41c61c5c187fU.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9f7de78096524fc189ae8e5f0b9b804ap.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hedcc915249084e4bb781c441d1ce5b63e.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل 8833 و مغزی سرامیکی در آگهی ذکر شده؛ عملکرد ترموستات و اجزا تأیید شود."],
      ["جنس", "برنج"], ["شکل سردوش", "مستطیل"], ["پرداخت سطح", "برنج و استیل"],
      ["نوع نصب", "دیواری"], ["ویژگی", "شیر حسگری، ترموستاتیک"], ["گارانتی", "۳ ساله"]
    ],
    desc: "سیستم دوش لوکس چهارکاره با جت‌های ماساژ شانه و کمر، نمایشگر LED و کلیدهای پیانویی برنجی؛ شیر ترموستاتیک با بدنهٔ تمام‌برنجی.",
    supplier: "Quanzhou Rongxin Sanitary Ware Group Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601226234359.html"
  },
  106: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شاور توالت دیواری مات مشکی خودشویی — دو حالت پرفشار",
    en: "Matte Black Self-Cleaning Wall Mounted Bidet Toilet Shower Sprayer Dual Mode High Pressure Stainless Steel",
    badge: "خودشویی پرفشار",
    price: "$8", unit: "قیمت هر عدد",
    tiers: [[2, "$8"]],
    moq: "۲ عدد",
    chips: ["بدنه استیل", "خودشویی", "دو حالت پرفشار", "مات مشکی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H06e2fa20e0dc402a97657ea4227ff86dG.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H977a751d703f4fb1af1872b1731a2d74p.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0cef13a94a5641a78bd6ae53e738d4e1P.jpg_960x960q80.jpg"
    ],
    specs: [
      ["جنس", "استیل ضدزنگ"], ["نوع نصب", "دیواری"], ["نوع", "شاور توالت"],
      ["شکل", "گرد"], ["ویژگی", "نصب آسان، دو حالت پرفشار"]
    ],
    desc: "شاور توالت دیواری مات مشکی با قابلیت خودشویی نازل و دو حالت پاشش پرفشار؛ بدنهٔ استیل مناسب هتل‌ها و منازل مدرن.",
    supplier: "Wenzhou Jiayu Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601772082611.html"
  },
  114: {
    cat: "valve", catLabel: "شیرالات",
    fa: "ست جاشنی و حوله‌خور آلومینیومی مشکی طلایی — ۳ تا ۶ تکه",
    en: "Black Gold Aluminum Towel Rack Set Bath Hardware Sets Bathroom Accessories Set",
    badge: "مشکی طلایی",
    price: "از $3.85", unit: "قیمت هر ست (بسته به تعداد تکه: $3.85 تا $31.57)",
    tiers: [["سفارش عمده", "$3.85 – $31.57 / ست"]],
    moq: "۲ ست",
    chips: ["آلومینیومی", "مشکی طلایی", "نصب دیواری", "۳ تا ۶ تکه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H684c3e571a9740e68bb52d6d75e58aa7C.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha3ae59ae3f6541ffaff3106b56e82f00s.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H14674c7eede741b2bfca305cea3b23f4J.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی ست‌های متفاوت و بدنه آلومینیومی دارد؛ تعداد قطعات و روش نصب مدل انتخابی تأیید شود."],
      ["جنس", "آلومینیوم"], ["پرداخت سطح", "صیقلی"], ["نوع نصب", "دیواری"],
      ["کاربرد", "هتل، حمام، پذیرایی"], ["شکل", "مستطیل"], ["ویژگی", "دوستدار محیط زیست"]
    ],
    desc: "ست اکسسوری حمام مشکی طلایی شامل حوله‌خور، جاشنی، جای رول، قلاب و سبد؛ بدنهٔ آلومینیومی صیقلی با نصب دیواری، مناسب هتل‌ها.",
    supplier: "Xiamen Wenxingshang Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601807959990.html"
  },
  115: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر آبگرم فوری برقی ۳۴۰۰ وات با نمایشگر دیجیتال — بدون نیاز به نصب",
    en: "Instant Hot Water Faucet 3400W Flow-Through Heating Tap Smart Digital Display No Installation Required",
    badge: "آبگرم فوری ۳۴۰۰ وات",
    price: "از $24.55", unit: "قیمت هر عدد (بسته به مدل: $24.55 تا $27.55)",
    tiers: [["سفارش عمده", "$24.55 – $27.55 / عدد"]],
    moq: "۵ عدد",
    chips: ["آبگرم فوری", "نمایشگر دیجیتال", "شلنگ کششی", "چرخش ۳۶۰ درجه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H2ecf275705624e89a75df573ba236b22W.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7b122b251bc443ebb1a1554071881332p.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He04a29a3c1194688a440ab8ce93ae9f9I.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "توان ۳۴۰۰ وات طبق عنوان آگهی است؛ ولتاژ، حفاظت برق و الزامات نصب ایمن باید پیش از خرید تأیید شود."],
      ["کاربرد", "آشپزخانه، سینک، هتل"], ["جنس", "ABS"], ["نوع نصب", "روکار"],
      ["ویژگی", "شیر برقی، چرخش ۳۶۰ درجه، شلنگ کششی، نور LED"], ["سوراخ نصب", "۱"]
    ],
    desc: "شیر آبگرم فوری برقی ۳۴۰۰ وات با نمایشگر دیجیتال دما؛ بدون نیاز به مخزن و نصب‌کاری، مناسب آشپزخانه و سرویس‌های هتلی.",
    supplier: "Xiamen Wenxingshang Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601961099446.html"
  },
  116: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی آبشاری LED طلایی — نور دمای رنگی، میکسر سرد و گرم",
    en: "LED Waterfall Basin Faucet Gold Short Model Hot Cold Mixing Single Hole Bathroom Sink Tap with Color Temperature Light",
    badge: "آبشاری LED",
    price: "از $16.84", unit: "قیمت هر عدد (بسته به مدل: $16.84 تا $19.55)",
    tiers: [["سفارش عمده", "$16.84 – $19.55 / عدد"]],
    moq: "۲ عدد",
    chips: ["بدنه برنجی", "خروجی آبشاری", "نور LED دمایی", "تک‌سوراخ"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3caa77dbecaf4486bf224e86d0d9e7efj.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Heb7cf4e74c924868bfe5cb7e7863eaa1Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H03a6c69fbc454f3e8f4fed183985987as.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل CK882، بدنه برنجی و مغزی سرامیکی؛ آبکاری و رنگ مدل انتخابی تأیید شود."],
      ["جنس", "برنج"], ["نوع شیر", "روکار"], ["نوع نصب", "روکار"],
      ["سبک", "مدرن"], ["سوراخ نصب", "تک‌سوراخ"], ["ویژگی", "شیر روشویی برنجی"]
    ],
    desc: "شیر روشویی آبشاری با خروجی نورانی LED و نور نشانگر دمای آب؛ بدنهٔ برنجی در رنگ‌های طلایی، مشکی، سفید و نقره‌ای.",
    supplier: "Xiamen Wenxingshang Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601740524555.html"
  },
  117: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی رزگلد با نمایشگر دیجیتال — کنترل LED دما",
    en: "Rose Gold Digital Display Basin Faucet Luxury Bathroom Vanity Sink Mixer Tap Hot and Cold Mixer LED Temperature Control",
    badge: "رزگلد دیجیتال",
    price: "از $44.77", unit: "قیمت هر عدد (بسته به رنگ: $44.77 تا $53.60)",
    tiers: [["سفارش عمده", "$44.77 – $53.60 / عدد"]],
    moq: "۲ عدد",
    chips: ["بدنه برنجی", "نمایشگر دیجیتال دما", "میکسر سرد و گرم", "تک‌دسته"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H296a42edc8054931b97f50aea51da7b1D.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4dda9042de6042fdad4468005ee8b0aax.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H10360a7c7fb54cd2a7f3b646021e6bc9S.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل CK892، نصب تک‌سوراخ، بدنه برنجی و مغزی سرامیکی طبق آگهی است."],
      ["جنس", "برنج"], ["نوع شیر", "میکسر روشویی"], ["نوع نصب", "روکار"],
      ["سبک", "معاصر"], ["سوراخ نصب", "تک‌سوراخ"], ["ویژگی", "نمایشگر LED دما، کنترل تک‌دسته"]
    ],
    desc: "شیر روشویی لوکس رزگلد با نمایشگر دیجیتال دمای آب و کنترل تک‌دسته؛ بدنهٔ برنجی در ۶ رنگ شامل رزگلد، طلایی و کروم.",
    supplier: "Xiamen Wenxingshang Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601749103729.html"
  },
  118: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی توکار برنجی کروم با نمایشگر LED — ویلایی",
    en: "LED Digital Display Basin Faucet Brass Chrome Concealed Wall Mounted Single Handle Hot Cold Washbasin Faucet for Villa Bathroom",
    badge: "توکار LED",
    price: "$98", unit: "قیمت هر عدد",
    tiers: [[2, "$98"]],
    moq: "۲ عدد",
    chips: ["بدنه برنجی", "توکار دیواری", "نمایشگر LED", "تک‌دسته"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H99f788539a7b43b88e1abf332950cb7eN.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd6599b08825b4d73885530e86cee8c9cf.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc002bd7488b949aabfb35b662a6c874bQ.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل AZM-1017Q، نصب دیواری، بدنه برنج و مغزی سرامیکی طبق آگهی است."],
      ["جنس", "برنج"], ["نوع شیر", "روشویی"], ["نوع نصب", "دیواری توکار"],
      ["سبک", "مدرن و ساده"], ["ویژگی", "شیر روشویی برنجی، نمایشگر LED"]
    ],
    desc: "شیر روشویی توکار دیواری با بدنهٔ برنجی و روکش کروم، نمایشگر LED دما و کنترل تک‌دسته؛ مناسب ویلا و سرویس‌های لوکس.",
    supplier: "Kaiping Jieshi Hardware Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601987511372.html"
  },
  119: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شیر روشویی حسگری بدون لمس با جاصابونی — برنج جامد",
    en: "Touchless Induction Sensor Basin Faucet Deck Mounted Bathroom Sink Water Tap with Soap Dispenser",
    badge: "حسگری بدون لمس",
    price: "$225", unit: "قیمت هر ست",
    tiers: [[5, "$225"], [100, "$207"], [300, "$198"]],
    moq: "۵ ست",
    chips: ["بدون لمس حسگری", "جاصابونی یکپارچه", "برنج جامد", "شلنگ کششی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H88462a064c694f1f85b6b4a699bedf960.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He91c93ffbd5645dea21917db11b2d847U.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfeb5efa2a03b4834855abc161feee73ae.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "حسگر مادون‌قرمز، بدنه برنج و تغذیه AC/DC ذکر شده؛ اقلام و جاصابونی تأیید شود."],
      ["جنس", "برنج جامد"], ["نوع سوراخ", "تک‌سوراخ"], ["نوع نصب", "روکار"],
      ["سبک", "معاصر"], ["ویژگی", "شلنگ کششی، شیر حسگری"]
    ],
    desc: "شیر روشویی حسگری بدون لمس با جاصابونی یکپارچه و شلنگ کششی؛ بدنهٔ برنج جامد مناسب هتل‌ها و اماکن پرتردد.",
    supplier: "Foshan Coobath Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600843307828.html"
  },
  113: {
    cat: "valve", catLabel: "شیرالات",
    fa: "شطاف شاور توالت پرفشار — تفنگ آب‌پاش و نازل بیدت",
    en: "Factory Direct Bathroom Attachment Hand Held Muslim Shower Shattaf Pressure-Boosting Flush Spray Gun and Bidet Nozzle Faucet",
    badge: "شطاف پرفشار",
    price: "از $1.86", unit: "قیمت هر عدد (بسته به رنگ: $1.86 تا $2.60)",
    tiers: [["سفارش عمده", "$1.86 – $2.60 / عدد"]],
    moq: "۶۰ عدد",
    chips: ["استیل و ABS", "پرفشار", "نصب دیواری", "کنترل مصرف"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H581eba09fb3d4dc29d950c640b6c8f643.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6b3ca0f5edbf4036861ef0ef753a7ab28.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2148399d6fa240e8b83d34686784b1b4c.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی مدل LT10988 با جنس استیل و ABS و بسته ۶۰ عددی را ذکر می‌کند؛ محتویات هر واحد تأیید شود."],
      ["جنس", "استیل ضدزنگ و ABS"], ["نوع نصب", "دیواری"], ["نوع", "سردوش دستی"],
      ["شکل", "گرد"], ["ویژگی", "کنترل مصرف، پرفشار"]
    ],
    desc: "شطاف شاور توالت پرفشار با تفنگ آب‌پاش و نازل بیدت؛ بدنهٔ استیل/ABS، نصب دیواری، مناسب منازل، هتل‌ها و پروژه‌های عمده.",
    supplier: "Yiwu Leto Hardware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601709939683.html"
  },
  120: {
    cat: "valve", catLabel: "شیرالات",
    fa: "سیستم دوش توکار سقفی لوکس ترموستاتیک — بارانی، آبشاری و نور LED",
    en: "Luxurious Rainfall Concealed Shower System Thermostatic for Bathroom Ceiling Waterfall Jet Massage In-wall Embedded Led Light",
    badge: "توکار سقفی LED",
    price: "$599", unit: "قیمت هر ست",
    tiers: [[2, "$599"], [100, "$500"], [500, "$400"]],
    moq: "۲ ست",
    chips: ["توکار سقفی", "ترموستاتیک", "جت ماساژ", "نور LED"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H77bf48159dc0484681159c196bf1a59eh.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H70e34c37433c48d297b849692da9b398z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha917f95e1a244db4ac9650bc040e4358b.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "جنس بدنه در آگهی هم برنج و هم استیل ۳۰۴ آمده؛ ترکیب ست و جنس تأیید شود."],
      ["جنس", "برنج"], ["شکل سردوش", "مربع"], ["پرداخت سطح", "برنجی"],
      ["نوع نصب", "دیواری توکار"], ["ویژگی", "ترموستاتیک، نمایشگر LED، آبشاری، جت ماساژ"], ["گارانتی", "۵ ساله"]
    ],
    desc: "سیستم دوش توکار سقفی لوکس با سردوش بارانی، خروجی آبشاری، جت‌های ماساژ و نور LED توکار؛ شیر ترموستاتیک برنجی مناسب ویلا و هتل‌های لوکس.",
    supplier: "Foshan Coobath Sanitary Ware Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601583986726.html"
  },
  121: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود برقی آشپزخانه COOKAT مدل T — ۷۵ سانتی‌متری با موتور مسی",
    en: "COOKAT 75cm Electric Range Hood Copper Motor T-Shape Chimney Wall-Mounted Vented Exhaust 21m/min Touch Gesture Control",
    badge: "موتور مسی لمسی",
    price: "$53", unit: "قیمت هر عدد",
    tiers: [[100, "$53"], [200, "$52"]],
    moq: "۱۰۰ عدد",
    chips: ["موتور مسی", "کنترل لمسی حرکتی", "مکش ۲۱ مترمکعب", "دیواری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb48ec41969514d5581ac6cc8612901cbC.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hded12674a89849549fb4c2e9f4c9dc22o.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5b784c80d6744de0803e6919195688d0V.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "عرض ۷۵ سانتی‌متر و موتور مسی؛ وجود فیلتر در آگهی متناقض است و باید تأیید شود."],
      ["نرخ مکش", "≥ ۲۱ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "اگزوزی"], ["منبع برق", "برقی"],
      ["فیلتر", "بدون فیلتر"], ["نوع", "دیواری"], ["کاربرد", "خانگی، رستوران، تجاری"]
    ],
    desc: "هود برقی آشپزخانه مدل T با موتور مسی، کنترل لمسی حرکتی و مکش ۲۱ مترمکعب بر دقیقه؛ نصب دیواری ۷۵ سانتی‌متری برای منازل و رستوران‌ها.",
    supplier: "Zhongshan Cookat Kitchen Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601867652689.html"
  },
  122: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود هوشمند بلوتوثی ۹۰ سانتی‌متری — کنترل صوتی و سنسور حرکتی",
    en: "Bluetooth Voice Control Smart Range Hood 90cm 1500m3/h Kitchen Chimney with Gesture Sensor Switch",
    badge: "بلوتوث صوتی",
    price: "$80", unit: "قیمت هر عدد",
    tiers: [[100, "$80"], [420, "$75"], [2000, "$60"]],
    moq: "۱۰۰ عدد",
    chips: ["کنترل صوتی بلوتوث", "سنسور حرکتی", "فیلتر آلومینیومی", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3eb6f1641ba64b569f47578324d8feb8W.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H620b05232f8a4293aac46330feb86bd0D.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H44eafe6064e5484fa0f6503f710ed5c4g.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نرخ مکش", "≥ ۲۱ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "اگزوزی"], ["بدنه", "استیل ضدزنگ"],
      ["فیلتر", "آلومینیومی"], ["رتبه انرژی", "A"], ["کاربرد", "خانگی"]
    ],
    desc: "هود هوشمند ۹۰ سانتی‌متری با کنترل صوتی بلوتوثی، سوئیچ سنسور حرکتی، فیلتر آلومینیومی و رتبهٔ انرژی A؛ مکش قوی ۱۵۰۰ مترمکعب بر ساعت.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601844180119.html"
  },
  124: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود برقی دیواری با شیشهٔ سکوریت — ۱۱۰ ولت با یدکی رایگان",
    en: "Customized 110v Electric Wall-Mounted Range Hoods Kitchen Extractor with Tempered Glass Kitchen Chimney Exhaust",
    badge: "سکوریت ۱۱۰ ولت",
    price: "$85.50", unit: "قیمت هر عدد",
    tiers: [[10, "$85.50"], [100, "$76.50"], [275, "$67.50"]],
    moq: "۱۰ عدد",
    chips: ["شیشهٔ سکوریت", "مکش ۲۱ مترمکعب", "فیلتر آلومینیومی", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H00f3d7ec670b46a5ab0129dfc2bbfbc8T.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Heb50c902efed4881abcf434112dccb09I.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2d7d748c39f743cf8bc2ac89994e53801.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ولتاژ و دوشاخه متناسب با محل نصب پیش از سفارش تأیید شود."],
      ["نرخ مکش", "۲۱ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "اگزوزی"], ["بدنه", "استیل ضدزنگ"],
      ["منبع برق", "برقی ۱۱۰ ولت"], ["فیلتر", "آلومینیومی"], ["رتبه انرژی", "A"]
    ],
    desc: "هود برقی دیواری با نمای شیشهٔ سکوریت و بدنهٔ استیل؛ مکش ۲۱ مترمکعب بر دقیقه، فیلتر آلومینیومی و قطعات یدکی رایگان.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601408020974.html"
  },
  126: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود زیرکابینتی باریک ۶۰ سانتی‌متری — فیلتر کربنی، بدون دودکش",
    en: "Slim Under Cabinet Chimney Hood 60cm Stainless Steel Touch Control Ductless Range Hood with Carbon Filter",
    badge: "فیلتر کربنی",
    price: "$36", unit: "قیمت هر عدد",
    tiers: [[100, "$36"], [1000, "$34"]],
    moq: "۱۰۰ عدد",
    chips: ["بدون دودکش", "فیلتر کربنی", "کنترل لمسی", "بدنه استیل"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H18bf35f37c634aa6b4195b462ca84f34a.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf0eb6f45377f4270920023b5587fdb6fL.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H17915f3ae8c04c9887331cbea20506c7r.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نرخ مکش", "≤ ۱۰ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "بدون دودکش"], ["بدنه", "استیل ضدزنگ"],
      ["منبع برق", "برقی"], ["فیلتر", "کربنی"], ["نوع", "زیرکابینتی"]
    ],
    desc: "هود زیرکابینتی باریک ۶۰ سانتی‌متری با فیلتر کربنی و عملکرد بدون دودکش؛ مناسب آشپزخانه‌های کوچک، کنترل لمسی و گارانتی یک‌ساله.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601863382647.html"
  },
  123: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود دیواری هوشمند با پنل شیشه‌ای LED — کنترل صوتی AI",
    en: "Wall-Mounted Smart Chimney Range Hoods Smart Home Kitchen Extractor LED Vented Glass Panel AI Voice Control Copper Motors",
    badge: "کنترل صوتی AI",
    price: "از $65", unit: "قیمت هر عدد (بسته به پیکربندی: $65 تا $75)",
    tiers: [["سفارش عمده", "$65 – $75 / عدد"]],
    moq: "۱۰ عدد",
    chips: ["موتور مسی", "کنترل صوتی AI", "پنل شیشه‌ای LED", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H33114fe2765c4208af0cf23a3b6ef886l.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hbae70dc72592464b869584c9d8776705n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H825499d6ad8e4dae91b1905cb32f4bf9g.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نرخ مکش", "≥ ۲۱ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "اگزوزی"], ["بدنه", "شیشهٔ سکوریت"],
      ["منبع برق", "برقی"], ["فیلتر", "آلومینیومی"], ["رتبه انرژی", "A"]
    ],
    desc: "هود دیواری هوشمند با پنل شیشه‌ای LED، کنترل صوتی AI و موتور مسی پرقدرت؛ مکش ۲۱ مترمکعب بر دقیقه با گارانتی یک‌ساله.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601276481055.html"
  },
  127: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "مایکروویو توکار ۶۰ سانتی‌متری ۲۵ لیتری — استیل مشکی با گریل",
    en: "Durable 60cm Built in Microwave Oven Black Stainless Steel 25L Integrated Kitchen Cooking Appliance",
    badge: "توکار ۲۵ لیتری",
    price: "$180", unit: "قیمت هر عدد",
    tiers: [[1, "$180"], [10, "$135"], [100, "$108"]],
    moq: "۱ عدد",
    chips: ["توکار", "گریل و بخارپز", "تایمر دیجیتال", "استیل مشکی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hf72ebde7136e4b34bbe59878d90350ccF.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He7b8f1502cc44413bfdfdcd458ceddc3T.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H054fd1cf5a884f0f84c7bc4c6592600cj.jpg_960x960q80.jpg"
    ],
    specs: [
      ["توان", "۹۰۰ وات"], ["ظرفیت", "۲۵ لیتر"], ["عملکرد", "گریل، بخارپز، پخت سریع"],
      ["نوع نصب", "توکار"], ["کنترل", "تایمر دیجیتال"], ["منبع برق", "برقی"]
    ],
    desc: "مایکروویو توکار ۶۰ سانتی‌متری با ظرفیت ۲۵ لیتر، توان ۹۰۰ وات و عملکردهای گریل، بخارپز و پخت سریع؛ مناسب بازسازی آشپزخانه‌های مدرن.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601984485303.html"
  },
  129: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "فر برقی توکار ۸۰ لیتری — پخت پیتزا، گریل و تایمر",
    en: "80L Electric Built-In Oven Mechanical Knob Control Pizza Baking Timer Oven with Grill Kitchen Appliance",
    badge: "توکار ۸۰ لیتری",
    price: "$250", unit: "قیمت هر عدد",
    tiers: [[1, "$250"], [10, "$200"], [300, "$150"]],
    moq: "۱ عدد",
    chips: ["ظرفیت ۸۰ لیتر", "پخت پیتزا و گریل", "تایمر", "کنترل پیچ مکانیکی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb6d8042fe9934c899bbb564cd9dd1c0aO.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H996f69ed2d28445cb9c48fdad472fd9cH.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6d0e3c0b5d5c485dbfc9e545420865bfU.png_960x960q80.jpg"
    ],
    specs: [
      ["ظرفیت", "۸۰ لیتر"], ["منبع برق", "برقی"], ["کنترل", "پیچ مکانیکی"],
      ["نوع نصب", "توکار"], ["عملکرد", "پخت پیتزا، گریل، تایمر"]
    ],
    desc: "فر برقی توکار ۸۰ لیتری با کنترل پیچ مکانیکی، تایمر و عملکرد گریل و پخت پیتزا؛ مناسب آشپزخانه‌های خانگی و حرفه‌ای.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602003202528.html"
  },
  130: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "اجاق گاز صفحه‌ای دو شعله توکار — جرقهٔ الکترونیکی و سطح سکوریت",
    en: "Built-in LPG & Gas Dual Burner Electronic Ignition Cooktop with Tempered Glass Surface Energy-Saving Class A",
    badge: "دو شعله سکوریت",
    price: "$65", unit: "قیمت هر عدد",
    tiers: [[12, "$65"], [375, "$60"], [820, "$55"]],
    moq: "۱۲ عدد",
    chips: ["دو شعله", "جرقهٔ الکترونیکی", "سطح سکوریت", "نصب رومیزی و توکار"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hfe6d45b97e25476e8edc07660c403ce6v.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8f642ff7433c436e94d995cecf3c6264Z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9a92b7e4390248aebb3b4df08b4cc09cC.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "نوع گاز LPG یا گاز طبیعی، برق موردنیاز و تجهیزات ایمنی پیش از خرید تأیید شود."],
      ["منبع انرژی", "برق و گاز (LPG/شهری)"], ["تعداد شعله", "دو شعله"], ["سطح", "شیشهٔ سکوریت"],
      ["اندازه", "۳۰ اینچ"], ["نوع نصب", "رومیزی و توکار"], ["جرقه", "الکترونیکی"]
    ],
    desc: "اجاق گاز صفحه‌ای دو شعله با سطح شیشهٔ سکوریت، جرقهٔ الکترونیکی و قابلیت نصب رومیزی/توکار؛ سازگار با LPG و گاز شهری، رتبهٔ انرژی A.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601231972183.html"
  },
  125: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "هود آشپزخانه ۶۰ سانتی‌متری دیواری — مکش ۲۱ مترمکعب",
    en: "60CM Kitchen Range Hood Extractor Fan Smart Vent Cooker Hood Kitchen Chimney for Household Ventilation",
    badge: "هوشمند ۶۰ سانتی",
    price: "$70", unit: "قیمت هر عدد",
    tiers: [[10, "$70"], [350, "$68"]],
    moq: "۱۰ عدد",
    chips: ["مکش ۲۱ مترمکعب", "فیلتر آلومینیومی", "بدنه استیل", "دیواری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H25cbfa009efb466fb86fbac4b8d033a5e.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H88ab3e124dfd4058a0c8f83a4c025220e.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H353a1e5055be445b9ba285b5a4b98af7e.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نرخ مکش", "≥ ۲۱ مترمکعب بر دقیقه"], ["نوع خروجی هوا", "اگزوزی"], ["بدنه", "استیل ضدزنگ"],
      ["منبع برق", "برقی"], ["فیلتر", "آلومینیومی"], ["نوع", "دیواری"]
    ],
    desc: "هود آشپزخانه ۶۰ سانتی‌متری دیواری با مکش ۲۱ مترمکعب بر دقیقه، بدنهٔ استیل و فیلتر آلومینیومی؛ مناسب تهویهٔ خانگی.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601158185149.html"
  },
  128: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "فر توکار ۶۰ سانتی‌متری با شیشهٔ دوجداره و تایمر — ۶۰ لیتری",
    en: "Premium Built-in Oven 60cm with Double Glass Timer Black Baking Oven for Residential Kitchen Apartment",
    badge: "شیشهٔ دوجداره",
    price: "$200", unit: "قیمت هر عدد",
    tiers: [[1, "$200"], [10, "$150"], [300, "$135"]],
    moq: "۱ عدد",
    chips: ["شیشهٔ دوجداره", "ظرفیت ۶۰ لیتر", "تایمر", "چراغ داخلی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H00f80cf9644e4f549805da53713149f0h.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hec78e588e99a460db33afdb1810471c1H.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Haa4dc2d020734b83a47affa1cd4a733fG.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی فعلی ظرفیت ۸۰ لیتر و مدل K80-N ذکر می‌کند؛ ظرفیت ۶۰ لیتری کاتالوگ باید با فروشنده تطبیق داده شود."],
      ["منبع برق", "برقی"], ["ظرفیت", "۶۰ لیتر"], ["نوع", "فر کانوکشن"],
      ["کنترل", "مکانیکی"], ["عملکرد", "پخت، چراغ داخلی، تایمر"]
    ],
    desc: "فر توکار ۶۰ سانتی‌متری با در شیشه‌ای دوجداره، تایمر و چراغ داخلی؛ ظرفیت ۶۰ لیتر مناسب آپارتمان‌ها و آشپزخانه‌های مسکونی.",
    supplier: "Guangdong Puda Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601949766019.html"
  },
  131: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "اجاق توکار ۴ گازی و ۱ برقی با شعله‌های تاشو — سطح شیشه‌ای",
    en: "Built-In 4 Gas & 1 Electric Glass Hob Stove 4 Flip-Up Burners Electronic Ignition Multifunctional Fast Heating",
    badge: "۴ گاز و ۱ برقی",
    price: "$65", unit: "قیمت هر عدد",
    tiers: [[50, "$65"], [100, "$64"], [200, "$63"], [500, "$62"]],
    moq: "۵۰ عدد",
    chips: ["۴ شعله گاز و ۱ برقی", "شعله‌های تاشو", "گرمایش سریع", "سطح شیشه‌ای"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4d43d1e007be424e90fb70b6d2d19dcay.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H73ce278bb916478f8e884f4e74e628029.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8e5009d1474249bd968fcb4c835f5b95T.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی آماده‌سازی ۳۱ تا ۴۰ روز برای ۱ تا ۵۰۰ عدد ذکر می‌کند؛ تأمین و ایمنی گاز تأیید شود."],
      ["منبع انرژی", "برق و گاز"], ["تعداد شعله", "چندشعله (۴ گاز + ۱ برقی)"], ["سطح", "شیشه‌ای"],
      ["نوع نصب", "توکار"], ["جرقه", "AC"], ["ویژگی", "چندکاره، پربازده، گرمایش سریع"]
    ],
    desc: "اجاق توکار ترکیبی با ۴ شعلهٔ گازی تاشو و ۱ صفحهٔ برقی، جرقهٔ الکترونیکی و گرمایش سریع؛ سطح شیشه‌ای مشکی.",
    supplier: "Zhongshan Cookat Kitchen Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601879304294.html"
  },
  132: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "اجاق گاز ۵ شعلهٔ سکوریت مشکی LPG — طراحی توکار",
    en: "Black Tempered Glass 5-Burner LPG Gas Cooktop Efficient Flame Built-in Design for Home Hotel Outdoor Cooking",
    badge: "۵ شعله سکوریت",
    price: "$47", unit: "قیمت هر عدد",
    tiers: [[1, "$47"], [100, "$45"], [500, "$44"]],
    moq: "۱ عدد",
    chips: ["۵ شعله", "سطح سکوریت", "شعلهٔ پربازده", "توکار"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H724f157704cb4d89a4c70dd0e79c9e36r.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He181c3753cfe430dab35664310bd7a15G.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H08db4fce3fe4449f8ad3f8a14d0acbfaM.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی وسیله ایمنی را اختیاری ذکر کرده؛ نوع حفاظت و سازگاری گاز تأیید شود."],
      ["منبع انرژی", "گاز (LPG)"], ["تعداد شعله", "چندشعله (۵)"], ["سطح", "شیشهٔ سکوریت"],
      ["نوع نصب", "توکار"], ["جرقه", "AC/DC"], ["کاربرد", "خانگی، هتل، فضای باز، تجاری"]
    ],
    desc: "اجاق گاز ۵ شعلهٔ LPG با سطح سکوریت مشکی و شعله‌های پربازده؛ طراحی توکار مدرن برای منازل، هتل‌ها و آشپزخانه‌های صنعتی.",
    supplier: "Zhongshan Cookat Kitchen Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601893407923.html"
  },
  133: {
    cat: "kitchen", catLabel: "آشپزخانه",
    fa: "فر توکار دو محفظه‌ای بخارپز و پز — نمایشگر لمسی، ۷۰ لیتری",
    en: "Built in Double Cavity Steam & Bake Oven Smart Touch Screen Household Multi Function Convection Electric Oven",
    badge: "دو محفظه بخارپز",
    price: "$158.80", unit: "قیمت هر عدد",
    tiers: [[50, "$158.80"], [1000, "$150.86"], [10003, "$143.32"]],
    moq: "۵۰ عدد",
    chips: ["دو محفظه", "بخارپز و کانوکشن", "نمایشگر لمسی", "کنترل دما"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H910102b8d07441498659ebd1ee9626d0e.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9b315dd896184d76b26d1db80fd8f084C.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb301ccd333784c8bbf6797a2f67e40ed3.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ظرفیت ۷۰ لیتر و توان ۲۸۰۰ وات ذکر شده؛ ویژگی‌های بخار و تعداد محفظه تأیید شود."],
      ["ظرفیت", "۷۰ لیتر"], ["منبع برق", "برقی"], ["کنترل", "لمسی دیجیتال"],
      ["نوع نصب", "توکار"], ["عملکرد", "کنترل دما، تایمر"], ["نوع", "فر بخار، کانوکشن، مایکروویو توکار"]
    ],
    desc: "فر توکار دو محفظه‌ای با قابلیت بخارپز و پز، نمایشگر لمسی هوشمند و ظرفیت ۷۰ لیتر؛ فر کانوکشن چندکاره مناسب آشپزخانه‌های مدرن با پذیرش OEM.",
    supplier: "Zhongshan Idea Electric Appliances Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601919079968.html"
  },
  134: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "ورق PVC طرح مرمر UV سبک — نصب آسان",
    en: "Lightweight PVC Marble Sheets UV Marble Wall Panel Easy Installation and DIY Home Projects",
    badge: "UV طرح مرمر",
    price: "$2.30", unit: "قیمت هر مترمربع",
    tiers: [[100, "$2.30"], [500, "$2.20"], [1000, "$1.90"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["ضدآب و ضد رطوبت", "روکش UV", "نصب آسان", "طرح مرمر"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0102babfe1c348768610e7081dd12cc5D.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7e99a531275d414dbd4afd6971949ccau.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H05b6f185b0054e859ea248393c5c34cdB.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ضخامت‌های ۲، ۲٫۵، ۲٫۸ و ۳ میلی‌متر و اندازه ۱۲۲۰×۲۴۴۰ میلی‌متر یا سفارشی در آگهی آمده است."],
      ["عملکرد", "ضد رطوبت، ضدآب"], ["جنس", "PVC"], ["خاستگاه", "شاندونگ چین"],
      ["کاربرد", "ساختمان اداری و مسکونی"], ["گارانتی", "بیش از ۵ سال"], ["ترکیب", "۴۵٪ PVC و ۵۲٪ کربنات کلسیم"]
    ],
    desc: "ورق‌های سبک PVC طرح مرمر با روکش UV؛ ضدآب و ضد رطوبت با نصب آسان، مناسب دیوارپوش داخلی منازل و دفاتر — جایگزین اقتصادی سنگ مرمر.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601153946215.html"
  },
  135: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "ورق PVC طرح مرمر UV سه‌میل — جایگزین تختهٔ مرمری",
    en: "UV PVC Marble Sheet Marble Board Wall Panel Alternative 3mm for Wall Decoration",
    badge: "سه‌میل UV",
    price: "$2.70", unit: "قیمت هر مترمربع",
    tiers: [[100, "$2.70"], [500, "$2.65"], [1000, "$2.60"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["ضدآب", "روکش UV", "ضخامت ۳ میل", "قابل سفارشی‌سازی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4ccf7baa853f4b11a4b45055facea115G.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He1237234e9b3440fa33c1137cab134e3j.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc0ca771203ce48afa427761bb66fa7baz.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ابعاد و ضخامت سفارش تأیید شود؛ آگهی چند ضخامت از ۲ تا ۳ میلی‌متر ذکر کرده است."],
      ["عملکرد", "ضد رطوبت، ضدآب"], ["جنس", "PVC"], ["خاستگاه", "شاندونگ چین"],
      ["کاربرد", "ساختمان اداری و مسکونی"], ["گارانتی", "بیش از ۵ سال"], ["ضخامت", "۳ میلی‌متر"]
    ],
    desc: "ورق PVC طرح مرمر با روکش UV و ضخامت ۳ میلی‌متر؛ جایگزین اقتصادی تخته‌های مرمری با قابلیت سفارشی‌سازی ابعاد و طرح.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601170536944.html"
  },
  136: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "پنل PU طرح سنگ قارچی — سنگ مصنوعی دیواری",
    en: "Brand New PU Stone Panel Wholesale Mushroom Stone Wall Panel PU Wall Panels",
    badge: "PU طرح سنگ قارچی",
    price: "$7", unit: "قیمت هر عدد",
    tiers: [[16, "$7"], [160, "$6.80"], [800, "$6.50"]],
    moq: "۱۶ عدد",
    chips: ["PU سنگ مصنوعی", "طرح سنگ قارچی", "وزن سبک", "گارانتی ۵ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H623cb046cc2a4594ad4886209e53c018M.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H311d30eadf75467aa0c5aadd3057aeffR.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5c11cfbbbdff4b989b8e65d8609c62bfX.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "جنس پنل پلی‌یورتان و رنگ‌های مختلف طبق آگهی؛ ابعاد و مقاومت حریق با مستندات تأیید شود."],
      ["فرم سنگ", "اسلب بزرگ"], ["سبک", "مدرن"], ["کاربرد", "آشپزخانه و دیوارپوش"],
      ["گارانتی", "۵ ساله"], ["خاستگاه", "شاندونگ چین"]
    ],
    desc: "پنل سنگ مصنوعی PU با طرح سنگ قارچی؛ سبک، نصب سریع و مناسب دیوارپوش داخلی و خارجی — جایگزین اقتصادی سنگ طبیعی.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601097518480.html"
  },
  139: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "پنل PU سنگی با گواهی CE — روکش سنگ مصنوعی دیواری",
    en: "Brand New PU Stone Panel With CE Certificate PU Stone Skin PU Stone Wall",
    badge: "گواهی CE",
    price: "$7", unit: "قیمت هر عدد",
    tiers: [[16, "$7"], [160, "$6.80"], [800, "$6.50"]],
    moq: "۱۶ عدد",
    chips: ["PU سنگ مصنوعی", "گواهی CE", "وزن سبک", "گارانتی ۵ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H27fed85f791342bdbe5b1ebf4c514e1eX.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4b3856de69bc45158c24e9ae75b1293bo.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H66c0d76fce1946a18d6f627e116d75192.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "پنل PU برای دیوار داخلی و خارجی طبق آگهی؛ ابعاد و ادعای گواهی مدل تأیید شود."],
      ["فرم سنگ", "اسلب بزرگ"], ["سبک", "مدرن"], ["کاربرد", "آشپزخانه و دیوارپوش"],
      ["گارانتی", "۵ ساله"], ["خاستگاه", "شاندونگ چین"]
    ],
    desc: "پنل سنگ مصنوعی PU با گواهی CE؛ روکش دیواری با طرح سنگ طبیعی، سبک و سریع‌النصب برای دیوارهای داخلی و خارجی.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601097196228.html"
  },
  140: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بویلر برقی سه‌فاز ۴۰۰ ولت گرمایش مرکزی — آبگرم بهداشتی",
    en: "Home Heating and Domestic Hot Water 400v 3 Phase Electric Boiler for Central Heating",
    badge: "سه‌فاز ۴۰۰ ولت",
    price: "$239", unit: "قیمت هر عدد",
    tiers: [[5, "$239"], [100, "$229"], [1000, "$219"], [3000, "$199"]],
    moq: "۵ عدد",
    chips: ["گرمایش مرکزی", "کنترل از راه دور", "IPX4", "المنت آلومینیومی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0ff696718e234565a688d5e1fa40aa39Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H95c57077c20640478476810232972921q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H717c4f2fee1d4491b32c780abdadca5cE.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل CD13؛ آگهی توان و ولتاژهای متنوع ۲۲۰ تک‌فاز و ۳۸۰ سه‌فاز ذکر می‌کند؛ نسخه ۴۰۰ ولت تأیید شود."],
      ["منبع انرژی", "برقی"], ["نوع نصب", "دیواری"], ["کنترل از راه دور", "دارد"],
      ["مساحت گرمایش", "۲۰۰ مترمربع"], ["بازهٔ دما", "۲۵ تا ۷۵ درجه"], ["درجهٔ حفاظت", "IPX4"]
    ],
    desc: "بویلر برقی سه‌فاز ۴۰۰ ولت برای گرمایش مرکزی و تأمین آبگرم بهداشتی؛ نصب دیواری، کنترل از راه دور و پوشش گرمایشی تا ۲۰۰ مترمربع با گواهی CE.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600471730718.html"
  },
  138: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "ورق UV طرح مرمر با روکش تزئینی — نصب آسان",
    en: "Yulin Best Selling Quality UV Marble Sheet Alternative UV Coating Decorative Sheet Easy to Install",
    badge: "UV پرفروش",
    price: "$2.70", unit: "قیمت هر مترمربع",
    tiers: [[100, "$2.70"], [500, "$2.65"], [1000, "$2.60"]],
    moq: "۲٬۰۰۰ مترمربع",
    chips: ["ضدآب و ضد رطوبت", "روکش UV", "نصب آسان", "طرح مرمر"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H19361a378edb410197dfa20ba7ced3a4t.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H240d2d6c60f2487c94153e1b3d6fe7c5u.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hef7b43144fc1423c9c8b6eb1a1538364d.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ورق PVC با ضخامت و ابعاد متنوع؛ طرح و مشخصات نسخه سفارش تأیید شود."],
      ["عملکرد", "ضد رطوبت، ضدآب"], ["جنس", "PVC"], ["خاستگاه", "شاندونگ چین"],
      ["کاربرد", "ساختمان اداری و مسکونی"], ["گارانتی", "بیش از ۵ سال"], ["روکش", "UV"]
    ],
    desc: "ورق تزئینی UV طرح مرمر با روکش براق و نصب آسان؛ جایگزین اقتصادی سنگ مرمر برای دیوارپوش داخلی با قابلیت سفارشی‌سازی.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601151493707.html"
  },
  137: {
    cat: "panel", catLabel: "پنل‌های PVC",
    fa: "کاشی PU سنگ مصنوعی ضدحریق — طرح سنگ قارچی",
    en: "Fireproof Polyurethane Mushroom Face PU Faux Stone Tile Exterior Wall Panels Artificial Lightweight Brick",
    badge: "ضدحریق",
    price: "$7", unit: "قیمت هر عدد",
    tiers: [[16, "$7"], [160, "$6.80"], [800, "$6.50"]],
    moq: "۱۶ عدد",
    chips: ["ضدحریق", "PU سبک‌وزن", "طرح سنگ قارچی", "داخلی و خارجی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc946bc318c0e4f1bae407c813ab502d4s.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H491f0bd88d3441f39d8a32aaeb779ebb7.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hda2b564a8a574f72af0e8d6f74ff9072f.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "جنس پلی‌یورتان و نصب با چسب و میخ در آگهی ذکر شده؛ ادعای ضدحریق تأیید شود."],
      ["فرم سنگ", "اسلب بزرگ"], ["سبک", "مدرن"], ["کاربرد", "دیوار داخلی و خارجی"],
      ["گارانتی", "۵ ساله"], ["خدمات پس از فروش", "بازرسی در محل"], ["خاستگاه", "شاندونگ چین"]
    ],
    desc: "کاشی سنگ مصنوعی PU با طرح سنگ قارچی و قابلیت ضدحریق؛ سبک‌وزن با نصب آسان برای نمای داخلی و خارجی ساختمان.",
    supplier: "Shandong Yulin New Decorative Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601137273703.html"
  },
  141: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "آبگرمکن برقی فوری بدون مخزن ۶۰۰۰ وات — لمسی، IPX4",
    en: "Whole House CE CB 6000W Tankless Instant Electric Water Heater Touch Control",
    badge: "فوری ۶۰۰۰ وات",
    price: "$22.50", unit: "قیمت هر عدد",
    tiers: [[10, "$22.50"], [1000, "$21.90"], [5000, "$21.40"], [10000, "$19.90"]],
    moq: "۱۰ عدد",
    chips: ["بدون مخزن", "کنترل لمسی", "IPX4", "گرمایش سریع"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3a6c0bc6a9c646339cf01a8dbe0f24b2y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc4e98a15be6540db9943075d31805800E.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H425ef73a1d064dfdb4906eebcc3b4b2fG.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل SG01-60؛ توان ۳ تا ۶ کیلووات و فشار کاری طبق آگهی؛ برق و حفاظت نصب تأیید شود."],
      ["منبع انرژی", "برقی"], ["توان", "۶۰۰۰ تا ۶۹۹۹ وات"], ["کنترل", "لمسی"],
      ["ویژگی", "گرمایش سریع، کم‌مصرف"], ["درجهٔ حفاظت", "IPX4"], ["بازهٔ دما", "۲۵ تا ۵۵ درجه"]
    ],
    desc: "آبگرمکن برقی فوری بدون مخزن ۶۰۰۰ وات با کنترل لمسی و المنت استیل؛ مناسب حمام و آشپزخانه، گواهی CE/CB و ضدآب IPX4.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601384185902.html"
  },
  145: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "آبگرمکن برقی مخزنی کوچک با مخزن لعابی — ۶ تا ۳۰ لیتر",
    en: "Small Size Electric Storage Geyser Enamel Tank 6L to 30L Optional Capacity Fast Heating Flexible Installation",
    badge: "مخزن لعابی",
    price: "$38", unit: "قیمت هر عدد",
    tiers: [[10, "$38"], [100, "$35"], [1000, "$33"], [10000, "$29"]],
    moq: "۱۰ عدد",
    chips: ["مخزن لعابی", "گرمایش سریع", "نصب دیواری", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H9a6e357378bb4838978a8d78669ab9dcd.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H94d9e84dcd9b4f42909e3df9d06b4c11k.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Heec288adeace4987a4c20a9c8ad0d3caL.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی ظرفیت‌های متنوع و دو وزن متفاوت دارد؛ ظرفیت، ابعاد و وزن نسخه انتخابی تأیید شود."],
      ["ظرفیت", "۱۵ لیتر (۶ تا ۳۰ قابل سفارش)"], ["جنس مخزن", "لعابی"], ["توان", "۱۶۰۰ وات"],
      ["رتبه انرژی", "A"], ["نوع نصب", "دیواری"], ["منبع انرژی", "برقی"]
    ],
    desc: "آبگرمکن برقی مخزنی کوچک با مخزن لعابی و گرمایش سریع؛ ظرفیت ۶ تا ۳۰ لیتر، نصب دیواری منعطف و گواهی CE.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601819035792.html"
  },
  144: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "آبگرمکن برقی فوری نقطهٔ مصرف ۲۲۰ ولت — دمای ثابت",
    en: "Instant Electric Water Heater Point-of-Use 220V IPX4 Wall-Mounted Constant Temperature Fast Heating",
    badge: "دمای ثابت",
    price: "$16.80", unit: "قیمت هر عدد",
    tiers: [[10, "$16.80"], [1000, "$15.80"], [5000, "$15.30"], [10000, "$14.80"]],
    moq: "۱۰ عدد",
    chips: ["دمای ثابت", "حفاظت گرمایی", "نصب آسان", "IPX4"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H2b60f2f8276042ad96e5397a55272e4bQ.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf2bd2a328bf7494780edebc3772631208.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8583ad677ba74756ba2c7aec156f4209m.png_960x960q80.jpg"
    ],
    specs: [
      ["منبع انرژی", "برقی"], ["توان", "۱۰۰۰ تا ۵۵۰۰ وات"], ["کنترل", "دستی"],
      ["ویژگی", "حفاظت از گرمای بیش از حد، کم‌مصرف، گرمایش سریع، دمای ثابت"], ["درجهٔ حفاظت", "IPX4"]
    ],
    desc: "آبگرمکن برقی فوری نقطهٔ مصرف ۲۲۰ ولت با کنترل دمای ثابت و حفاظت از گرمای بیش از حد؛ نصب دیواری برای آشپزخانه و حمام.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601962349183.html"
  },
  146: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "آبگرمکن برقی فوری بدون مخزن ۶ تا ۲۱ کیلووات — وای‌فای هوشمند",
    en: "6KW to 21KW Instant Tankless Electric Water Heater WiFi Smart Wall Mounted Celsius Fahrenheit Switch",
    badge: "وای‌فای ۲۱ کیلووات",
    price: "$79.90", unit: "قیمت هر عدد",
    tiers: [[10, "$79.90"], [1000, "$78.90"], [3000, "$77.50"], [5000, "$75.50"]],
    moq: "۱۰ عدد",
    chips: ["وای‌فای هوشمند", "کنترل از راه دور", "دمای ثابت", "IPX4"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc9120e0c12c746009a5dd984797fcf9fr.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9455ea24c85c4346a18f60e6b8e3c450W.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H41bc9020ef3f479fa44a1c34e05fe752D.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "توان و فاز وابسته به مدل است؛ سازگاری برق و الزامات ایمنی نصب تأیید شود."],
      ["منبع انرژی", "برقی"], ["توان", "≥ ۸۰۰۰ وات (۶ تا ۲۱ کیلووات)"], ["کنترل", "لمسی"],
      ["ویژگی", "WiFi، هوشمند، حفاظت گرمایی، دمای ثابت، کنترل از راه دور"], ["درجهٔ حفاظت", "IPX4"]
    ],
    desc: "آبگرمکن برقی فوری بدون مخزن ۶ تا ۲۱ کیلووات با اتصال وای‌فای، کنترل لمسی و کلید تبدیل سانتی‌گراد/فارنهایت؛ نصب دیواری آسان.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601735491606.html"
  },
  147: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر گازی هوشمند هایسنس — فقط سرمایشی، اینورتر، ۹۰۰۰ تا ۲۴۰۰۰ BTU",
    en: "Hisense Hot Selling Smart Air Conditioners Cooling Only R410a R454b Split Wall Mounted Inverter",
    badge: "اینورتر هایسنس",
    price: "از $129", unit: "قیمت هر دستگاه (بسته به ظرفیت: $129 تا $189)",
    tiers: [["سفارش عمده", "$129 – $189 / دستگاه"]],
    moq: "۵ دستگاه",
    chips: ["فقط سرمایشی", "اینورتر", "رتبه انرژی A", "هوشمند"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4f04e11e2e5145c290d62b8ae039b3b7h.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdf490bb83e8441c189c42e26d8a6112ev.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf7533b9455dc4e43ae214601e83b72e1n.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی فقط سرمایشی و ظرفیت‌های مختلف ذکر کرده؛ مبرد و ظرفیت مدل تأیید شود."],
      ["سرمایش/گرمایش", "فقط سرمایش"], ["ظرفیت", "۹۰۰۰ تا ۲۴۰۰۰ BTU"], ["نوع", "اسپلیت دیواری"],
      ["EER", "۲ تا ۴"], ["رتبه انرژی", "A"], ["توان", "۲۲۵۰ وات"]
    ],
    desc: "کولر گازی هوشمند هایسنس فقط سرمایشی با کمپرسور اینورتر، رتبهٔ انرژی A و ظرفیت ۹۰۰۰ تا ۲۴۰۰۰ BTU؛ مناسب منازل و دفاتر.",
    supplier: "Poseidon Intelligent Technology Co., Ltd. Zhuhai",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601076341935.html"
  },
  142: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "سیستم آبگرم فوری برقی چندنقطه‌ای ۲۲۰-۲۴۰ ولت — مناسب هتل",
    en: "Speed Heat Safety 220v 240v More Point Instant Electric Hot Water System for Hotel Commercial Use",
    badge: "چندنقطه‌ای ایمن",
    price: "$23.31", unit: "قیمت هر عدد",
    tiers: [[10, "$23.31"], [1000, "$21.51"], [5000, "$20.61"], [10000, "$17.91"]],
    moq: "۱۰ عدد",
    chips: ["چندنقطه‌ای", "کنترل از راه دور", "گرمایش سریع", "IPX4"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0b77a02080324b76aef72ce406561849S.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8e356a1a6caa4c84bfb5ba071b3578c1z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc5bfbe0bfebb43f98eb18b6f0ea80d1bx.jpg_960x960q80.jpg"
    ],
    specs: [
      ["منبع انرژی", "برقی"], ["توان", "۶۰۰۰ تا ۶۹۹۹ وات"], ["کنترل", "لمسی"],
      ["ویژگی", "کنترل از راه دور، نصب آسان، گرمایش سریع"], ["درجهٔ حفاظت", "IPX4"]
    ],
    desc: "سیستم آبگرم فوری برقی چندنقطه‌ای ۲۲۰-۲۴۰ ولت با کنترل لمسی و ریموت؛ مناسب هتل‌ها، مراکز تجاری و منازل با چند مصرف‌کننده.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601388783230.html"
  },
  143: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "آبگرمکن برقی بدون مخزن ۳۵۰۰ وات — المنت آلومینیومی، قابل حمل",
    en: "Tankless Electric Cast Aluminum Heating 220V 3500W Portable Hot Water Shower for Toilets and Sinks",
    badge: "قابل حمل ۳۵۰۰ وات",
    price: "$16.50", unit: "قیمت هر عدد",
    tiers: [[10, "$16.50"], [1000, "$15.70"], [5000, "$15.40"], [10000, "$14.90"]],
    moq: "۱۰ عدد",
    chips: ["بدون مخزن", "المنت آلومینیومی", "دمای ثابت", "IPX4"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha711c0f1e4b344db9a2b15a453fc5d2el.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hcb8d15165e8948b4817b7cfc0b4df8b5g.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H1bec04ee48c141a4842c7545f1e6bfdfB.jpg_960x960q80.jpg"
    ],
    specs: [
      ["منبع انرژی", "برقی"], ["توان", "۳۵۰۰ تا ۵۵۰۰ وات"], ["کنترل", "لمسی"],
      ["ویژگی", "حفاظت گرمایی، کم‌مصرف، گرمایش سریع، دمای ثابت"], ["درجهٔ حفاظت", "IPX4"]
    ],
    desc: "آبگرمکن برقی بدون مخزن ۳۵۰۰ وات با المنت آلومینیوم ریخته‌گری؛ قابل نصب برای توالت، روشویی و دوش با گرمایش سریع و دمای ثابت.",
    supplier: "Zhongshan Chongde Electric Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601488864348.html"
  },
  148: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر گازی اسپلیت اینورتر هایسنس با وای‌فای — ۹۰۰۰ تا ۲۴۰۰۰ BTU",
    en: "Hisense Inverter Split AC Unit WiFi 9000Btu to 24000Btu Wall Mounted Air Conditioner",
    badge: "وای‌فای اینورتر",
    price: "$178", unit: "قیمت هر دستگاه",
    tiers: [[20, "$178"]],
    moq: "۲۰ دستگاه",
    chips: ["اینورتر فرکانس متغیر", "کنترل اپلیکیشن", "فقط سرمایش", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8dd37b0bc8a74e9d91bd0e04dc393139S.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf7bef2da2c4f418db31efd03aec45628g.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H277e8425b31744758ae79a69bfcb6ec6M.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی در بخش مشخصات فقط سرمایشی ذکر می‌کند؛ برند، ظرفیت و عملکرد نسخه انتخابی تأیید شود."],
      ["سرمایش/گرمایش", "فقط سرمایش"], ["ظرفیت", "۹۰۰۰ تا ۲۴۰۰۰ BTU"], ["نوع", "اسپلیت دیواری"],
      ["EER", "۲ تا ۴"], ["رتبه انرژی", "A"], ["توان", "۲۲۵۰ وات"]
    ],
    desc: "کولر گازی اسپلیت اینورتر هایسنس با کنترل از طریق اپلیکیشن وای‌فای؛ ظرفیت ۹۰۰۰ تا ۲۴۰۰۰ BTU، کمپرسور فرکانس متغیر و رتبهٔ انرژی A.",
    supplier: "Poseidon Intelligent Technology Co., Ltd. Zhuhai",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601216781518.html"
  },
  149: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر گازی خورشیدی گری اینورتر آف‌گرید ۲-۳ اسب — وای‌فای",
    en: "Gree 2HP 3HP Off Grid Inverter Solar Air Conditioner for Home Office WiFi",
    badge: "خورشیدی آف‌گرید",
    price: "از $749", unit: "قیمت هر دستگاه (بسته به ظرفیت: $749 تا $789)",
    tiers: [["سفارش عمده", "$749 – $789 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["انرژی خورشیدی", "اینورتر", "سرمایش و گرمایش", "وای‌فای"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc06bc92463f24321b5f81cc04d220336A.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4c13e0b074284601ac02760cd6927198G.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha4d5234f11eb4aca9c849cb1e5e766f97.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "وجود و تعداد پنل خورشیدی و سایر تجهیزات در ست باید با فروشنده تأیید شود."],
      ["خاستگاه", "گوانگ‌دونگ چین"], ["برند", "Gree / Puremind / OEM"], ["کاربرد", "تجاری و اداری"],
      ["سرمایش/گرمایش", "هر دو"], ["ظرفیت", "۱۸۰۰۰ تا ۲۴۰۰۰ BTU"], ["EER", "≥ ۳.۵"]
    ],
    desc: "کولر گازی خورشیدی گری با کمپرسور اینورتر پربازده و تغذیهٔ هیبریدی AC/DC؛ سرمایش و گرمایش با ظرفیت ۱۸۰۰۰ تا ۲۴۰۰۰ BTU و کنترل وای‌فای.",
    supplier: "Poseidon Intelligent Technology Co., Ltd. Zhuhai",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601445428367.html"
  },
  151: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "پنکهٔ برجی هوشمند بدون تیغه — چرخش ۱۲۰ درجه با ریموت",
    en: "120 Oscillation Rotating Tower Fan Intelligent Remote Control Bladeless Tower Fan with Air Cooler",
    badge: "برجی بدون تیغه",
    price: "$7.79", unit: "قیمت هر عدد",
    tiers: [[20, "$7.79"], [300, "$7.64"], [1000, "$7.50"], [5000, "$7.42"]],
    moq: "۲۰ عدد",
    chips: ["بدون تیغه", "کنترل از راه دور", "۳۰-۳۴ دسی‌بل", "USB و باتری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc2b1073c88ff4948b67007d00d2969e1R.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H59e4427f4ebe4e79ace4457ddfe44913c.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc8e6b68d130d4d3f8cfc178a956df9398.jpg_960x960q80.jpg"
    ],
    specs: [
      ["منبع انرژی", "باتری، USB، برقی"], ["نوع", "فن خنک‌کننده"], ["کنترل", "از راه دور"],
      ["توان", "۴۵ وات"], ["کاربرد", "خانگی"], ["نویز", "۳۰ تا ۳۴ دسی‌بل"]
    ],
    desc: "پنکهٔ برجی هوشمند بدون تیغه با چرخش ۱۲۰ درجه و کنترل از راه دور؛ بسیار کم‌صدا، مناسب اتاق خواب و دفتر با تغذیهٔ باتری/USB.",
    supplier: "Shenzhen City Gaowangfei Technology Company Limited",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601364027914.html"
  },
  153: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "فن گردش هوای قابل تنظیم با پایه — USB، تایمر ۸ ساعته",
    en: "Floor Fan Air Circulation Pedestal Fan Adjustable Table Tower USB 8h Timing Portable with Remote",
    badge: "USB تایمردار",
    price: "$11.47", unit: "قیمت هر عدد",
    tiers: [[10, "$11.47"], [500, "$11.17"], [1000, "$10.99"]],
    moq: "۱۰ عدد",
    chips: ["تایمر ۸ ساعته", "کنترل دیجیتال", "USB و باتری", "قابل حمل"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0beb401095574f819bdbf34f99fa3680X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H769d8660a2f4492088a425febbdc66bea.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2ecf27e36fd24deab131a84ee421a245y.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "آگهی درباره توان و تعداد پره مقادیر متناقض دارد؛ نسخه دقیق تأیید شود."],
      ["منبع انرژی", "باتری، USB"], ["کنترل", "دیجیتال"], ["توان", "۶۰ وات"],
      ["کاربرد", "هتل و منزل"], ["تایمر", "۸ ساعته"], ["خاستگاه", "گوانگ‌دونگ چین"]
    ],
    desc: "فن گردش هوای قابل تنظیم (رومیزی/ایستاده/برجی) با تغذیهٔ USB و باتری، تایمر ۸ ساعته و ریموت کنترل؛ قابل حمل و کم‌مصرف.",
    supplier: "Shenzhen City Gaowangfei Technology Company Limited",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601374352343.html"
  },
  152: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "پنکهٔ مه‌پاش ۱۶ اینچی ایستاده — مرطوب‌کننده با ریموت",
    en: "16 Inch Cooling Mist Fan Domestic Standing Humidifier Misting Fan Water Spray with Remote Control",
    badge: "مه‌پاش ۳.۲ لیتری",
    price: "$31", unit: "قیمت هر عدد",
    tiers: [[10, "$31"], [1000, "$28"], [5000, "$26"], [10000, "$24"]],
    moq: "۱۰ عدد",
    chips: ["مه‌پاش", "مخزن ۳.۲ لیتری", "ارتفاع قابل تنظیم", "۳ سرعته"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H12fa5668ba584d9e807750391ec5df6eV.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H55a0eded645347ed8e9697cc7d54593fC.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd5d2d3519fda4577a19ec3c6ccc3de2cH.jpg_960x960q80.jpg"
    ],
    specs: [
      ["منبع انرژی", "باتری، USB، برقی"], ["نوع", "فن مه‌پاش"], ["کنترل", "دیجیتال / ریموت"],
      ["توان", "۷۵ وات"], ["کاربرد", "هتل، فضای باز، خانگی"], ["مخزن آب", "۳.۲ لیتر"]
    ],
    desc: "پنکهٔ مه‌پاش ۱۶ اینچی ایستاده با مخزن ۳.۲ لیتری، سه سرعت و ارتفاع قابل تنظیم؛ خنک‌کننده و مرطوب‌کننده با ریموت کنترل.",
    supplier: "Shenzhen City Gaowangfei Technology Company Limited",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601142660347.html"
  },
  155: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "فن-کولر دومنظورهٔ قابل حمل — بدون تیغه با ریموت",
    en: "2025 New Portable Dual-purpose Air Conditioning Fan Vertical Air Cooler Remote Control Indoor Bladeless Fan",
    badge: "دومنظوره بدون تیغه",
    price: "$14.99", unit: "قیمت هر عدد",
    tiers: [[1, "$14.99"], [100, "$13.99"], [1000, "$12.85"], [5000, "$11.99"]],
    moq: "۱ عدد",
    chips: ["بدون تیغه", "کنترل از راه دور", "رتبه انرژی A+++", "حفاظت گرمایی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H859f4ac1c88d4054aef7b0597f987a390.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc66502cd752c48a8bd50a5813332ba32l.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc1268db934ae4797aca3410d7a2d79bb2.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مشخصات آگهی فن‌بخاری PTC با توان ۱۸۰۰ وات را ذکر می‌کند؛ کارکرد سرمایش و ترتیب ۱۵۴ و ۱۵۵ تأیید شود."],
      ["نوع نصب", "رومیزی"], ["کاربرد", "خانگی"], ["عملکرد", "دومنظوره (خنک‌کننده/بخاری فنی)"],
      ["المنت", "PTC"], ["ویژگی", "کنترل از راه دور، حفاظت گرمایی"], ["رتبه انرژی", "A+++"]
    ],
    desc: "فن-کولر دومنظورهٔ قابل حمل ۲۰۲۵ با طراحی بدون تیغه و کنترل از راه دور؛ رتبهٔ انرژی A+++ و حفاظت گرمایی برای استفادهٔ داخلی.",
    supplier: "Shenzhen City Gaowangfei Technology Company Limited",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601453916289.html"
  },
  150: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر گازی اسپلیت اینورتر TCL — سرمایش و گرمایش ۹۰۰۰ تا ۲۴۰۰۰",
    en: "TCL Inverter Split AC Series 9000 12000 18000 24000 BTU Quiet Cooling and Heating",
    badge: "اینورتر TCL",
    price: "$219", unit: "قیمت هر دستگاه",
    tiers: [[2, "$219"]],
    moq: "۲ دستگاه",
    chips: ["اینورتر", "سرمایش و گرمایش", "کنترل اپلیکیشن", "رتبه انرژی A"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H930604542c2341de9a3384c496f31585p.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6f93c3f40e694784ac88dbab14254726Z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H74896469d1fc4014ba70a307319f3d88k.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ظرفیت، نوع مبرد و اجزای اسپلیت انتخابی با فروشنده تأیید شود."],
      ["ظرفیت", "۹۰۰۰ تا ۲۴۰۰۰ BTU/h"], ["نوع", "اسپلیت دیواری"], ["رتبه انرژی", "A"],
      ["منبع انرژی", "برقی"], ["کنترل اپلیکیشن", "دارد"], ["سرمایش/گرمایش", "هر دو"]
    ],
    desc: "کولر گازی اسپلیت اینورتر TCL با سرمایش و گرمایش کم‌صدا، ظرفیت ۹۰۰۰ تا ۲۴۰۰۰ BTU و کنترل از طریق اپلیکیشن؛ مناسب منزل و دفتر.",
    supplier: "Poseidon Intelligent Technology Co., Ltd. Zhuhai",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601641379288.html"
  },
  156: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "فن-بخاری برجی بدون تیغه ۲۰۰۰ وات گرم و سرد — ترموستات ۵-۳۵ درجه",
    en: "2000W Bladeless Hot and Cold Tower Fan Heater PTC Thermostat App Remote 1-9H Timer LED Light",
    badge: "گرم و سرد ۲۰۰۰ وات",
    price: "$56", unit: "قیمت هر عدد",
    tiers: [[2, "$56"]],
    moq: "۲ عدد",
    chips: ["بدون تیغه", "PTC گرمایشی", "ترموستات ۵-۳۵ درجه", "تایمر ۱-۹ ساعته"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8e2b862328774026829a59c878dd26fcX.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9d6839a8448e4c28b180b1af95837f64I.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H417e720cb27c4d1a9b567ebd8038c108c.png_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "توان ۳۵ وات فن و ۲۰۰۰ وات گرمایش در آگهی ذکر شده؛ نوع فیلتر تأیید شود."],
      ["منبع انرژی", "برقی"], ["نوع", "فن برجی/ایستاده"], ["کاربرد", "تجاری، گاراژ، هتل، خانگی"],
      ["کنترل اپلیکیشن", "دارد"], ["المنت", "PTC"], ["برند", "OEM/ODM"]
    ],
    desc: "فن-بخاری برجی بدون تیغه ۲۰۰۰ وات با قابلیت گرم و سرد، ترموستات ۵ تا ۳۵ درجه، تایمر ۱-۹ ساعته، نمایشگر LED و کنترل اپلیکیشن.",
    supplier: "Hangzhou Crossbow Brand Electric Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602009824800.html"
  },
  157: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "فن-بخاری-تصفیه‌کنندهٔ سه‌کارهٔ بدون تیغه — ۲۰۰۰ وات گرمایش",
    en: "Bladeless Tower Fan Heater Air Purifier 3 in 1 Touch Control 2000W Heating 35W Cooling",
    badge: "سه‌کاره با تصفیهٔ هوا",
    price: "$64.75", unit: "قیمت هر عدد",
    tiers: [[500, "$64.75"], [5000, "$61.86"], [50000, "$48.60"]],
    moq: "۵۰۰ عدد",
    chips: ["سه‌کاره", "بدون تیغه", "کنترل لمسی", "تصفیهٔ هوا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H434c50f68d284c8b83899eff67bfc3edw.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H166dbbdc58e34476a95b974adbeb8a710.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5f85f5f2b32b4dd6b0dbae28d5085ae9X.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل BRK-CR068HS، توان گرمایش ۲۰۰۰ و فن ۳۵ وات؛ نوع فیلتر و لوازم تأیید شود."],
      ["کنترل", "لمسی"], ["کاربرد", "هتل، گاراژ، RV، تجاری، خانگی"], ["تیغه", "بدون تیغه"],
      ["گرمایش", "۲۰۰۰ وات"], ["سرمایش", "۳۵ وات"]
    ],
    desc: "دستگاه سه‌کارهٔ بدون تیغه: فن برجی، بخاری ۲۰۰۰ وات PTC و تصفیه‌کنندهٔ هوا با کنترل لمسی؛ مناسب هتل‌ها و منازل.",
    supplier: "Xiamen Beiruikang Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601974101794.html"
  },
  158: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بخاری برقی قابل حمل ۱۰۰۰/۲۰۰۰ وات — فن‌بخاری خانگی",
    en: "1000W/2000W Home Heater Portable Electric Handy Fan Heater",
    badge: "قابل حمل ۲۰۰۰ وات",
    price: "$5.50", unit: "قیمت هر عدد",
    tiers: [[1000, "$5.50"], [3000, "$5.20"], [10000, "$5"]],
    moq: "۱٬۰۰۰ عدد",
    chips: ["قابل حمل", "حفاظت گرمایی", "حفاظت واژگونی", "المنت سیمی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H53b38aa813744328825a8041e9f799b4X.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8108854e05f849c1937fdc74eb5c0659k.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7aedd8ad869b4f309feb8f5126a6a0ffy.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "OEM"], ["نوع نصب", "رومیزی، ایستاده، قابل حمل"], ["کاربرد", "هتل، تجاری، خانگی"],
      ["عملکرد", "بوگیری، حفاظت گرمایی، حفاظت از واژگونی"], ["المنت", "سیم گرمایشی"], ["خاستگاه", "ژجیانگ چین"]
    ],
    desc: "بخاری برقی قابل حمل ۱۰۰۰/۲۰۰۰ وات با حفاظت گرمایی و حفاظت از واژگونی؛ فن‌بخاری جمع‌وجور مناسب هتل‌ها، دفاتر و منازل.",
    supplier: "Ningbo Yuanming Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_60787185893.html"
  },
  159: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بخاری برجی PTC مادون‌قرمز ۲۰۰۰ وات — کنترل دیجیتال با نورپردازی",
    en: "High Power 2000W PTC Infrared Electric Tower Heater Digital Control Lighting Function",
    badge: "PTC مادون‌قرمز",
    price: "$13", unit: "قیمت هر عدد",
    tiers: [[1000, "$13"]],
    moq: "۱٬۰۰۰ عدد",
    chips: ["PTC مادون‌قرمز", "کنترل دیجیتال", "عملکرد روشنایی", "ایستاده"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3bdb610f8850444a9fd159ecd5aaef2dy.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H47fc0df4c0124091b2f91c97fd770160m.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3c2d2dcd0b9144eca6aa15116211aa97w.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "مدل NF2501PR، توان ۲۰۰۰ وات و ابعاد ۲۴۵×۲۴۵×۶۸۰ میلی‌متر طبق آگهی است."],
      ["نوع نصب", "ایستاده"], ["کاربرد", "تجاری، گاراژ، باغ، هتل، خانگی"], ["نوع بخاری", "PTC مادون‌قرمز"],
      ["المنت", "PTC"], ["عملکرد ویژه", "روشنایی"]
    ],
    desc: "بخاری برجی پرقدرت ۲۰۰۰ وات PTC مادون‌قرمز با کنترل دیجیتال دما و عملکرد نورپردازی؛ مناسب فضاهای تجاری و خانگی.",
    supplier: "Cixi Rongzhi Electric Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601709223898.html"
  },
  160: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بخاری سرامیکی PTC ۱۵۰۰ وات خانگی — مدل PTC-906",
    en: "PTC Ceramic Heater 1500W PTC-906 Household Fan Heater",
    badge: "سرامیکی ۱۵۰۰ وات",
    price: "$7.70", unit: "قیمت هر عدد",
    tiers: [[1000, "$7.70"]],
    moq: "۱٬۰۰۰ عدد",
    chips: ["المنت سرامیکی", "ترموستات قابل تنظیم", "حفاظت گرمایی", "حفاظت واژگونی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H0458c76dfe8a455aadb8e3dc935d8bb1q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0e5e42861ac84efd8d4f871d401da989v.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf748b692bc9e499a8e996c2d02fcf6b0a.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "توان در عنوان و مشخصات آگهی به‌ترتیب ۱۵۰۰ و ۲۰۰۰ وات ذکر شده؛ توان واقعی تأیید شود."],
      ["نوع نصب", "ایستاده"], ["کاربرد", "خانگی"], ["نوع بخاری", "PTC"],
      ["المنت", "سرامیکی"], ["کنترل", "دستی با ترموستات"], ["گارانتی", "۱ ساله"]
    ],
    desc: "بخاری فن‌دار سرامیکی PTC مدل PTC-906 با توان ۱۵۰۰ وات، ترموستات قابل تنظیم، حفاظت گرمایی و حفاظت از واژگونی؛ مناسب منازل.",
    supplier: "Cixi Langwen Electric Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601345033541.html"
  },
  161: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بخاری سرامیکی PTC دیواری ۲۰۰۰ وات — نقره‌ای با ریموت",
    en: "PTC Ceramic Heater 2000W PTC-61 Wall Mounted Silvery with Remote Control",
    badge: "دیواری با ریموت",
    price: "$10.50", unit: "قیمت هر عدد",
    tiers: [[1000, "$10.50"]],
    moq: "۱٬۰۰۰ عدد",
    chips: ["نصب دیواری", "کنترل از راه دور", "ترموستات قابل تنظیm", "حفاظت گرمایی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb68e90f20ea049d3bdd35fa1c7981d110.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He5f6927c13c341a7b44dc2116eb89b1a4.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf98ccdf7b2a549cc849a72cdd6145b030.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع نصب", "دیواری"], ["کاربرد", "خانگی"], ["نوع بخاری", "PTC"],
      ["المنت", "سرامیکی"], ["کنترل", "ریموت"], ["مساحت گرمایش", "۹ تا ۱۸ مترمربع"]
    ],
    desc: "بخاری سرامیکی PTC دیواری ۲۰۰۰ وات مدل PTC-61 با ریموت کنترل، ترموستات قابل تنظیم و حفاظت‌های گرمایی و واژگونی.",
    supplier: "Cixi Langwen Electric Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601393242470.html"
  },
  154: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر آبی قابل حمل ۴ لیتری بدون تیغه — ریموت‌دار",
    en: "Portable 4L Refrigeration Small Air Cooler Fan Remote Control Vertical Leafless Cooling Fan",
    badge: "قابل حمل ۴ لیتری",
    price: "$26.50", unit: "قیمت هر عدد",
    tiers: [[2, "$26.50"], [500, "$25.50"], [1000, "$24.50"], [5000, "$23.50"]],
    moq: "۲ عدد",
    chips: ["بدون تیغه", "کنترل از راه دور", "کم‌مصرف", "مخزن ۴ لیتری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H25173214cda444959db626c8363c135c3.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2d5116d472e8444aa73e415f57234839a.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3f227d45cee24cefbc7da3e7afc4009dS.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نکته آگهی", "ظرفیت ۴ لیتری در عنوان ذکر شده؛ ظرفیت و وزن مدل واقعی و ترتیب کالاهای ۱۵۴ و ۱۵۵ تأیید شود."],
      ["نوع", "برجی"], ["ویژگی", "کم‌مصرف، دوستدار محیط زیست، بدون تیغه"], ["منبع انرژی", "برقی"],
      ["کنترل", "از راه دور"], ["توان", "۷۰ وات"], ["خاستگاه", "گوانگ‌دونگ چین"]
    ],
    desc: "کولر آبی قابل حمل ۴ لیتری با طراحی بدون تیغه و ریموت کنترل؛ خنک‌کنندهٔ کم‌مصرف با گواهی CE مناسب اتاق خواب و دفتر.",
    supplier: "Shenzhen City Gaowangfei Technology Company Limited",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601384083130.html"
  },
  162: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "کولر گازی اسپلیت هوشمند دواینورتر — سرمایش و گرمایش با وای‌فای",
    en: "Smart Dual Inverter Split AC 9000-36000 BTU Cooling Heating WiFi",
    badge: "دواینورتر هوشمند",
    price: "$188", unit: "قیمت هر دستگاه",
    tiers: [[100, "$188"], [1000, "$178"], [2000, "$168"]],
    moq: "۱۰۰ دستگاه",
    chips: ["دواینورتر", "سرمایش و گرمایش", "وای‌فای", "مبرد R410A/R32"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H1ceecdb45d554d6ca85857d0636fc251U.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb99d788473b54569bd6ea6d2148baf837.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H61f6bde9197c4479b8424fee62dc7255N.png_960x960q80.jpg"
    ],
    specs: [
      ["ظرفیت", "۹۰۰۰ تا ۲۴۰۰۰ BTU"], ["مبرد", "R410A / R32"], ["ریموت", "دارد"],
      ["منبع انرژی", "برقی"], ["تایمر", "دارد"], ["خاستگاه", "گوانگ‌دونگ چین"]
    ],
    desc: "کولر گازی اسپلیت هوشمند با کمپرسور دواینورتر، سرمایش و گرمایش، کنترل وای‌فای و تایمر؛ ظرفیت ۹۰۰۰ تا ۳۶۰۰۰ BTU.",
    supplier: "Zhengzhou Top Refrigeration Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601918954995.html"
  },
  164: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه حکاکی ضربه‌ای سنگ قبر — حکاکی پرتره روی گرانیت",
    en: "High Quality Tombstone Engraving Machine Granite Impact Engraver for Portrait",
    badge: "حکاکی گرانیت",
    price: "از $4,600", unit: "قیمت هر دستگاه (بسته به مدل: $4,600 تا $5,600)",
    tiers: [["سفارش عمده", "$4,600 – $5,600 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["حکاکی ضربه‌ای", "پرترهٔ سنگ قبر", "گرانیت", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H579aef72675f444f85d2a78dd6304ee57.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hade1df2355e64280b7f56e1cea6c8dc9p.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H34a16da31c7b4277ae57136d4de40070l.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "دستگاه حکاکی سنگ"], ["کاربرد", "گرانیت"], ["ولتاژ", "۲۲۰ تا ۳۸۰ ولت"],
      ["خاستگاه", "پکن چین"], ["برند", "JCX"]
    ],
    desc: "دستگاه حکاکی ضربه‌ای باکیفیت برای حکاکی تصاویر و متون روی سنگ قبر، گرانیت و مرمر؛ مناسب ساخت پرترهٔ یادبود با گواهی اروپایی.",
    supplier: "Beijing Yandiao CNC Machine Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600565290400.html"
  },
  165: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه لیزر CO2 برش و حکاکی چندکاره — سنگ، چوب، پلاستیک",
    en: "Zero Waste Maximum Precision CO2 Laser Cutting Engraving Etching Machine Multi Function for Stone Wood Plastic",
    badge: "لیزر CO2 چندکاره",
    price: "$1,630", unit: "قیمت هر دستگاه",
    tiers: [[1, "$1,630"], [5, "$1,500"]],
    moq: "۱ دستگاه",
    chips: ["CO2 CNC", "چند ماده‌ای", "خنک‌کاری آبی", "دقت بالا"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H124421b16d9b484f9f687f2bf94a8b282.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H72ce3e1e54574bde834bb07e48e5e551J.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9e8687fed24841b09fc228b8072c1e7aB.jpg_960x960q80.jpg"
    ],
    specs: [
      ["مواد قابل استفاده", "اکریلیک، کریستال، شیشه، چرم، MDF، فلز، کاغذ، پلاستیک، سنگ، چوب"],
      ["نوع لیزر", "CO2"], ["عمق حکاکی", "کمتر از ۰.۱ میلی‌متر"], ["سرعت حکاکی", "۰ تا ۶۰۰۰۰ میلی‌متر بر دقیقه"],
      ["خنک‌کاری", "آبی"], ["CNC", "دارد"]
    ],
    desc: "دستگاه برش، حکاکی و اچینگ لیزر CO2 چندکاره با حداکثر دقت و ضایعات صفر؛ مناسب سنگ، چوب، پلاستیک و پارچه با کنترل CNC.",
    supplier: "Beijing Yandiao CNC Machine Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601793106921.html"
  },
  166: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه حکاکی CNC سنگ قبر و یادبود — حکاکی ضربه‌ای دقیق",
    en: "Efficient Tombstone Monument Engraving Machine Step Craft CNC Headstone Impact Engraving Machine",
    badge: "CNC دقت ۰.۰۵",
    price: "از $2,200", unit: "قیمت هر دستگاه (بسته به مدل: $2,200 تا $2,850)",
    tiers: [["سفارش عمده", "$2,200 – $2,850 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["حکاکی ضربه‌ای", "دقت ۰.۰۵ میلی‌متر", "مرمر و گرانیت", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hb3cbe97d38ed473da4024d8326d494f4c.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb7e14c0cedab4f28afb00a0541e2de12K.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H94fe405ecc9e4960bb394ead41866b42l.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "دستگاه حکاکی سنگ"], ["کاربرد", "مرمر، گرانیت، گابرو، بازالت، شیشه"], ["ولتاژ", "۲۲۰ تا ۳۸۰ ولت"],
      ["توان", "۱.۸ کیلووات"], ["خاستگاه", "پکن چین"], ["برند", "JCX-Y"]
    ],
    desc: "دستگاه حکاکی ضربه‌ای CNC برای سنگ قبر و یادبود با دقت موقعیت‌یابی ۰.۰۵ میلی‌متر؛ حکاکی تصاویر و متون روی مرمر، گرانیت و شیشه.",
    supplier: "Beijing Yandiao CNC Machine Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600683621992.html"
  },
  163: {
    cat: "hvac", catLabel: "گرمایش و سرمایش",
    fa: "بخاری کانوکتور هوشمند شیشه‌ای — اپلیکیشن و لمسی",
    en: "Smart Electric Glass Panel Convector Heater with App and Touch Controls Wall Mounting or Freestanding",
    badge: "شیشه‌ای هوشمند",
    price: "$37", unit: "قیمت هر عدد",
    tiers: [[200, "$37"], [1000, "$35"], [2000, "$33"]],
    moq: "۲۰۰ عدد",
    chips: ["اپلیکیشن و لمسی", "ضدآب IP24", "قفل کودک", "المنت آلومینیومی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hf25bad27e43b4fe281418805b07ad6b2U.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hfe1fa89297cc4d7db59f273322380c8dw.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5091c30d237a4c08842f3482bc9c65fbo.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "OEM"], ["نوع نصب", "دیواری و ایستاده"], ["کاربرد", "هتل، تجاری، خانگی، حمام، اداری"],
      ["نوع بخاری", "کانوکتور"], ["المنت", "آلومینیومی X شکل"], ["ویژگی‌ها", "ترموستات، ضدآب، حالت‌های راحت/اکو/ضدیخ، تایمر ۲۴ ساعته، قفل کودک، اپلیکیشن"]
    ],
    desc: "بخاری کانوکتور هوشمند با پنل شیشهٔ سکوریت، کنترل اپلیکیشن و لمسی، ضدآب IP24 و حالت‌های راحت/اکو/ضدیخ؛ قابل نصب دیواری یا ایستاده.",
    supplier: "Ningbo Davos Electrical Appliance Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601425800736.html"
  },
  167: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پرس هیدرولیک ۱۲۵ تنی کارگاهی — CNC",
    en: "125 Ton Hydraulic Press for Factory Shops CNC Punching Machine",
    badge: "پرس ۱۲۵ تن CNC",
    price: "$13,590", unit: "قیمت هر دستگاه",
    tiers: [[1, "$13,590"], [20, "$12,600"]],
    moq: "۱ دستگاه",
    chips: ["۱۲۵ تن", "CNC", "پانچ مکانیکی", "ولتاژ ۳۸۰/۲۲۰/۱۱۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/S3d1b1001774346deaa264597c53e2d8bs.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/S4e7f180a8bd143bbb9fa40a148951af73.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H04c627c3dc5c4a9ab15d38c8f87c3aaew.png_960x960q80.jpg"
    ],
    specs: [
      ["نوع دستگاه", "پرس پانچ"], ["منبع قدرت", "مکانیکی"], ["ولتاژ", "۳۸۰ / ۲۲۰ / ۱۱۰ ولت"],
      ["کورس لغزنده", "۱۸۰ میلی‌متر"], ["خاستگاه", "شانگهای چین"], ["CNC", "دارد"]
    ],
    desc: "پرس هیدرولیک ۱۲۵ تنی مناسب کارگاه‌ها و کارخانه‌ها با کنترل CNC؛ مناسب پانچ ورق و عملیات پرسکاری با کورس ۱۸۰ میلی‌متر.",
    supplier: "Shanghai Yiduan Machine Tool Manufacturing Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_10000043543532.html"
  },
  168: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه بلوک‌زنی هیدرولیک خودکار QT4-16 — بلوک توخالی استاندارد",
    en: "HF Machinery Hydraulic Press QT4-16 Automatic Hollow Block Making Machine",
    badge: "بلوک‌زن QT4-16",
    price: "$15,900", unit: "قیمت هر دستگاه",
    tiers: [[1, "$15,900"], [3, "$12,500"]],
    moq: "۱ دستگاه",
    chips: ["هیدرولیک خودکار", "بلوک توخالی", "جدول و interlock", "ظرفیت ۵۷۶۰ قطعه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H9aaa6977025b402c9a7b54bce47a72739.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6d721d0ea43f4c8e90e052869d1072f4B.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H07e47ee4f78247f58b3854e702cdbd2fx.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "بلوک‌زن توخالی، جدول‌زن، interlock"], ["مادهٔ اولیه", "بتن"], ["فرآیند", "خط تولید آجر"],
      ["روش", "هیدرولیک"], ["خودکار", "بله"], ["ولتاژ", "مطابق شرایط محلی"]
    ],
    desc: "دستگاه بلوک‌زنی هیدرولیک خودکار QT4-16 برای تولید بلوک توخالی، جدول و آجر interlock؛ ظرفیت تا ۵٬۷۶۰ قطعه در ۸ ساعت با گارانتی یک‌ساله.",
    supplier: "Qingdao HF Machinery Technology Co., LTD.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601701712835.html"
  },
  170: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه پرس و برش هیدرولیک سنگ HLSY-S81 — کوارتز، مرمر، گرانیت",
    en: "Hualong Machinery HLSY-S81 Recycled Quartz Marble Slab Hydraulic Pressing Granite Paving Stone Stamping Machine",
    badge: "پرس سنگ HLSY-S81",
    price: "$4,300", unit: "قیمت هر دستگاه",
    tiers: [[1, "$4,300"], [3, "$3,800"], [5, "$3,000"]],
    moq: "۱ دستگاه",
    chips: ["پرس هیدرولیک", "سنگ فرش", "کوارتز و مرمر", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hd33fe7231ce4480aab4ad01e2ab55f9bg.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H59f140c82eda4a508872108a9c8ac1cfe.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4048cc79d505487097b31d6fa2fbea82A.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "دستگاه پرس سنگ"], ["کاربرد", "سنگ فرش"], ["خاستگاه", "فوجیان چین"],
      ["توان", "۷.۵ کیلووات"], ["برند", "Hualong"], ["گارانتی", "۱ ساله"]
    ],
    desc: "دستگاه پرس و برش هیدرولیک Hualong مدل HLSY-S81 برای فرم‌دهی اسلاب‌های کوارتز، مرمر، گرانیت و سنگ فرش بازیافتی؛ توان ۷.۵ کیلووات.",
    supplier: "Fujian Province Hualong Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600726567117.html"
  },
  171: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "سیستم بازیافت آب HLWR-4/500 — تصفیهٔ فاضلاب صنعت سنگ",
    en: "HUALONG Machinery HLWR-4/500 Eco Water Recycling System Wastewater Treatment Filter Press for Stone Industry",
    badge: "بازیافت آب صنعت سنگ",
    price: "$11,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$11,000"], [3, "$9,900"]],
    moq: "۱ دستگاه",
    chips: ["بازیافت آب", "فیلترپرس ۸ پلیتی", "بدنهٔ فولادی", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H8034dedd0bbb445eaea03d1538f04035n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H36fc60f226a94b3c896c7d834ff73ef4X.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf40c5ff60f284c8fa140f3cf2ede388an.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "تجهیزات زیست‌محیطی"], ["کاربرد", "بازیافت آب"], ["خاستگاه", "چین"],
      ["توان", "۸ کیلووات"], ["برند", "Hualong"], ["گارانتی", "۱ ساله"]
    ],
    desc: "سیستم اکو بازیافت آب HLWR-4/500 با فیلترپرس ۸ پلیتی و بدنهٔ فولادی؛ تصفیهٔ پساب صنعت سنگ و بازگردانی آب تمیز به چرخهٔ تولید.",
    supplier: "Fujian Province Hualong Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601036097831.html"
  },
  172: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه حکاکی CNC دوکارهٔ سنگ — یادبود و پنل‌های برجسته",
    en: "Dual-Spindle CNC Stone Engraving Machine for Granite, Marble Memorials and Relief Panels",
    badge: "دوکارهٔ CNC",
    price: "$7,070", unit: "قیمت هر دستگاه",
    tiers: [[1, "$7,070"], [10, "$6,060"]],
    moq: "۱ دستگاه",
    chips: ["دو محور CNC", "گرانیت و مرمر", "پنل برجسته", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H600960e606434ed3a467a659fea2cebfh.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H243ccae9a89d48b68b929df41dfedf460.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5015b9b7bd094143ac16da99054e710ex.jpg_960x960q80.jpg"
    ],
    specs: [
      ["وزن", "۱۰۰۰ کیلوگرم"], ["برند", "JD"], ["ولتاژ", "۳۸۰ ولت"],
      ["توان", "۹ کیلووات"], ["اجزای اصلی", "بلبرینگ، گیربکس، دنده، موتور"]
    ],
    desc: "دستگاه حکاکی CNC دو محوره برای حکاکی روی گرانیت، مرمر، سنگ‌های یادبود و پنل‌های برجسته؛ توان ۹ کیلووات با گواهی CE.",
    supplier: "DONGGUAN DIAOBAO AUTOMATION EQUIPMENT CO., LTD.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601995149585.html"
  },
  173: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پرس هیدرولیک ساخت آجر و کاشی رسی — خط تولید آجر",
    en: "Clay Bricks Tiles Making Machinery Hydraulic Press for Brick and Tile Plant",
    badge: "پرس آجر و کاشی",
    price: "$1,690", unit: "قیمت هر دستگاه",
    tiers: [[1, "$1,690"], [3, "$1,590"], [5, "$1,200"]],
    moq: "۱ دستگاه",
    chips: ["آجر رسی", "AAC", "پرس هیدرولیک", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hf7ff9ac604e740f3a49cd57538b693b1v.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H962098db0aad475987ca583af91426bdp.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5c9c6ca0097648038042ef81e72a6377k.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "بلوک‌زن توخالی، جدول‌زن، interlock، AAC"], ["مادهٔ خام", "رس"], ["فرآیند", "خط تولید آجر"],
      ["خاستگاه", "هنان چین"], ["برند", "WANLONG"], ["گارانتی", "۱ ساله"]
    ],
    desc: "پرس هیدرولیک خط تولید آجر و کاشی رسی WANLONG؛ تولید بلوک توخالی، جدول، interlock و AAC با گواهی CE و گارانتی یک‌ساله.",
    supplier: "Gongyi Wanlong Machinery Manufacturing Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602040458791.html"
  },
  174: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه خردکن چکشی قابل حمل — گرانیت و بتن",
    en: "Hot Sale Portable Hammer Grinder Granite Concrete Crusher Equipment",
    badge: "خردکن چکشی قابل حمل",
    price: "$2,078", unit: "قیمت هر دستگاه",
    tiers: [[1, "$2,078"]],
    moq: "۱ دستگاه",
    chips: ["چکشی", "ظرفیت ۳-۱۰ تن بر ساعت", "قابل حمل", "سنگ و شیشه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H26b7bdaee0f047c5bdd7dee68148083bA.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H519f782b4e674687853810134a80a0c6V.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5fcddc13cf93438c9ca2fb46a72d79ac8.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "خردکن چکشی"], ["ظرفیت", "۳ تا ۱۰ تن بر ساعت"], ["موتور", "استپر"],
      ["کاربرد", "شیشه، سنگ، ماسه"], ["خاستگاه", "هنان چین"]
    ],
    desc: "خردکن چکشی قابل حمل برای خرد کردن گرانیت، بتن، شیشه و سنگ با ظرفیت ۳ تا ۱۰ تن بر ساعت؛ مناسب کارگاه‌های کوچک و سیار.",
    supplier: "Henan Hongxing Mining Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601583254532.html"
  },
  175: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه ماسه‌ساز فوق‌ریز FGM — سنگ‌شکن ضربه‌ای شفت عمودی",
    en: "FGM Series Ultrafine Grinding Sand Making Machine Vertical Shaft Impact Crusher for Concrete Asphalt Mortar",
    badge: "ماسه‌ساز FGM",
    price: "$7,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$7,000"]],
    moq: "۱ دستگاه",
    chips: ["ماسه‌ساز VSI", "بتن و آسفالت", "۲۰۰ کیلووات", "گزارش تست ماشین‌آلات"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H5589bfe556d4481d8c503b475d508217d.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H88ada26f685a465ab195e24539d6ba0ck.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H23c0bbd2261947d68e5ba7821609f865R.jpg_960x960q80.jpg"
    ],
    specs: [
      ["بازرسی خروجی", "ویدیو ارائه می‌شود"], ["گزارش تست", "ارائه می‌شود"], ["اجزای اصلی", "موتور"],
      ["خاستگاه", "هنان چین"], ["ولتاژ", "۲۲۰ ولت"], ["توان", "۲۰۰ کیلووات"]
    ],
    desc: "دستگاه ماسه‌ساز فوق‌ریز سری FGM با سنگ‌شکن ضربه‌ای شفت عمودی (VSI) برای تولید ماسهٔ ریز بتن، آسفالت و ملات خشک.",
    supplier: "Henan Hongxing Mining Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601885762537.html"
  },
  169: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "دستگاه بلوک‌زن نیمه‌اتوماتیک QT4-25 — پرس هیدرولیک",
    en: "QT4-25 Semi Automatic Block Making Machine Hydraulic Press",
    badge: "نیمه‌اتوماتیک QT4-25",
    price: "$9,900", unit: "قیمت هر دستگاه",
    tiers: [[1, "$9,900"], [5, "$9,700"]],
    moq: "۱ دستگاه",
    chips: ["نیمه‌اتوماتیک", "پرس هیدرولیک", "بلوک توخالی و جدول", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H498e5f0099e74493b1dd7a18b3953498m.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Heaa0c0f1cdbb42cf959aec7f26b28284f.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8336ac9a653b4ec3ae202b2955447b3ak.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "بلوک‌زن توخالی، جدول‌زن، interlock"], ["مادهٔ خام", "بتن"], ["فرآیند", "خط تولید آجر"],
      ["روش", "هیدرولیک"], ["خودکار", "بله (نیمه‌اتوماتیک)"], ["ولتاژ", "مطابق شرایط محلی"]
    ],
    desc: "دستگاه بلوک‌زن نیمه‌اتوماتیک QT4-25 با پرس هیدرولیک؛ تولید بلوک توخالی، جدول و آجر interlock با گواهی CE و گارانتی یک‌ساله.",
    supplier: "Qingdao HF Machinery Technology Co., LTD.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601616805861.html"
  },
  176: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "فیدر زنجیری صفحه‌ای — تغذیهٔ سنگ‌شکن فکی در خطوط خردایش",
    en: "2026 Apron Feeder Plate Type Feeder Feeding to Jaw Crusher for Stone Crushing Plant",
    badge: "فیدر زنجیری ۲۰۰ تن",
    price: "$11,800", unit: "قیمت هر دستگاه",
    tiers: [[1, "$11,800"], [2, "$10,500"]],
    moq: "۱ دستگاه",
    chips: ["فیدر زنجیری", "ظرفیت ۳۰-۲۰۰ تن بر ساعت", "موتور AC", "خطوط خردایش"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4455d26a97464bdcafef479b7d57dba02.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H33525a7c4c18464facb3bceccb681d9a8.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd352979d756d49baa43e1ce29be46f00b.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "فیدر، فیدر ارتعاشی"], ["ظرفیت", "۳۰ تا ۲۰۰ تن بر ساعت"], ["موتور", "AC"],
      ["کاربرد", "کارخانهٔ خردایش معدن"], ["خاستگاه", "هنان چین"], ["برند", "HXJQ"]
    ],
    desc: "فیدر زنجیری صفحه‌ای برای تغذیهٔ یکنواخت سنگ‌شکن فکی در کارخانه‌های خردایش سنگ؛ ظرفیت ۳۰ تا ۲۰۰ تن بر ساعت با موتور AC.",
    supplier: "Henan Hongxing Mining Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600913969147.html"
  },
  177: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "مرکز پردازش CNC سنگ ۳۰۲۰ — برش گرانیت، مرمر، کوارتز",
    en: "Professional 3020 CNC Stone Processing Center for Granite Marble Quartz Cutting",
    badge: "مرکز CNC ۳۰۲۰",
    price: "$10,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$10,000"], [3, "$9,500"]],
    moq: "۱ دستگاه",
    chips: ["CNC روتر", "برش گرانیت", "طول برش ۳ متر", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/A753124cc0c4c4dcea64832cd597392f5c.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ae173e1e887d845b6bbafa8a09a207d091.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/A269031a0a93c4181b748b98a0a96f1070.png_960x960q80.jpg"
    ],
    specs: [
      ["رنگ", "آبی، سفید، سبز"], ["حداکثر طول برش", "۳۰۰۰ میلی‌متر"], ["نوع", "روتر CNC"],
      ["کاربرد", "گرانیت، مرمر، کوارتز"], ["ولتاژ", "۳۸۰ ولت"], ["خاستگاه", "شاندونگ چین"]
    ],
    desc: "مرکز پردازش حرفه‌ای CNC سنگ مدل ۳۰۲۰ برای برش و حکاکی گرانیت، مرمر و کوارتز با حداکثر طول برش ۳ متر و گواهی CE.",
    supplier: "Shandong Igolden Cnc Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_12000002824274.html"
  },
  180: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پولک‌های رنگی سنگی کف اپوکسی — کف‌پوش تزئینی رزینی",
    en: "Epoxy Floor Flakes Colored Stone Chips for Decorative Resin Flooring Projects",
    badge: "پولکی تزئینی",
    price: "$1.10", unit: "قیمت هر کیلوگرم",
    tiers: [[100, "$1.10"], [1000, "$0.95"], [5000, "$0.85"]],
    moq: "۱۰۰ کیلوگرم",
    chips: ["پولکی", "گواهی RoHS", "کف گاراژ و نمایشگاه", "اپوکسی خودتراز"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H25633eb94df94ad5a90df9541ae2b6d7E.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5878e97f9a194ee9ba2f8e69c3f91c7eC.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Haf3c1d82f13c49cdb7c873641233be8a2.jpg_960x960q80.jpg"
    ],
    specs: [
      ["کاربرد", "کف گاراژ، نمایشگاه، فروشگاه"], ["مدل", "QED040201"], ["برند", "QED"],
      ["خاستگاه", "هیبی چین"], ["شکل", "پولکی"]
    ],
    desc: "پولک‌های رنگی سنگی برای کف‌پوش‌های اپوکسی و رزینی تزئینی؛ مناسب گاراژ، نمایشگاه و فروشگاه‌ها با گواهی RoHS.",
    supplier: "Hebei Quanerduo Mining Development Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602046072889.html"
  },
  179: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پوشش سنگ شستهٔ رزینی مقاوم UV — کف‌پوش ضدلغزش",
    en: "UV Resistant Resin Washed Stone Coating Anti-Slip Flooring for Garden Patio Driveway",
    badge: "سنگ شستهٔ رزینی",
    price: "$1.30", unit: "قیمت هر کیلوگرم",
    tiers: [[25, "$1.30"], [1001, "$1"], [5001, "$0.86"]],
    moq: "۲۵ کیلوگرم",
    chips: ["مقاوم UV", "ضدلغزش", "نفوذپذیری بالا", "خمیری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H7931d9b4eef04aacb66cb00358d18a6fB.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5fdd5a0e4e6b428fb4c03c63167c9378I.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/He5dcc14ba061449cbcffedbd86e3ac16C.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "BAOLIA"], ["روش اجرا", "کاردک و پخش"], ["خاستگاه", "گوانگ‌دونگ چین"],
      ["مادهٔ اصلی", "اپوکسی"], ["حالت", "خمیری"], ["مصرف", "پوشش ساختمانی، رنگ خانه"]
    ],
    desc: "پوشش سنگ شستهٔ رزینی با مقاومت UV، نفوذپذیری بالا و سطح ضدلغزش؛ مناسب کف حیاط، پاسیو و ورودی‌ها.",
    supplier: "Guangdong Baoli Lai New Material Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602004551979.html"
  },
  181: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "رنگ کف اپوکسی سنگ شستهٔ رزینی — طراحی حیاط و فضای باز",
    en: "Hot Sales Epoxy Resin Floor Coating Wash Stone Resin Bound Patio Design Premium Paint",
    badge: "سنگ شستهٔ Harpu",
    price: "$1.15", unit: "قیمت هر کیلوگرم",
    tiers: [[100, "$1.15"], [500, "$0.95"], [2000, "$0.80"]],
    moq: "۱۰۰ کیلوگرم",
    chips: ["ذرات سنگ طبیعی", "ضدآب", "کاردک دسته‌ای", "فضای باز"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Ha8917a1abe4349d08730cfbfbaa0854cn.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0baa91617b8041e1ac919fc5da75ebbbH.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2f25863cbc404f4e9fa9c7e82138392bp.jpg_960x960q80.jpg"
    ],
    specs: [
      ["برند", "Harpu"], ["روش اجرا", "کاردک دسته‌ای"], ["خاستگاه", "گوانگ‌دونگ چین"],
      ["مادهٔ اصلی", "ذرات سنگ طبیعی رنگی"], ["ویژگی", "ضدآب"]
    ],
    desc: "رنگ کف اپوکسی سنگ شسته با ذرات سنگ طبیعی رنگی و مقاومت بالای ضدآب؛ طراحی زیبا برای حیاط، پاسیو و فضاهای باز.",
    supplier: "Foshan Harpu Import And Export Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601441354500.html"
  },
  178: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "اره پلی CNC چهارمحوره — برش سنگ مرمر و گرانیت",
    en: "4 Axis CNC Bridge Saw Marble Granite Stone Cutting Machine",
    badge: "ارهٔ پلی ۴ محوره",
    price: "$13,500", unit: "قیمت هر دستگاه",
    tiers: [[1, "$13,500"], [50, "$9,890"]],
    moq: "۱ دستگاه",
    chips: ["۴ محور CNC", "برش مرمر", "۷.۵ کیلووات", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/A7bf4a01df6d6496996b7dfceff1d3f06W.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/A763594e4146940cd94d7268b6b8b248aJ.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/A61420a55c6eb40ac8b62212bcfe6267aK.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع", "ارهٔ پلی"], ["کاربرد", "مرمر، گرانیت"], ["ولتاژ", "۳۸۰ ولت / ۵۰ هرتز"],
      ["خاستگاه", "شاندونگ چین"], ["توان", "۷.۵ کیلووات"], ["برند", "iGOLDENCNC"]
    ],
    desc: "اره پلی CNC چهارمحوره برای برش اسلاب‌های مرمر و گرانیت با توان ۷.۵ کیلووات و گواهی CE؛ مناسب کارگاه‌های سنگ‌بری.",
    supplier: "Shandong Igolden Cnc Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600784381078.html"
  },
  183: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پوشش کف اپوکسی پولک گرانیتی — رزین، هاردنر، پرایمر",
    en: "Granite Flakes Epoxy Floor Coating Resin Hardener Primer Paint for Garage",
    badge: "پولک گرانیتی",
    price: "$5.51", unit: "قیمت هر کیلوگرم",
    tiers: [[200, "$5.51"], [10000, "$5.30"]],
    moq: "۲۰۰ کیلوگرم",
    chips: ["پولک گرانیتی", "رزین و هاردنر", "قلمو و پوشش", "کف گاراژ"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H990c73d7b0c242008815e9a3613bd91bL.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H7588136f00614c708fec599dafce4081Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9cc601c92b7c4986a23dac4d502be9afV.jpg_960x960q80.jpg"
    ],
    specs: [
      ["CAS", "81-21-0"], ["برند", "Ruisan"], ["روش اجرا", "قلمو و پوشش"],
      ["خاستگاه", "شاندونگ چین"], ["مادهٔ اصلی", "پولک گرانیتی"]
    ],
    desc: "پوشش کف اپوکسی با پولک‌های گرانیتی، به‌همراه رزین، هاردنر و پرایمر؛ مناسب کف گاراژها و کارگاه‌ها با مقاومت شیمیایی بالا.",
    supplier: "Shandong Ruisan Chemical Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601209649647.html"
  },
  182: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "چسب اپوکسی گرانیت و مرمر — با هاردنر دو جزئی",
    en: "Linyi Factory Epoxy Glue for Granite Marble Glue with Hardener",
    badge: "اپوکسی دو جزئی",
    price: "$0.86", unit: "قیمت هر کیلوگرم",
    tiers: [[1, "$0.86"], [1200, "$0.78"], [4800, "$0.68"]],
    moq: "۱ کیلوگرم",
    chips: ["دو جزئی", "گرانیت و مرمر", "هاردنر", "اپوکسی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcee066bc9b4b4c11b8a0616f7d50569aZ.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H58cfae29ba1c4dec8210819dfc0034287.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9ced61bf059b44889fb433cd412e9edcQ.jpg_960x960q80.jpg"
    ],
    specs: [
      ["طبقه‌بندی", "چسب‌های دو جزئی"], ["برند", "GREEN HEALTH"], ["خاستگاه", "شاندونگ چین"],
      ["مادهٔ اصلی", "اپوکسی"]
    ],
    desc: "چسب اپوکسی دو جزئی با هاردنر برای چسباندن و ترمیم سنگ‌های گرانیتی و مرمری؛ چسبندگی بالا و مقاومت مکانیکی مناسب کارگاه‌های سنگ.",
    supplier: "Shandong Pinguan New Material Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600626814980.html"
  },
  185: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "رنگ سنگ شستهٔ اقتصادی اپوکسی — سنگدانهٔ نمایان بتن",
    en: "Economical Epoxy Resin Gravel Washed Stone Resin Exposed Aggregate Concrete Paint",
    badge: "سنگ شستهٔ اقتصادی",
    price: "$4.69", unit: "قیمت هر واحد",
    tiers: [[20, "$4.69"], [100, "$4.38"], [1000, "$1.01"]],
    moq: "۲۰ عدد",
    chips: ["اکریلیک", "قلمو", "سنگدانهٔ نمایان", "شیری"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hff0afa4b524f40e38a2f0e90e1720ba49.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9804ed587da14171bc19db85a6463173P.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Ha8dfc4173ece4f2495f67ce136901718r.png_960x960q80.jpg"
    ],
    specs: [
      ["CAS", "79-10-7"], ["برند", "ZTDB"], ["روش اجرا", "قلمو"],
      ["خاستگاه", "هنان چین"], ["مادهٔ اصلی", "اکریلیک"]
    ],
    desc: "رنگ سنگ شستهٔ اقتصادی بر پایهٔ اکریلیک برای ایجاد نمای سنگدانهٔ نمایان روی بتن؛ مناسب پیاده‌رو، حیاط و نمای ساختمان.",
    supplier: "Lanzhou Zhitong Debang Materials Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601536519805.html"
  },
  184: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "رزین اپوکسی پلی‌اورتان NPER 133L — پرایمر کف کم‌ویسکوز",
    en: "Nanya NPER 133L Polyurethane Modified Liquid Epoxy Resin Low Viscosity Floor Primer",
    badge: "NPER 133L کم‌ویسکوز",
    price: "$2.50", unit: "قیمت هر کیلوگرم",
    tiers: [[500, "$2.50"], [3000, "$2.20"]],
    moq: "۵۰۰ کیلوگرم",
    chips: ["پلی‌اورتان اصلاح‌شده", "کم‌ویسکوز", "Halogen-Free", "پرایمر کف"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc931d6ac81354a83bdf3e3a24f3fe745Q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb34d4fe7661c404f880c206eacf99107x.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H897dc0e6752e4fb4bb752eb942463e58W.png_960x960q80.jpg"
    ],
    specs: [
      ["برند", "Nanya"], ["خاستگاه", "چین"], ["نوع محصول", "رزین اپوکسی"],
      ["نام دیگر", "رزین اپوکسی"], ["گواهی", "Halogen-Free"]
    ],
    desc: "رزین اپوکسی مایع اصلاح‌شده با پلی‌اورتان NPER 133L با ویسکوزیتهٔ پایین؛ مناسب چسباندن فلز، سنگ، پلاستیک، چوب و شیشه و پرایمر کف.",
    supplier: "Thousands Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601787433750.html"
  },
  186: {
    cat: "stone", catLabel: "صنعت سنگ و بتن",
    fa: "پوشش هنری اکریلیک اپوکسی — افکت سنگ شسته برای دیوار و کف",
    en: "New Trends Epoxy Resin Acrylic Art Wall Coating Exterior Floor Paint Washed Stone Effect",
    badge: "افکت سنگ شسته",
    price: "$0.95", unit: "قیمت هر کیلوگرم",
    tiers: [[25, "$0.95"], [201, "$0.90"], [1001, "$0.85"], [5001, "$0.80"]],
    moq: "۲۵ کیلوگرم",
    chips: ["اکریلیک", "قلمو", "خشک‌شدن ≤۴ ساعت", "کم‌VOC"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hc7d10ffa8b56446d86c84bdf0f18d485h.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd23e788e95704744b92401c880daade77.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc5336a22419847a1a2d53e17994bc0032.jpg_960x960q80.jpg"
    ],
    specs: [
      ["روش اجرا", "قلمو"], ["خاستگاه", "گوانگ‌دونگ چین"], ["مادهٔ اصلی", "اکریلیک"],
      ["خشک‌شدن سطح", "≤ ۴ ساعت"], ["ویژگی", "امولسیون کوپلیمر اکریلیک، کم‌VOC"]
    ],
    desc: "پوشش هنری اکریلیک-اپوکسی با افکت سنگ شسته برای دیوار و کف‌های بیرونی؛ اجرای آسان با قلمو و خشک‌شدن سریع زیر ۴ ساعت.",
    supplier: "Foshan Huntsman Paint Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601443350126.html"
  },
  187: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط اکستروژن لولهٔ PVC — قطر ۱۱۰ تا ۲۵۰ میلی‌متر",
    en: "Brand Motor 110 to 250mm Diameter PVC Plastic Pipe Extrusion Machine",
    badge: "اکستروژن PVC ۲۵۰",
    price: "از $60,000", unit: "قیمت هر خط (بسته به پیکربندی: $60,000 تا $100,000)",
    tiers: [["سفارش عمده", "$60,000 – $100,000 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["دو ماردونه", "PVC و UPVC", "ولتاژ ۳۸۰", "انطباق اروپایی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Haed0c39b6d9649038f4e364113f90d08K.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H8fb30eb13c964567bbab6be2f272dec3u.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0606efae252f441482fada38f20ba697D.png_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC، UPVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "۸۰ میلی‌متر"], ["نسبت L/D", "۳۳:۱"], ["ولتاژ", "۳۸۰ ولت"]
    ],
    desc: "خط اکستروژن لولهٔ PVC با موتور برند، قطر ۱۱۰ تا ۲۵۰ میلی‌متر؛ اکسترودر دو ماردونه با نسبت ۳۳:۱ و انطباق با استانداردهای ماشین‌آلات اروپا.",
    supplier: "Zhangjiagang Jumu Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601904318866.html"
  },
  188: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه اکستروژن شیلنگ مارپیچ موج‌دار PP/PE/PVC",
    en: "PP PE PVC Corrugated Spiral Hose Extruder Pipe Making Machine",
    badge: "شیلنگ مارپیچ",
    price: "$31,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$31,000"], [2, "$25,000"]],
    moq: "۱ دستگاه",
    chips: ["PP/PE/PVC", "لولهٔ پزشکی و الکتریکی", "ماردون ۶۵", "ولتاژ ۳۸۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3006073cb6bd443e81d12772d267ff847.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H48650b6d480449f6a503005a479dee1cZ.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Uaeb3b70fb0f44376bf8c82be431319588.png_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PE، PP، PVC، HDPE/PP، PLA"], ["کاربرد", "لوله"], ["قطر ماردون", "۶۵ میلی‌متر"],
      ["نسبت L/D", "۳۰:۱"], ["ولتاژ", "۳۸۰ ولت ۵۰ هرتز"], ["جنس ماردون", "38CrMoALA"]
    ],
    desc: "دستگاه اکستروژن شیلنگ مارپیچ موج‌دار برای تولید لوله‌های پزشکی و الکتریکی از PP، PE و PVC؛ ماردون ۶۵ میلی‌متری با نسبت ۳۰:۱.",
    supplier: "Qingdao Ruijie Plastic Machinery Co.,ltd",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600191557185.html"
  },
  189: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط تولید لولهٔ داکت PVC چهاررشته — اکسترودر ماردون مخروطی",
    en: "Conical Two Screw Extruder PVC 4 Strand Conduit Pipe Production Line",
    badge: "چهاررشته ماردون مخروطی",
    price: "$3,000", unit: "قیمت هر خط",
    tiers: [[1, "$3,000"]],
    moq: "۱ خط",
    chips: ["ماردون مخروطی", "چهار رشته همزمان", "موتور AC کم‌مصرف", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H9c669b2e33394d6b8227dd4abdbd2216i.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H32c3bfec315a493c99de7779d1a7214fd.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf757f18226d945d786c8310f2c6f25b9k.jpg_960x960q80.jpg"
    ],
    specs: [
      ["درجهٔ خودکار", "خودکار"], ["ولتاژ", "۲۲۰ ولت"], ["ظرفیت", "۲۵۰ کیلوگرم بر ساعت"],
      ["ماشین‌آلات کلیدی", "اکسترودر پلاستیک"], ["وزن", "۲۰۰۰ تا ۵۰۰۰ کیلوگرم"]
    ],
    desc: "خط تولید لولهٔ داکت PVC چهاررشته با اکسترودر ماردون مخروطی؛ تولید همزمان چهار لوله، موتور AC کم‌مصرف و کنترل خودکار سطح آب وان خلأ.",
    supplier: "Zhangjiagang Detuo Machinery Co., Ltd",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601504191883.html"
  },
  190: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط اکستروژن شیلنگ آتش‌نشانی PVC",
    en: "Plastic PVC Fire Hose Extrusion Line Making Extruders Machines",
    badge: "شیلنگ آتش‌نشانی",
    price: "از $17,000", unit: "قیمت هر خط (بسته به مدل: $17,000 تا $20,500)",
    tiers: [["سفارش عمده", "$17,000 – $20,500 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["PVC", "دو ماردونه", "نسبت ۳۳:۱", "ولتاژ ۳۸۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hffc98150c375405cbde0d2f6a9bce920W.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hb1056aeb18a042a08861d4a09cc993ab0.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H540b97eaad3b4e7b83bb64d560f617b8S.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "SJ45/30 تا SJ75/30"], ["نسبت L/D", "۳۳:۱"], ["ولتاژ", "۳۸۰ ولت"]
    ],
    desc: "خط اکستروژن شیلنگ آتش‌نشانی PVC با اکسترودرهای دو ماردونه و نسبت L/D برابر ۳۳:۱؛ مناسب تولید لوله‌ها و شیلنگ‌های PVC.",
    supplier: "Qingdao Ruihang Plastic Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601700708416.html"
  },
  191: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "اکسترودر لولهٔ PVC/CPVC دو ماردونه",
    en: "Extruder PVC Tubes Twin Screw CPVC Pipe Extrusion Machine",
    badge: "CPVC دو ماردونه",
    price: "$21,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$21,000"]],
    moq: "۱ دستگاه",
    chips: ["دو ماردونه", "PVC و CPVC", "گواهی CE", "ولتاژ سفارشی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H93baa6cdf57e41f09458358837414e2dZ.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0f25bd2962d64515975e97f36cf442c2E.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H940893b3832b4730b5a71740342a40c1H.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "۶۵ میلی‌متر"], ["نسبت L/D", "۱۳۲:۱"], ["ولتاژ", "۳۸۰ ولت / ۵۰ هرتز یا سفارشی"]
    ],
    desc: "اکسترودر دو ماردونه برای تولید لوله‌های PVC و CPVC با قطر ماردون ۶۵ میلی‌متر؛ گواهی CE اروپا و امکان سفارشی‌سازی ولتاژ.",
    supplier: "Qingdao Ruijie Plastic Machinery Co.,ltd",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600464289244.html"
  },
  193: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه تولید لولهٔ PVC/UPVC — داکت برق، آبرسانی، آبیاری",
    en: "PVC UPVC Electric Conduit Water Supply Irrigation Plumbing Pipes Making Machine",
    badge: "لولهٔ برق و آبرسانی",
    price: "$18,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$18,000"], [2, "$17,000"]],
    moq: "۱ دستگاه",
    chips: ["PVC و UPVC", "داکت برق", "آبرسانی و آبیاری", "دو ماردونه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcba885b6959048b19b456b12d55b30531.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4308de0f0d6a4c5cbca236bd81addaebv.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hec7533e0f4ae4c01b560be2da34272d2o.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["نسبت L/D", "۲۲:۱"], ["ولتاژ", "۳۸۰ ولت"], ["جنس ماردون", "38CrMoALA"]
    ],
    desc: "دستگاه تولید لوله‌های PVC و UPVC برای داکت برق، سیستم‌های آبرسانی و آبیاری؛ اکسترودر دو ماردونه با جنس ماردون 38CrMoALA.",
    supplier: "Qingdao Topway Machinery Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601855415844.html"
  },
  192: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "اکسترودر شیلنگ PVC تک‌ماردون پرسرعت — لولهٔ گاز و نرم",
    en: "High Speed Single Screw Fully Automatic PVC Hose Extruder for Gas Pipe and Soft PVC Tube",
    badge: "تک‌ماردون پرسرعت",
    price: "$26,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$26,000"], [9, "$10,000"]],
    moq: "۱ دستگاه",
    chips: ["تک‌ماردون", "لولهٔ گاز", "گواهی CE", "ولتاژ ۲۲۰/۳۸۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H70810cd67d72439da9cc6c45a8d35b43x.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6b73a69703b349038729cb519e579705Z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H0565da855efd48e4bcf252abf2515193h.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "تک‌ماردون"],
      ["قطر ماردون", "۵۵ میلی‌متر"], ["نسبت L/D", "۲۸:۱"], ["ولتاژ", "۲۲۰/۳۸۰ ولت ۵۰ هرتز"]
    ],
    desc: "اکسترودر پرسرعت تک‌ماردون با گیربکس و موتور برند برای تولید لولهٔ گاز و لوله‌های نرم PVC؛ کاملاً خودکار با گواهی CE.",
    supplier: "Foshan Nanhai Jingdong Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601229614981.html"
  },
  194: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط تولید لولهٔ PVC دوبل داکت — اکسترودر ماردون مخروطی",
    en: "Plastic Pipe Making Machine PVC Double Conduit Pipe Extruder Production Line",
    badge: "داکت دوبل",
    price: "$45,000", unit: "قیمت هر خط",
    tiers: [[1, "$45,000"]],
    moq: "۱ دستگاه",
    chips: ["دو ماردونه", "ماردون 38CrMoALA", "خروجی ۱۰۰-۱۰۰۰ کیلو", "ولتاژ سفارشی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H3460de855b3f492298c37256fc8303b2j.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H4996811287cb49a6a0672b7e48c1f48df.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9e588490c2eb4c8f880b0e6c4cbe372dg.png_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "۶۵ میلی‌متر"], ["ولتاژ", "۳۸۰ ولت ۵۰ هرتز سه‌فاز یا سفارشی"], ["جنس ماردون", "38CrMoALA"]
    ],
    desc: "خط تولید لولهٔ PVC دوبل داکت با اکسترودر ماردون مخروطی؛ خروجی ۱۰۰ تا ۱۰۰۰ کیلوگرم بر ساعت و ماردون مقاوم 38CrMoALA.",
    supplier: "Zhangjiagang Sevenstars Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601373252802.html"
  },
  197: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه پرس پرچ و نصب مهرهٔ PEM — ورق فلزی M3 تا M10",
    en: "M3-M10 80kn 100kn Riveting Press PEM Nut Sheet Metal Fastener Insertion Machine",
    badge: "پرچ PEM ۱۰۰ کیلونیوتن",
    price: "$2,580", unit: "قیمت هر دستگاه",
    tiers: [[1, "$2,580"], [10, "$2,190"]],
    moq: "۱ دستگاه",
    chips: ["پنوماتیک", "M3 تا M10", "گارانتی ۱ ساله", "ویدیو بازرسی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H54aab3376e994d389a6af88311333f624.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hee52b6eccdf04f24a45e9feeb53ac7c4Y.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5ea532ac502246c0b08858cb60b9c6bdQ.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع دستگاه", "پرس پرچ پنوماتیک"], ["خاستگاه", "جیانگ‌سو چین"], ["منبع قدرت", "پنوماتیک"],
      ["گارانتی", "۱ ساله"], ["توان", "۰.۵ کیلووات"], ["بازرسی خروجی", "ویدیو ارائه می‌شود"]
    ],
    desc: "پرس پرچ پنوماتیک برای نصب مهره‌ها و اتصالات PEM روی ورق فلزی در سایزهای M3 تا M10 با نیروی ۸۰ تا ۱۰۰ کیلونیوتن.",
    supplier: "Tiger Equipment Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602037890922.html"
  },
  196: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط تولید لولهٔ PVC آبرسانی ۱/۲ تا ۶ اینچ — ماردون مخروطی دوبل",
    en: "PVC Pipe 1/2 to 6 Inch Water Supply Plumbing Production Machine Line Conical Double Screws",
    badge: "لولهٔ آبرسانی ۶ اینچ",
    price: "از $24,000", unit: "قیمت هر خط (بسته به پیکربندی: $24,000 تا $30,000)",
    tiers: [["سفارش عمده", "$24,000 – $30,000 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["آبرسانی", "ماردون مخروطی دوبل", "گواهی CE", "ولتاژ ۳۸۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H910d2662df644315a6dde302b3cb37c7j.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H39cb0d6b8a4d46c08ff1559c19e8ece4P.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hd38a17899e994d91bdcd343d26533a9eM.png_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC"], ["کاربرد", "لوله"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "۶۵ میلی‌متر"], ["نسبت L/D", "۱۳۲"], ["ولتاژ", "۳۸۰ ولت"]
    ],
    desc: "خط تولید لوله‌های PVC آبرسانی از ۱/۲ تا ۶ اینچ با اکسترودر ماردون مخروطی دوبل؛ گواهی CE و مناسب تأسیسات لوله‌کشی.",
    supplier: "QINGDAO FULLWIN MACHINERY CO., LTD.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601956965024.html"
  },
  198: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه پرس بریکت‌سازی برادهٔ فلزی — بازیافت ضایعات",
    en: "Metal Processing Industry Waste Metal Shavings Recycling Briquetting Press Machine",
    badge: "بریکت برادهٔ فلزی",
    price: "$11,000", unit: "قیمت هر دستگاه",
    tiers: [[1, "$11,000"], [2, "$10,500"], [3, "$9,800"]],
    moq: "۱ دستگاه",
    chips: ["PLC", "بازیافت براده", "گواهی CE", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H84a1c535351d42d5bb29ea54fe243800u.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5a84414afe714b28a5e41b57d1e0f5a0Q.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H3d4b5e53ee1c4dffa84b3da5afdfcfdeG.jpg_960x960q80.jpg"
    ],
    specs: [
      ["بازرسی خروجی", "ویدیو ارائه می‌شود"], ["وزن", "۱۰۰۰ کیلوگرم"], ["گزارش تست", "ارائه می‌شود"],
      ["اجزای اصلی", "PLC"], ["خاستگاه", "چین"], ["گارانتی", "۱ ساله"]
    ],
    desc: "پرس بریکت‌سازی برای بازیافت براده‌ها و ضایعات فلزی صنایع فلزکاری با کنترل PLC؛ کاهش حجم ضایعات و آماده‌سازی برای ذوب مجدد.",
    supplier: "Jiangyin Aupu Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600968289690.html"
  },
  195: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه برش لولهٔ خودکار چرخ‌دنده‌ای — استیل، PVC، آلومینیوم",
    en: "Automatic Gear-Driven Stainless Steel PVC Aluminum Alloy Metal Pipe Tube Cutting Machine",
    badge: "برش خودکار ۴ میلی‌متر",
    price: "$1,200", unit: "قیمت هر دستگاه",
    tiers: [[1, "$1,200"]],
    moq: "۱ دستگاه",
    chips: ["خودکار", "چند ماده‌ای", "ضخامت ۴ میلی‌متر", "گارانتی ۱ ساله"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H4df5c3ca04454fbeb4bba31a7da7efa0w.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc7ca172d88d84a949259fa8ecfb52d53I.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hae2fb7a0f4334a6bb239b7f90a878f394.jpg_960x960q80.jpg"
    ],
    specs: [
      ["مواد قابل برش", "برنج/مس، آلومینیوم، استیل، فولاد کربنی، پلاستیک، PVC"], ["اتوماسیون", "خودکار"],
      ["ضخامت برش", "۴ میلی‌متر"], ["ولتاژ", "۲۲۰/۳۸۰ ولت"], ["گارانتی", "۱ ساله"], ["توان نامی", "۲.۴ کیلووات"]
    ],
    desc: "دستگاه برش لولهٔ خودکار چرخ‌دنده‌ای برای استیل، PVC، آلومینیوم، مس و فولاد کربنی با ضخامت برش ۴ میلی‌متر.",
    supplier: "Zhangjiagang Heshun Machinery Manufacturer Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601536058483.html"
  },
  200: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه دایکست چدنی هیدرولیک PLC — قالب‌گیری قابلمهٔ چدنی",
    en: "Foundry PLC Hydraulic Cast Iron Molding Cold Chamber Die Casting Machine for Cast Iron Pot Blanks",
    badge: "دایکست چدنی PLC",
    price: "از $8,599", unit: "قیمت هر دستگاه (بسته به مدل: $8,599 تا $15,999)",
    tiers: [["سفارش عمده", "$8,599 – $15,999 / دستگاه"]],
    moq: "۱۰ دستگاه",
    chips: ["PLC", "هیدرولیک", "چدن خالص", "ظرفیت ۹۰-۱۲۰ ثانیه"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hcafd7062143249afae410750315adcb56.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H41fb4c1ba4a240daa2f3905464a47a61W.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H528dc708ebc647e492dd44ad0a70de01Z.png_960x960q80.jpg"
    ],
    specs: [
      ["ابعاد", "۱۶۵ × ۷۰ × ۱۸۳ سانتی‌متر"], ["ماشین‌آلات کلیدی", "ریخته‌گری فلز"], ["خاستگاه", "هنان چین"],
      ["ولتاژ", "۳۸۰ ولت"], ["ظرفیت", "۹۰ تا ۱۲۰ ثانیه بر قابلمه"], ["درجهٔ خودکار", "خودکار"]
    ],
    desc: "دستگاه دایکست اتاق سرد هیدرولیک با کنترل PLC برای قالب‌گیری بدنهٔ قابلمه‌های چدنی در ریخته‌گری‌ها؛ ظرفیت ۹۰ تا ۱۲۰ ثانیه برای هر قابلمه.",
    supplier: "Henan Panda Industrial Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601853344843.html"
  },
  199: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "پرس هیدرولیک چهارستونی JIANHA — قالب‌گیری پودر سرامیک",
    en: "JIANHA 4 Columns Hydraulic Press Machine Ceramic Powder Molding Press",
    badge: "چهارستونی ۲۰۰ کیلونیوتن",
    price: "$6,800", unit: "قیمت هر دستگاه",
    tiers: [[1, "$6,800"], [2, "$5,800"]],
    moq: "۱ دستگاه",
    chips: ["چهارستونی", "پودر سرامیک", "گارانتی ۲ ساله", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hba633b977b474a99a5e29bdf65a528ccg.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hf107dac789884499a8a5508d31ff664b3.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H5137f134c20d4cdcb93f2de60c4253bcC.jpg_960x960q80.jpg"
    ],
    specs: [
      ["نوع دستگاه", "پرس هیدرولیک چهارستونی سه‌تیر"], ["کورس لغزنده", "۴۰۰ میلی‌متر"], ["نیروی فشار", "۲۰۰ کیلونیوتن"],
      ["ولتاژ", "۲۲۰/۳۱۵/۴۸۰ ولت"], ["نیروی برگشت", "۵۰ کیلونیوتن"], ["گارانتی", "۲ ساله"]
    ],
    desc: "پرس هیدرولیک چهارستونی JIANHA برای قالب‌گیری پودر سرامیک و محصولات متالورژی؛ نیروی فشار ۲۰۰ کیلونیوتن با گارانتی دو ساله.",
    supplier: "Shandong Jianha Baofa Heavy Industry Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601562075927.html"
  },
  201: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "برش‌ور آبی CNC پنج‌محوره — فلز، سنگ، شیشه، فوم",
    en: "Multifunction CNC 3D 5 Axis Water Jet Cutter for Metal Stone Glass Rubber Foam",
    badge: "واترجت ۵ محوره",
    price: "از $33,000", unit: "قیمت هر دستگاه (بسته به مدل: $33,000 تا $45,000)",
    tiers: [["سفارش عمده", "$33,000 – $45,000 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["۵ محور CNC", "دقت ±۰.۰۱", "میز ۲×۱.۵ متر", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hd2bf447eac854665974372a74ea28d7as.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Had21723cbe6f4f80bea2f1d6d83de7eaR.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H04b20cacbb544f9f8f189842d977cb93a.jpg_960x960q80.jpg"
    ],
    specs: [
      ["خاستگاه", "لیائونینگ چین"], ["تکرارپذیری", "±۰.۰۱ میلی‌متر"], ["طول میز X", "۲۰۰۰ میلی‌متر"],
      ["ولتاژ", "۳۸۰ ولت"], ["تعداد محورها", "۵"], ["طول میز Y", "۱۵۰۰ میلی‌متر"]
    ],
    desc: "دستگاه برش جت آبی چندکارهٔ CNC سه‌بعدی پنج‌محوره برای برش فلز، سنگ، شیشه، لاستیک و فوم با دقت تکرارپذیری ±۰.۰۱ میلی‌متر.",
    supplier: "Liaoning Wanlin Technology Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_62487199797.html"
  },
  202: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "دستگاه واترجت برش بتن و آلومینیوم — هیدروجتینگ",
    en: "2027 Hydro Jetting Machine Water Jet Concrete Cutting Machine Aluminum Waterjet Cutter",
    badge: "واترجت بتن",
    price: "$990", unit: "قیمت هر دستگاه",
    tiers: [[10, "$990"], [15, "$790"], [20, "$490"]],
    moq: "۱۰ دستگاه",
    chips: ["۵ محور", "دقت ±۰.۰۰۱", "میز ۴×۲ متر", "گواهی CE"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H1fc51e79ced04ebf9c5ddbe2d2567106X.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc7e8a4109e5a4cbb9508ec438ef7b7b3Z.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hebbfdf13e4ae4cb49642eb61d74df2cf6.jpg_960x960q80.jpg"
    ],
    specs: [
      ["خاستگاه", "شاندونگ چین"], ["تکرارپذیری", "±۰.۰۰۱ میلی‌متر"], ["طول میز X", "۴۰۰۰ میلی‌متر"],
      ["ولتاژ", "سه‌فاز AC ۳۸۰ ولت ۵۰ هرتز"], ["تعداد محورها", "۵"], ["طول میز Y", "۲۰۰۰ میلی‌متر"]
    ],
    desc: "دستگاه هیدروجتینگ پنج‌محوره برای برش بتن و آلومینیوم با فشار آب؛ میز بزرگ ۴×۲ متر و دقت تکرارپذیری ±۰.۰۰۱ میلی‌متر.",
    supplier: "Shandong Forsun CNC Machinery Co.,Ltd",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601913810029.html"
  },
  203: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "تراش CNC چوب ۱۲۲۰ اقتصادی — نردهٔ پله و طراحی چوب",
    en: "1220 Economical CNC Wood Turning Lathe Machine for Stair Railing Wood Design",
    badge: "تراش CNC چوب ۱۲۲۰",
    price: "$3,200", unit: "قیمت هر دستگاه",
    tiers: [[1, "$3,200"]],
    moq: "۱ دستگاه",
    chips: ["CNC چوب", "نردهٔ پله", "گارانتی ۱ ساله", "ولتاژ ۲۲۰/۳۸۰"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/Hffdd8b4e934b4939bcc5a9eb10d903fba.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6ee61ded18c74fa0a16460599b3e4f17I.png_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H030a3884053c42db93b6c51e897df9bcw.jpg_960x960q80.jpg"
    ],
    specs: [
      ["خاستگاه", "شاندونگ چین"], ["حداکثر قطر گردش", "۲۰۰ میلی‌متر"], ["حداکثر طول قطعه", "۱۲۰۰ میلی‌متر"],
      ["گارانتی", "۱ ساله"], ["ولتاژ", "۲۲۰/۳۸۰ ولت"], ["حداکثر طول تراش", "۱۲۰۰ میلی‌متر"]
    ],
    desc: "تراش CNC چوب اقتصادی مدل ۱۲۲۰ برای تراش نردهٔ پله، پایهٔ مبلمان و طراحی‌های چوبی؛ حداکثر طول کار ۱۲۰۰ میلی‌متر.",
    supplier: "Jinan GoodCut CNC Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1600713740559.html"
  },
  204: {
    cat: "machine", catLabel: "دستگاه‌های صنعتی",
    fa: "خط اکستروژن پرسرعت دیوارپوش PVC/WPC — ۶ متر بر دقیقه",
    en: "6m/min 160mm Twin Screw PVC/WPC Wall Panel High Speed Extrusion Production Line",
    badge: "دیوارپوش ۶ متر بر دقیقه",
    price: "از $21,000", unit: "قیمت هر خط (بسته به پیکربندی: $21,000 تا $36,000)",
    tiers: [["سفارش عمده", "$21,000 – $36,000 / دستگاه"]],
    moq: "۱ دستگاه",
    chips: ["PVC و WPC", "دو ماردونه", "سرعت ۶ متر بر دقیقه", "انطباق اروپایی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H56a433340ae246d3baaaef4a7e9b465dX.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hdfb1bf8380104c07ac148efff66a23d2n.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H6038790a06464a699dbd67ef9fad5ffe8.jpg_960x960q80.jpg"
    ],
    specs: [
      ["پلاستیک فرآوری‌شده", "PVC، WPC"], ["کاربرد", "پروفیل"], ["نوع اکسترودر", "دو ماردونه"],
      ["قطر ماردون", "۶۵/۱۳۲"], ["نسبت L/D", "۳۳:۱"], ["ولتاژ", "۳۸۰/۲۲۰/۴۴۰ ولت، ۵۰/۶۰ هرتز سه‌فاز"]
    ],
    desc: "خط اکستروژن پرسرعت دیوارپوش PVC و WPC با سرعت ۶ متر بر دقیقه؛ اکسترودر دو ماردونه و انطباق با استانداردهای ماشین‌آلات اروپا.",
    supplier: "Zhangjiagang Xinhe Machinery Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1601617895562.html"
  },
  205: {
    cat: "tool", catLabel: "ابزار و تجهیزات",
    fa: "آچار ضربه‌ای شارژی برس‌لس ۲۱ ولت ۳۵۰ نیوتن‌متر — درایو ۱/۲ اینچ",
    en: "21V 350Nm Brushless Cordless Impact Wrench 1/2 Inch Square Drive Lithium-Ion Battery",
    badge: "برس‌لس ۳۵۰ نیوتن‌متر",
    price: "$16.50", unit: "قیمت هر عدد",
    tiers: [[1, "$16.50"], [50, "$15.50"], [200, "$14.50"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["برس‌لس", "۲۱ ولت لیتیوم‌یون", "۳۵۰ نیوتن‌متر", "خدمات خودرویی"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H34ed2d8e1cc2445ba8b6f2540ec6023eL.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H9d8584c762584732a7681f26e67c734d7.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H19a43447870a4673926d2cdaa61a8dd3q.jpg_960x960q80.jpg"
    ],
    specs: [
      ["درجه", "صنعتی، حرفه‌ای"], ["نوع", "آچار ضربه‌ای"], ["پشتیبانی سفارشی", "ODM، OEM"],
      ["گارانتی", "۱ ساله"], ["مدل", "W112143"], ["خاستگاه", "چین"]
    ],
    desc: "آچار ضربه‌ای شارژی ۲۱ ولت با موتور برس‌لس و گشتاور ۳۵۰ نیوتن‌متر، درایو مربعی ۱/۲ اینچ؛ مناسب تعویض لاستیک و تعمیرات خودرو.",
    supplier: "Toolvance (Chengdu) Industry and Trade Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602028280093.html"
  },
  206: {
    cat: "tool", catLabel: "ابزار و تجهیزات",
    fa: "پیچ‌گوشتی ضربه‌ای شارژی برس‌لس ۱۸۰ نیوتن‌متر — ست مته",
    en: "180Nm Brushless Impact Driver 1/4 Hex Quick Release 3 Speed 3600 RPM Cordless Screwdriver",
    badge: "برس‌لس ۱۸۰ نیوتن‌متر",
    price: "$24.50", unit: "قیمت هر عدد",
    tiers: [[5, "$24.50"], [50, "$23.50"], [200, "$22"]],
    moq: "۲٬۰۰۰ عدد",
    chips: ["برس‌لس", "سه‌سرعته", "۱/۴ اینچ شش‌گوش", "ست مته"],
    imgs: [
      "https://s.alicdn.com/@sc04/kf/H02bdc41ff738426b9529c079b80ea184V.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/Hc634c9a0042647e8ab61f8ef102e5605m.jpg_960x960q80.jpg",
      "https://s.alicdn.com/@sc04/kf/H2f0c4d3b778147b394ef02476a161d54Y.jpg_960x960q80.jpg"
    ],
    specs: [
      ["درجه", "حرفه‌ای"], ["ولتاژ", "۲۱ ولت"], ["نوع موتور", "برس‌لس"],
      ["کاربرد", "ساختمان، خودرو، چوب، فلز"], ["حداکثر گشتاور", "۱۸۰ نیوتن‌متر"], ["ظرفیت باتری", "۲.۰/۴.۰ آمپرساعت"]
    ],
    desc: "پیچ‌گوشتی ضربه‌ای شارژی برس‌لس ۲۱ ولت با گشتاور ۱۸۰ نیوتن‌متر، سه سرعت و سه نظام شش‌گوش ۱/۴ اینچ با رهاسازی سریع؛ همراه ست مته برای نجاری.",
    supplier: "Toolvance (Chengdu) Industry and Trade Co., Ltd.",
    ship: "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    url: "https://www.alibaba.com/product-detail/subject_1602029050138.html"
  },
  207: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "پوشش پودری اپوکسی پلی‌استر برنز چکشی",
    "en": "Antique Bronze Powder Coating Polyester Epoxy Resin Metallic Pigment Hammer Tone",
    "badge": "پوشش پودری",
    "price": "$4.35",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$4.35 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$4.17 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ کیلوگرم و بیشتر",
        "$3.83 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "پوشش پودری",
      "پلی‌استر اپوکسی با رنگدانه فلزی",
      "پاشش الکترواستاتیک"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hfd2a41c23f2d4826a9d66a9d662a9e958.png_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "پوشش پودری"
      ],
      [
        "ماده اصلی",
        "پلی‌استر اپوکسی با رنگدانه فلزی"
      ],
      [
        "روش اجرا",
        "پاشش الکترواستاتیک"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "پوشش پودری اپوکسی پلی‌استر برنز چکشی؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Guangdong Shangcai New Materials Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1602018575412.html"
  },
  208: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "رنگ پودری پلی‌استر RAL 2000",
    "en": "Polyester Powder Coating RAL 2000 for Metal",
    "badge": "رنگ پودری پلی‌استر",
    "price": "$6.09",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$6.09 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$5.92 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ کیلوگرم و بیشتر",
        "$5.75 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "رنگ پودری پلی‌استر",
      "پلی‌استر",
      "پاشش الکترواستاتیک"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H5607b32db7ca4b2d878481fa87a030f4l.png_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "رنگ پودری پلی‌استر"
      ],
      [
        "ماده اصلی",
        "پلی‌استر"
      ],
      [
        "روش اجرا",
        "پاشش الکترواستاتیک"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "رنگ پودری پلی‌استر RAL 2000؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Guangdong Shangcai New Materials Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1602044617248.html"
  },
  209: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "پوشش پودری مات با بافت شنی",
    "en": "Sand Texture Matte Powder Coating Weather and UV Resistant",
    "badge": "بافت شنی مات",
    "price": "$3.13",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$3.13 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$2.96 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ کیلوگرم و بیشتر",
        "$2.78 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "بافت شنی مات",
      "پلی‌استر / اپوکسی",
      "پاشش الکترواستاتیک"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H80b0364aa9494a60895fd16fef79fe91L.png_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "بافت شنی مات"
      ],
      [
        "ماده اصلی",
        "پلی‌استر / اپوکسی"
      ],
      [
        "روش اجرا",
        "پاشش الکترواستاتیک"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "پوشش پودری مات با بافت شنی؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Guangdong Shangcai New Materials Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1602010483609.html"
  },
  210: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "پوشش کف پلی‌آسپارتیک و پلی‌اوره رنگی",
    "en": "Polyaspartic Floor Coatings Epoxy Colour Flakes Polyurea",
    "badge": "پوشش کف",
    "price": "$18",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$18 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۱٬۹۹۹ کیلوگرم",
        "$15 / کیلوگرم"
      ],
      [
        "۲٬۰۰۰ کیلوگرم و بیشتر",
        "$10 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "پوشش کف",
      "پلی‌آسپارتیک",
      "قلم‌مو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hf2e582d052324db2bd75edce31e531c5L.jpg_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "پوشش کف"
      ],
      [
        "ماده اصلی",
        "پلی‌آسپارتیک"
      ],
      [
        "روش اجرا",
        "قلم‌مو"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "پوشش کف پلی‌آسپارتیک و پلی‌اوره رنگی؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Tianjin Kaida Science And Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601250944146.html"
  },
  211: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "رزین اپوکسی شفاف کفپوش سه‌بعدی",
    "en": "Clear Epoxy Resin Flooring Metallic Floor 3D Floor Coating",
    "badge": "اپوکسی مایع",
    "price": "$4",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$4 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ کیلوگرم و بیشتر",
        "$3.40 / کیلوگرم"
      ]
    ],
    "moq": "۵۰۰ کیلوگرم",
    "chips": [
      "اپوکسی مایع",
      "اپوکسی",
      "قلم‌مو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hf0b88d665daf471a92c169f7ae2f332cD.jpg_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "اپوکسی مایع"
      ],
      [
        "ماده اصلی",
        "اپوکسی"
      ],
      [
        "روش اجرا",
        "قلم‌مو"
      ],
      [
        "حداقل سفارش",
        "۵۰۰ کیلوگرم"
      ]
    ],
    "desc": "رزین اپوکسی شفاف کفپوش سه‌بعدی؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Tianjin Kaida Science And Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601208636384.html"
  },
  212: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "رزین اپوکسی سنگ شسته و سنگ نورانی",
    "en": "Luminous Glow Stone Epoxy Resin Gravel Washed Stone Coating",
    "badge": "رزین سنگ شسته",
    "price": "$5.80",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$5.80 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$5.20 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ کیلوگرم و بیشتر",
        "$4.80 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "رزین سنگ شسته",
      "سیلیکات، اپوکسی و اکریلیک",
      "قلم‌مو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/He12cc70399b14106983f80ac0ad2d3159.jpg_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "رزین سنگ شسته"
      ],
      [
        "ماده اصلی",
        "سیلیکات، اپوکسی و اکریلیک"
      ],
      [
        "روش اجرا",
        "قلم‌مو"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "رزین اپوکسی سنگ شسته و سنگ نورانی؛ اطلاعات و شرایط سفارش بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Tianjin Kaida Science And Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601455422015.html"
  },
  213: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "سیلر پایه‌آب بتن مُهرخورده",
    "en": "Water Based Stamped Concrete Sealer",
    "badge": "سیلر بتن پایه‌آب",
    "price": "$4",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۵۰ تا ۲۹۹ کیلوگرم",
        "$4 / کیلوگرم"
      ],
      [
        "۳۰۰ تا ۹۹۹ کیلوگرم",
        "$3.60 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ و بیشتر کیلوگرم",
        "$3.20 / کیلوگرم"
      ]
    ],
    "moq": "۵۰ کیلوگرم",
    "chips": [
      "سیلر بتن پایه‌آب"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H3fc62249fbc3486b9ff28cb1ff98dc9c2.jpg_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "سیلر بتن پایه‌آب"
      ],
      [
        "حداقل سفارش",
        "۵۰ کیلوگرم"
      ]
    ],
    "desc": "سیلر پایه‌آب بتن مُهرخورده؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Tianjin Kaida Science And Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601209513820.html"
  },
  214: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "رنگ طلایی تزئینی سطوح فلزی و چوبی",
    "en": "24K Gold Paint Waterproof for Metal and Wood",
    "badge": "رنگ طلایی پایه‌آب",
    "price": "$10.44",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ کیلوگرم",
        "$10.44 / کیلوگرم"
      ],
      [
        "۵۰۰ تا ۹۹۹ کیلوگرم",
        "$6.96 / کیلوگرم"
      ],
      [
        "۱٬۰۰۰ و بیشتر کیلوگرم",
        "$5.22 / کیلوگرم"
      ]
    ],
    "moq": "۱۰۰ کیلوگرم",
    "chips": [
      "رنگ طلایی پایه‌آب"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H79b1b2f053d848e79989cb163410cafbo.png_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "رنگ طلایی پایه‌آب"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ کیلوگرم"
      ]
    ],
    "desc": "رنگ طلایی تزئینی سطوح فلزی و چوبی؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Foshan City Nanhai Wanlei Building Paint Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601694108588.html"
  },
  215: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "دستگاه شست‌وشو و براق‌کننده کف ۱۷ اینچ",
    "en": "17 inch Marble Terrazzo Tile Floor Cleaning Burnisher Machine",
    "badge": "براق‌کننده کف ۱۷ اینچ",
    "price": "$495",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۲ تا ۹ دستگاه",
        "$495 / دستگاه"
      ],
      [
        "۱۰ تا ۹۹ دستگاه",
        "$445 / دستگاه"
      ],
      [
        "۱۰۰ و بیشتر دستگاه",
        "$420 / دستگاه"
      ]
    ],
    "moq": "۲ دستگاه",
    "chips": [
      "براق‌کننده کف ۱۷ اینچ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H4e366054dd3a4f1190054082211bac20n.jpg_960x960q80.jpg"
    ],
    "specs": [
      [
        "نوع",
        "براق‌کننده کف ۱۷ اینچ"
      ],
      [
        "حداقل سفارش",
        "۲ دستگاه"
      ]
    ],
    "desc": "دستگاه شست‌وشو و براق‌کننده کف ۱۷ اینچ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jining Sihok Machinery Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600629249361.html"
  },
  216: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "دستگاه دستی لبه‌ساب بتن چهار دیسک ۳۶۰۰ وات",
    "en": "3600W Handheld 4-Disc Concrete Edge Grinder",
    "badge": "لبه‌ساب دستی ۳۶۰۰ وات",
    "price": "$168",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ تا ۴ دستگاه",
        "$168 / دستگاه"
      ],
      [
        "۵ تا ۹ دستگاه",
        "$135 / دستگاه"
      ],
      [
        "۱۰ و بیشتر دستگاه",
        "$95 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "لبه‌ساب دستی ۳۶۰۰ وات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha0b762f94bd049a18fffee5b8229ae3am.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "چهار دیسک و توان ۳٫۶ کیلووات در آگهی ذکر شده؛ ولتاژ مدل تأیید شود."],
      [
        "نوع",
        "لبه‌ساب دستی ۳۶۰۰ وات"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه دستی لبه‌ساب بتن چهار دیسک ۳۶۰۰ وات؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jining Sihok Machinery Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_11000031804070.html"
  },
  217: {
    "cat": "resin",
    "catLabel": "رزین‌ها و ایزوگام",
    "fa": "دستگاه کفسابی بتن و گرانیت ۱۵ کیلووات",
    "en": "15KW Concrete Granite Floor Grinder and Polisher",
    "badge": "کفسابی ۱۵ کیلووات",
    "price": "$2,000",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ تا ۹ دستگاه",
        "$2,000 / دستگاه"
      ],
      [
        "۱۰ تا ۱۹ دستگاه",
        "$1,500 / دستگاه"
      ],
      [
        "۲۰ و بیشتر دستگاه",
        "$1,000 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "کفسابی ۱۵ کیلووات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H32573dd02341413390218357f4f23f99L.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "توان ۱۵ کیلووات، ۱۲ دیسک و عرض کار ۶۸۰ میلی‌متر در آگهی ذکر شده است."],
      [
        "نوع",
        "کفسابی ۱۵ کیلووات"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه کفسابی بتن و گرانیت ۱۵ کیلووات؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jining Sihok Machinery Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601044256292.html"
  },
  218: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه CNC حکاکی سه‌بعدی سنگ و گرانیت",
    "en": "3D Marble Granite Stone Carving CNC Router",
    "badge": "حکاکی سنگ CNC",
    "price": "$4,500",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۴ ست",
        "$4,500 / ست"
      ],
      [
        "۵ تا ۹ ست",
        "$4,000 / ست"
      ],
      [
        "۱۰ و بیشتر ست",
        "$3,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "حکاکی سنگ CNC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hb0f39157feaa449bbe16432ec9efd26az.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "ضخامت برش در بخش‌های آگهی متناقض است و باید برای مدل انتخابی تأیید شود."],
      [
        "نوع",
        "حکاکی سنگ CNC"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه CNC حکاکی سه‌بعدی سنگ و گرانیت؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jinan Leeder CNC Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600086854582.html"
  },
  219: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه CNC چهار محور حکاکی فوم",
    "en": "4 Axis Rotary CNC Router Machine for Foam Figures",
    "badge": "حکاکی فوم چهار محور",
    "price": "$10,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۴ ست",
        "$10,000 / ست"
      ],
      [
        "۵ تا ۹ ست",
        "$8,500 / ست"
      ],
      [
        "۱۰ و بیشتر ست",
        "$7,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "حکاکی فوم چهار محور"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H309695746cf0463fa1b09c35df3fa8e1z.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "وزن دستگاه و بسته متناقض است؛ مشخصات و پیکربندی دقیق تأیید شود."],
      [
        "نوع",
        "حکاکی فوم چهار محور"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه CNC چهار محور حکاکی فوم؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jinan Leeder CNC Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601751397813.html"
  },
  220: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه برش پل CNC سنگ پنج محور",
    "en": "5 Axis CNC Stone Router Bridge Saw",
    "badge": "برش سنگ پنج محور",
    "price": "$5,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ و بیشتر ست",
        "$5,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "برش سنگ پنج محور"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hc9122d76ea9c47839092feee3a0ba46aU.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "توان در مشخصات ۴ و ۴٫۵ کیلووات آمده و باید برای مدل انتخابی تأیید شود."],
      [
        "نوع",
        "برش سنگ پنج محور"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه برش پل CNC سنگ پنج محور؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Shandong Igolden CNC Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600914334236.html"
  },
  221: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه پولیش لبه کاشی و سنگ ۱۴ هد",
    "en": "14 Heads Porcelain Tile Marble Stone Polishing Machine",
    "badge": "پولیش لبه ۱۴ هد",
    "price": "$18,800",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ تا ۲ دستگاه",
        "$18,800 / دستگاه"
      ],
      [
        "۳ تا ۴ دستگاه",
        "$18,000 / دستگاه"
      ],
      [
        "۵ و بیشتر دستگاه",
        "$17,800 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "پولیش لبه ۱۴ هد"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Haca1dfb356f840d38366f8cfe77e4ec1C.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دستگاه پرداخت ۱۴ هد با توان ۳۷٫۲ کیلووات طبق آگهی؛ مدل و اقلام تأیید شود."],
      [
        "نوع",
        "پولیش لبه ۱۴ هد"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه پولیش لبه کاشی و سنگ ۱۴ هد؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Foshan Bao Tao Machine & Equipment Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601962413707.html"
  },
  222: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه CNC اتوماتیک برش و پولیش سنگ",
    "en": "Automatic CNC Stone Engraving Cutting Edge Polishing ATC Router",
    "badge": "سی‌ان‌سی سنگ ۱۰ کیلووات",
    "price": "$8,200",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۲ ست",
        "$8,200 / ست"
      ],
      [
        "۳ تا ۴ ست",
        "$7,900 / ست"
      ],
      [
        "۵ تا ۹ ست",
        "$7,700 / ست"
      ],
      [
        "۱۰ ست و بیشتر",
        "$7,300 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "سی‌ان‌سی سنگ ۱۰ کیلووات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hfa274967fd1f42fb8e379e156d020bfbE.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "نام و کاربرد برش و پولیش در بخش‌های آگهی متفاوت است؛ کارکرد و پیکربندی دقیق تأیید شود."],
      [
        "نوع",
        "سی‌ان‌سی سنگ ۱۰ کیلووات"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه CNC اتوماتیک برش و پولیش سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jinan Mingshi Machinery Equipment Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601092237218.html"
  },
  223: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "پولیش بادی خیس سنگ ۵ اینچ",
    "en": "Wet Air Polisher 5 Inch Pneumatic Stone Polishing Machine",
    "badge": "پولیش بادی ۴۵۰۰ دور",
    "price": "$85",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۵۰ عدد",
        "$85 / عدد"
      ],
      [
        "۵۱ تا ۱۰۰ عدد",
        "$78 / عدد"
      ],
      [
        "۱۰۱ عدد و بیشتر",
        "$71 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "پولیش بادی ۴۵۰۰ دور"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hc4381d8cdad746538099535658982dfaJ.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پولیش بادی ۵ اینچ؛ مدل، اتصال و تجهیزات همراه تأیید شود."],
      [
        "نوع",
        "پولیش بادی ۴۵۰۰ دور"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "پولیش بادی خیس سنگ ۵ اینچ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Xiamen Taiying Diamond Products Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601588763348.html"
  },
  224: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "مینی فرز زاویه‌ای برقی برای کاشی و سنگ",
    "en": "Mini Micro Angle Grinder Electric Stone Polishing Machine",
    "badge": "فرز زاویه‌ای ۹۰ درجه",
    "price": "$34.44",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۹ عدد",
        "$34.44 / عدد"
      ],
      [
        "۱۰ تا ۲۹۹ عدد",
        "$30.87 / عدد"
      ],
      [
        "۳۰۰ تا ۸۹۹ عدد",
        "$28.50 / عدد"
      ],
      [
        "۹۰۰ عدد و بیشتر",
        "$26.12 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "فرز زاویه‌ای ۹۰ درجه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H83db5635427041d998fbf3cb0dd9497eW.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل MD3611، توان ۱۶۵ وات و سرعت ۱۵۰۰۰ دور؛ ولتاژ و اقلام همراه تأیید شود."],
      [
        "نوع",
        "فرز زاویه‌ای ۹۰ درجه"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "مینی فرز زاویه‌ای برقی برای کاشی و سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Changzhou Boer High Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601545614756.html"
  },
  225: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه پل برش و پولیش CNC سنگ ۴+۱ محور",
    "en": "Automatic CNC 4+1 Axis Bridge Saw Granite Marble",
    "badge": "پل برش CNC",
    "price": "$14,900",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۹ ست",
        "$14,900 / ست"
      ],
      [
        "۱۰ تا ۱۹ ست",
        "$13,900 / ست"
      ],
      [
        "۲۰ ست و بیشتر",
        "$11,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "پل برش CNC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha76a07fe536a48df8fe9699dafdf2ce0B.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "اره پل CNC مدل ۴+۱ محور؛ توان و ولتاژ در مشخصات روشن نیست و باید تأیید شود."],
      [
        "نوع",
        "پل برش CNC"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه پل برش و پولیش CNC سنگ ۴+۱ محور؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Shandong Igolden CNC Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601218087433.html"
  },
  226: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه پولیش اتوماتیک تک‌هد اسلب WANLONG",
    "en": "WANLONG QDM-2000A Single Head Automatic Stone Polisher",
    "badge": "پولیش اتوماتیک سنگ",
    "price": "$35,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ ست و بیشتر",
        "$35,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "پولیش اتوماتیک سنگ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hb1067f93ef0b466f9b8647cd1d22eff9k.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل QDM-2000، میز ۳۲۰۰×۲۰۰۰ میلی‌متر و موتور اصلی ۱۵ کیلووات طبق جدول."],
      [
        "نوع",
        "پولیش اتوماتیک سنگ"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه پولیش اتوماتیک تک‌هد اسلب WANLONG؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601693388229.html"
  },
  227: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "تیغه برش دکتون و سرامیک ۳۵۰ میلی‌متر",
    "en": "Wanlong 350mm Dekton Ceramic Cutting Saw Blade",
    "badge": "تیغه ۱۴ اینچ",
    "price": "$35",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ عدد و بیشتر",
        "$35 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "تیغه ۱۴ اینچ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H62feb7ccd63d41d2a95c265410e9e256h.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان قطر ۳۵۰ میلی‌متر و جدول اندازه ۱۰۰۰ میلی‌متر دارد؛ اندازه و مدل دقیق تأیید شود."],
      [
        "نوع",
        "تیغه ۱۴ اینچ"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "تیغه برش دکتون و سرامیک ۳۵۰ میلی‌متر؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1602058722711.html"
  },
  228: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه پولیش بازویی دستی سنگ MS2600",
    "en": "Wanlong MS2600 Manual Radial Arm Stone Polishing Machine",
    "badge": "پولیش بازویی",
    "price": "از $2,499",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "سفارش عمده",
        "$2,499 – $2,940 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "پولیش بازویی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H3cc9c9a283824facbdb774e726c7548af.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل MS2600، پرداخت بازویی و موتور ۴٫۵ یا ۵٫۵ کیلووات؛ نسخه سفارش تأیید شود."],
      [
        "نوع",
        "پولیش بازویی"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه پولیش بازویی دستی سنگ MS2600؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601038411437.html"
  },
  229: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه برش دستی لبه سنگ SYQ-600",
    "en": "SYQ-600 Marble Granite Edge Cutting Stone Machine",
    "badge": "برش لبه سنگ",
    "price": "$6,090",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$6,090 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "برش لبه سنگ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hd2cacab73eac45969a15db46763faf06w.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "توان ۱۵ کیلووات طبق آگهی؛ مدل و اقلام همراه تأیید شود."],
      [
        "نوع",
        "برش لبه سنگ"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه برش دستی لبه سنگ SYQ-600؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601025507767.html"
  },
  230: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه سیم برش الماسه معدن ۷۵ کیلووات",
    "en": "75kW Quarry Mining Diamond Wire Saw Machine",
    "badge": "سیم برش معدن",
    "price": "$21,840",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$21,840 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "سیم برش معدن"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H125822a634644ca689a1ff51266fa041Q.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "توان مدل‌های آگهی ۶۵ یا ۷۵ کیلووات است؛ توان مدل سفارش تأیید شود."],
      [
        "نوع",
        "سیم برش معدن"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه سیم برش الماسه معدن ۷۵ کیلووات؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601217922864.html"
  },
  231: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه تک‌تیغه برش بلوک گرانیت QZQ-1800",
    "en": "QZQ-1800 Single Blade Granite Block Cutting Machine",
    "badge": "برش بلوک گرانیت",
    "price": "$12,390",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$12,390 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "برش بلوک گرانیت"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H3d1302b7b5e24c2ba09e99c8ba9b3683F.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل‌های QZQ-1600 و QZQ-1800 در جدول آمده‌اند؛ قطر تیغه و مصرف آب متناقض است و باید تأیید شود."],
      [
        "نوع",
        "برش بلوک گرانیت"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه تک‌تیغه برش بلوک گرانیت QZQ-1800؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601398428734.html"
  },
  232: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "ابزار الماسه ساب کف بتن با سگمنت گرد",
    "en": "Diamond Grinding Tools with Round Segments for Concrete",
    "badge": "ابزار ساب الماسه",
    "price": "$30",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۳۶ ست و بیشتر",
        "$30 / ست"
      ]
    ],
    "moq": "۳۶ ست",
    "chips": [
      "ابزار ساب الماسه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H6d3ba967aaee4e849ab8b5e1d79882cc6.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دانه‌بندی جدول ۳۶ تا ۲۴۰ و شکل فرانکفورت ذکر شده؛ تطابق با محصول و مدل انتخابی تأیید شود."],
      [
        "نوع",
        "ابزار ساب الماسه"
      ],
      [
        "حداقل سفارش",
        "۳۶ ست"
      ]
    ],
    "desc": "ابزار الماسه ساب کف بتن با سگمنت گرد؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1602049453697.html"
  },
  233: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه چندتیغه برش بلوک سنگ و گرانیت",
    "en": "Multi Blade Block Stone Cutting Machine",
    "badge": "برش چندتیغه",
    "price": "$29,925",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$29,925 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "برش چندتیغه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H4cae222d1c1a411b8f41fa1b4da06078u.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دستگاه چندتیغه با توان ۴۵ یا ۵۵ کیلووات؛ تعداد تیغه و مدل دقیق تأیید شود."],
      [
        "نوع",
        "برش چندتیغه"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه چندتیغه برش بلوک سنگ و گرانیت؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600999508297.html"
  },
  234: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "سگمنت الماسه برش بلوک گرانیت",
    "en": "Wanlong Block Stone Diamond Segment for Granite",
    "badge": "سگمنت الماسه",
    "price": "$1.30",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۰۰ ست و بیشتر",
        "$1.30 / ست"
      ]
    ],
    "moq": "۱۰۰ ست",
    "chips": [
      "سگمنت الماسه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hd05cce7b4a5b49d2983f88a75e8df435J.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "سگمنت الماسی برای برش گرانیت؛ ابعاد و تعداد قطعات هر ست باید تأیید شود."],
      [
        "نوع",
        "سگمنت الماسه"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ ست"
      ]
    ],
    "desc": "سگمنت الماسه برش بلوک گرانیت؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601459050435.html"
  },
  235: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "پد رزینی پولیش خشک و مرطوب سنگ",
    "en": "Resin Dry Wet Polishing Pad",
    "badge": "پد پولیش رزینی",
    "price": "$2.62",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۴۰۰ عدد و بیشتر",
        "$2.62 / عدد"
      ]
    ],
    "moq": "۴۰۰ عدد",
    "chips": [
      "پد پولیش رزینی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H66bf338137f2483a8c5f77a4cb96e19aC.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پد پرداخت تر و خشک؛ دانه‌بندی ۵۰ در آگهی درج شده، قطر و درجه مورد سفارش تأیید شود."],
      [
        "نوع",
        "پد پولیش رزینی"
      ],
      [
        "حداقل سفارش",
        "۴۰۰ عدد"
      ]
    ],
    "desc": "پد رزینی پولیش خشک و مرطوب سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601927368679.html"
  },
  236: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "چرخ الماسه فرم‌دهی لبه سنگ",
    "en": "Stone Diamond Grinding Bullnose Cutting Wheel",
    "badge": "چرخ الماسه سنگ",
    "price": "$32",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۵ عدد و بیشتر",
        "$32 / عدد"
      ]
    ],
    "moq": "۵ عدد",
    "chips": [
      "چرخ الماسه سنگ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H26d3762caf9946b397977d79be61f0cc0.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "ابزار پروفیل الماسی گرد برای سنگ؛ قطر و سازگاری دستگاه تأیید شود."],
      [
        "نوع",
        "چرخ الماسه سنگ"
      ],
      [
        "حداقل سفارش",
        "۵ عدد"
      ]
    ],
    "desc": "چرخ الماسه فرم‌دهی لبه سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601927334811.html"
  },
  237: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "تیغه الماسه توربو ۴.۵ اینچ برش سرامیک",
    "en": "4.5 Inch Turbo Diamond Saw Blade",
    "badge": "تیغه الماسه توربو",
    "price": "$2",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲۰ عدد و بیشتر",
        "$2 / عدد"
      ]
    ],
    "moq": "۲۰ عدد",
    "chips": [
      "تیغه الماسه توربو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hd549fc8de4f1404abe75c066038fb1f3S.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان ۴٫۵ اینچ ولی جدول قطر ۳۵۰ تا ۴۰۰ میلی‌متر دارد؛ مدل و قطر واقعی تأیید شود."],
      [
        "نوع",
        "تیغه الماسه توربو"
      ],
      [
        "حداقل سفارش",
        "۲۰ عدد"
      ]
    ],
    "desc": "تیغه الماسه توربو ۴.۵ اینچ برش سرامیک؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601912511654.html"
  },
  238: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه اتوماتیک ساب سنگ با تعویض هد ZDMP-8",
    "en": "WANLONG ZDMP-8 Automatic Head Changing Burring Machine",
    "badge": "ساب اتوماتیک سنگ",
    "price": "$35,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ ست و بیشتر",
        "$35,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "ساب اتوماتیک سنگ"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H572d5d5874da4f44acda200380c1447fI.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "آگهی عنوان ZDMP-8 دارد ولی جدول مشخصات پولیش تک‌هد ذکر می‌کند؛ تطبیق مدل و ویژگی‌ها ضروری است."],
      [
        "نوع",
        "ساب اتوماتیک سنگ"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه اتوماتیک ساب سنگ با تعویض هد ZDMP-8؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601828484909.html"
  },
  239: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه تقسیم و برش سنگ و کاشی",
    "en": "Tile Splitting Stone Cutting Machine",
    "badge": "برش سنگ و کاشی",
    "price": "$7,200",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$7,200 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "برش سنگ و کاشی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H2fc6db8631844fcf82f7e1571f8b2e58A.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل BFQ800، عرض کار ۸۰۰ و موتور ۵٫۵ کیلووات؛ اندازه میز در متن آگهی متناقض است."],
      [
        "نوع",
        "برش سنگ و کاشی"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه تقسیم و برش سنگ و کاشی؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601418893559.html"
  },
  240: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "خط اتوماتیک پولیش دیسکی سنگ",
    "en": "Full Automatic Polishing Line Disc Type",
    "badge": "خط پولیش اتوماتیک",
    "price": "$82,000",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$82,000 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "خط پولیش اتوماتیک"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H909390da11cf478e9b0de0f91d1f6c7a3.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "خط LXMF-12 با ۱۲ هد و توان کل ۱۸۸ کیلووات؛ ابعاد و مصرف آب در بخش‌های آگهی متفاوت است."],
      [
        "نوع",
        "خط پولیش اتوماتیک"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "خط اتوماتیک پولیش دیسکی سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601429211095.html"
  },
  241: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "چرخ پروفیل الماسه CNC برای سنگ",
    "en": "Wanlong Diamond CNC Profiling Wheel",
    "badge": "چرخ پروفیل CNC",
    "price": "$10",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۰ ست و بیشتر",
        "$10 / ست"
      ]
    ],
    "moq": "۱۰ ست",
    "chips": [
      "چرخ پروفیل CNC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H48ed420dd0854dbfabf9494135b2d26cO.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "چرخ پروفیل CNC با قطرهای مختلف و سوراخ ۳۵ میلی‌متر؛ قطر و مرحله پرداخت تأیید شود."],
      [
        "نوع",
        "چرخ پروفیل CNC"
      ],
      [
        "حداقل سفارش",
        "۱۰ ست"
      ]
    ],
    "desc": "چرخ پروفیل الماسه CNC برای سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601659862483.html"
  },
  242: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "تیغه الماسه برش سنگ و گرانیت",
    "en": "Wanlong Circular Diamond Cutting Blade for Granite",
    "badge": "تیغه برش الماسه",
    "price": "$50",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ عدد و بیشتر",
        "$50 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "تیغه برش الماسه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hffe9e3a6285d469784fcea59dd9d14f8d.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان ۱۶ اینچ و جدول قطر ۱۰۰۰ میلی‌متر دارد؛ قطر واقعی و مدل سفارش تأیید شود."],
      [
        "نوع",
        "تیغه برش الماسه"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "تیغه الماسه برش سنگ و گرانیت؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601622877357.html"
  },
  243: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "تیغه دایره‌ای الماسه برش گرانیت و مرمر",
    "en": "Diamond Arrayed Circular Saw Blade for Granite Marble",
    "badge": "تیغه الماسه",
    "price": "$50",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ عدد و بیشتر",
        "$50 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "تیغه الماسه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H09c1a2f94e94458fb416ab56da305671s.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "جدول قطر ۱۰۰۰ میلی‌متر و توضیح سایزهای ۳۰۰ تا ۴۵۰ میلی‌متر دارد؛ نسخه سفارش تأیید شود."],
      [
        "نوع",
        "تیغه الماسه"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "تیغه دایره‌ای الماسه برش گرانیت و مرمر؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601622874366.html"
  },
  244: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دیسک ساب متال باند ۲۰۰ میلی‌متری سنگ",
    "en": "Metal Bond Disc for Granite Stone 200mm",
    "badge": "دیسک ساب فلزی",
    "price": "$100",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۰ ست و بیشتر",
        "$100 / ست"
      ]
    ],
    "moq": "۱۰ ست",
    "chips": [
      "دیسک ساب فلزی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H250d79fcdab040dd97cec215abfbe070U.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دیسک پرداخت الماسی با قطر و دانه‌بندی متنوع؛ مشخصات دو بخش آگهی متفاوت است و تأیید شود."],
      [
        "نوع",
        "دیسک ساب فلزی"
      ],
      [
        "حداقل سفارش",
        "۱۰ ست"
      ]
    ],
    "desc": "دیسک ساب متال باند ۲۰۰ میلی‌متری سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601619542032.html"
  },
  245: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دیسک ساب و پولیش رزینی سنگ",
    "en": "Abrasive Polishing Resin Bond Wheel Disc Pad",
    "badge": "دیسک پولیش رزینی",
    "price": "$15",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۸ ست و بیشتر",
        "$15 / ست"
      ]
    ],
    "moq": "۱۸ ست",
    "chips": [
      "دیسک پولیش رزینی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H39867e7561f94158a110b46da2f6d1acV.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دیسک رزینی در قطرهای ۶، ۸ و ۱۰ اینچ؛ دانه‌بندی و تعداد قطعات ست تأیید شود."],
      [
        "نوع",
        "دیسک پولیش رزینی"
      ],
      [
        "حداقل سفارش",
        "۱۸ ست"
      ]
    ],
    "desc": "دیسک ساب و پولیش رزینی سنگ؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601619167803.html"
  },
  246: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه پل برش بلوک سنگ QSQ 2200A",
    "en": "QSQ 2200A-14P Bridge Block Cutter",
    "badge": "برش بلوک پل",
    "price": "$29,925",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$29,925 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "برش بلوک پل"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hc3a3a17649534af6be4fa6133c365f9dh.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "تعداد تیغه جدول و مشخصات ۱۴ تیغه متفاوت است؛ مدل دقیق تأیید شود."],
      [
        "نوع",
        "برش بلوک پل"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه پل برش بلوک سنگ QSQ 2200A؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601011280619.html"
  },
  247: {
    "cat": "stone",
    "catLabel": "صنعت سنگ و بتن",
    "fa": "دستگاه سیم برش الماسه سنگ CNC",
    "en": "Diamond Wire Saw Stone Marble CNC Machine",
    "badge": "سیم برش CNC",
    "price": "$33,600",
    "unit": "قیمت هر دستگاه",
    "tiers": [
      [
        "۱ دستگاه و بیشتر",
        "$33,600 / دستگاه"
      ]
    ],
    "moq": "۱ دستگاه",
    "chips": [
      "سیم برش CNC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A882b610235ad44de9d54961e2a8fc191o.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "اره سیمی CNC، موتور ۱۱ کیلووات و میز گردان اختیاری؛ نسخه سفارش تأیید شود."],
      [
        "نوع",
        "سیم برش CNC"
      ],
      [
        "حداقل سفارش",
        "۱ دستگاه"
      ]
    ],
    "desc": "دستگاه سیم برش الماسه سنگ CNC؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Wanlong Times Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601001977226.html"
  },
  248: {
    "cat": "cutter",
    "catLabel": "قیچی لوله",
    "fa": "لوله‌بر مسی بدنه آلومینیومی Hexon",
    "en": "Aluminum Die-casting Body Copper Tube Cutter",
    "badge": "لوله‌بر فلزی",
    "price": "$1.65",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱٬۰۰۰ تا ۹٬۹۹۹ عدد",
        "$1.65 / عدد"
      ],
      [
        "۱۰٬۰۰۰ عدد و بیشتر",
        "$1.35 / عدد"
      ]
    ],
    "moq": "۱٬۰۰۰ عدد",
    "chips": [
      "لوله‌بر فلزی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H194fa3ce49e74bf59bc179676c350aa2d.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "لوله‌بر مس با بدنه آلومینیومی؛ محدوده قطر برش تأیید شود."],
      [
        "نوع",
        "لوله‌بر فلزی"
      ],
      [
        "حداقل سفارش",
        "۱٬۰۰۰ عدد"
      ]
    ],
    "desc": "لوله‌بر مسی بدنه آلومینیومی Hexon؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jiangsu Hexon Imp. & Exp. Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600596168476.html"
  },
  249: {
    "cat": "cutter",
    "catLabel": "قیچی لوله",
    "fa": "قیچی لوله PVC دسته آلومینیومی ۶۴ میلی‌متر",
    "en": "64mm Aluminum Alloy PVC Pipe Cutter",
    "badge": "قیچی PVC ۶۴ میلی‌متر",
    "price": "از $3.64",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "سفارش عمده",
        "$3.64 – $4.40 / عدد"
      ]
    ],
    "moq": "۱٬۰۰۰ عدد",
    "chips": [
      "قیچی PVC ۶۴ میلی‌متر"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/He33a9946eca44d5e958fcf3c882cc0c4S.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "لوله‌بر PVC با محدوده ۶۴ میلی‌متر؛ دستی یا برقی بودن در آگهی متناقض است."],
      [
        "نوع",
        "قیچی PVC ۶۴ میلی‌متر"
      ],
      [
        "حداقل سفارش",
        "۱٬۰۰۰ عدد"
      ]
    ],
    "desc": "قیچی لوله PVC دسته آلومینیومی ۶۴ میلی‌متر؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jiangsu Hexon Imp. & Exp. Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600460010727.html"
  },
  250: {
    "cat": "cutter",
    "catLabel": "قیچی لوله",
    "fa": "دستگاه برش سیاره‌ای لوله PVC و پلی‌اتیلن",
    "en": "Planetary PVC PP PE PPR Pipe Cutting Machine",
    "badge": "برش سیاره‌ای",
    "price": "$6,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ ست",
        "$6,000 / ست"
      ],
      [
        "۲ ست",
        "$4,000 / ست"
      ],
      [
        "۳ ست و بیشتر",
        "$2,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "برش سیاره‌ای"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H077cd81f72b544fba80ec23fd288af565.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دستگاه برش لوله PE، PP، PVC و PPR؛ مدل، قطر کار و واحد توان در آگهی تأیید شود."],
      [
        "نوع",
        "برش سیاره‌ای"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه برش سیاره‌ای لوله PVC و پلی‌اتیلن؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Qingdao Topway Machinery Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601558741911.html"
  },
  251: {
    "cat": "cutter",
    "catLabel": "قیچی لوله",
    "fa": "دستگاه اتوماتیک برش مغزی مقوایی JQG-1200",
    "en": "JQG-1200 Automatic Paper Core Cutting Machine",
    "badge": "برش مغزی مقوایی",
    "price": "$9,000",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۲ ست",
        "$9,000 / ست"
      ],
      [
        "۳ ست و بیشتر",
        "$7,000 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "برش مغزی مقوایی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H4d51583ee43a48b2aee2190f1470241du.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "قطر مغزی ۳۵ تا ۱۰۰ و ضخامت دیواره ۱ تا ۶ میلی‌متر؛ توان در آگهی ۳ و ۰٫۵۵ کیلووات آمده و تأیید شود."],
      [
        "نوع",
        "برش مغزی مقوایی"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "دستگاه اتوماتیک برش مغزی مقوایی JQG-1200؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Jinan Chengdong Machinery Manufacture Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_60308802393.html"
  },
  252: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "پنل دیواری PVC شیاردار طرح چوب",
    "en": "Wood Texture Groove PVC Wall Panel",
    "badge": "پنل طرح چوب",
    "price": "$1.78",
    "unit": "قیمت هر مترمربع",
    "tiers": [
      [
        "۵۰۰ تا ۴٬۹۹۹ مترمربع",
        "$1.78 / مترمربع"
      ],
      [
        "۵٬۰۰۰ تا ۱۴٬۹۹۹ مترمربع",
        "$1.68 / مترمربع"
      ],
      [
        "۱۵٬۰۰۰ مترمربع و بیشتر",
        "$1.58 / مترمربع"
      ]
    ],
    "moq": "۵۰۰ مترمربع",
    "chips": [
      "پنل طرح چوب"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H17c54d286eb8416f92ce98f1f8fa4cbd4.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پنل PVC با ضخامت ۶ تا ۹ میلی‌متر و عرض‌های ۲۰، ۲۵ و ۳۰ سانتی‌متر؛ طول و رنگ انتخابی تأیید شود."],
      [
        "نوع",
        "پنل طرح چوب"
      ],
      [
        "حداقل سفارش",
        "۵۰۰ مترمربع"
      ]
    ],
    "desc": "پنل دیواری PVC شیاردار طرح چوب؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Zhejiang Laishi New Material Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601728857178.html"
  },
  253: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "پروفیل توخالی WPC طرح چوب برای پارتیشن",
    "en": "Hollow Square WPC Tube for Partition",
    "badge": "پروفیل WPC",
    "price": "$1.20",
    "unit": "قیمت هر متر",
    "tiers": [
      [
        "۵۰۰ تا ۹٬۹۹۹ متر",
        "$1.20 / متر"
      ],
      [
        "۱۰٬۰۰۰ تا ۱۹٬۹۹۹ متر",
        "$1 / متر"
      ],
      [
        "۲۰٬۰۰۰ متر و بیشتر",
        "$0.75 / متر"
      ]
    ],
    "moq": "۵۰۰ متر",
    "chips": [
      "پروفیل WPC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H49558d3eaa4442929fa93b0ef5334134P.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "ستون WPC مدل WPC001؛ جنس جدول PVC و کربنات کلسیم است؛ ابعاد و رنگ تأیید شود."],
      [
        "نوع",
        "پروفیل WPC"
      ],
      [
        "حداقل سفارش",
        "۵۰۰ متر"
      ]
    ],
    "desc": "پروفیل توخالی WPC طرح چوب برای پارتیشن؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Zhejiang Laishi New Material Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601400573347.html"
  },
  254: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "پنل دیواری PVC ضدآب داخلی",
    "en": "PVC Waterproof Interior Wall Paneling",
    "badge": "پنل PVC ضدآب",
    "price": "$1.34",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ عدد",
        "$1.34 / عدد"
      ],
      [
        "۵۰۰ تا ۴٬۹۹۹ عدد",
        "$1.10 / عدد"
      ],
      [
        "۵٬۰۰۰ عدد و بیشتر",
        "$0.63 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "پنل PVC ضدآب"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Had14f39c2d434bcaa2628d5b35d404f6K.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پنل PVC با عرض ۴۰، ۶۰، ۸۰ یا ۱۲۲ سانتی‌متر و ضخامت ۷ تا ۱۰ میلی‌متر؛ اندازه سفارش تأیید شود."],
      [
        "نوع",
        "پنل PVC ضدآب"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "پنل دیواری PVC ضدآب داخلی؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Beijing Yishu Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601958952923.html"
  },
  255: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "کاشی پرسلان مات طرح مرمر",
    "en": "Matte Marble Porcelain Wall Tile",
    "badge": "پرسلان مات",
    "price": "$0.68",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ عدد",
        "$0.68 / عدد"
      ],
      [
        "۵۰۰ عدد و بیشتر",
        "$0.59 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "پرسلان مات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H768d073f8f364eeb8d80cf2119f5f6647.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پرسلان مات با ضخامت ۱۰ میلی‌متر؛ ابعاد واقعی و طرح سفارش باید تأیید شود."],
      [
        "نوع",
        "پرسلان مات"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "کاشی پرسلان مات طرح مرمر؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Beijing Yishu Technology Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601440972381.html"
  },
  256: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "پنل دیواری PVC روکش UV",
    "en": "Luxury UV Board PVC Wall Panel",
    "badge": "پنل PVC روکش UV",
    "price": "$3.08",
    "unit": "قیمت هر مترمربع",
    "tiers": [
      [
        "۱۵۰ تا ۴٬۹۹۹ مترمربع",
        "$3.08 / مترمربع"
      ],
      [
        "۵٬۰۰۰ تا ۱۴٬۹۹۹ مترمربع",
        "$2.95 / مترمربع"
      ],
      [
        "۱۵٬۰۰۰ مترمربع و بیشتر",
        "$2.80 / مترمربع"
      ]
    ],
    "moq": "۱۵۰ مترمربع",
    "chips": [
      "پنل PVC روکش UV"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H80dee9d1147d4f95875d6de9f175c2190.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "ورق PVC طرح مرمر با پوشش UV؛ ضخامت و مناسب بودن استفاده داخلی یا خارجی تأیید شود."],
      [
        "نوع",
        "پنل PVC روکش UV"
      ],
      [
        "حداقل سفارش",
        "۱۵۰ مترمربع"
      ]
    ],
    "desc": "پنل دیواری PVC روکش UV؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Haining Uka Decoration Material Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601359402065.html"
  },
  257: {
    "cat": "panel",
    "catLabel": "پنل‌های PVC",
    "fa": "پنل دیواری شیاردار WPC داخلی",
    "en": "Indoor WPC Waterproof Fluted Wall Panel",
    "badge": "پنل شیاردار WPC",
    "price": "$0.72",
    "unit": "قیمت هر متر",
    "tiers": [
      [
        "۵۰۰ تا ۴٬۹۹۹ متر",
        "$0.72 / متر"
      ],
      [
        "۵٬۰۰۰ تا ۹٬۹۹۹ متر",
        "$0.63 / متر"
      ],
      [
        "۱۰٬۰۰۰ متر و بیشتر",
        "$0.54 / متر"
      ]
    ],
    "moq": "۵۰۰ متر",
    "chips": [
      "پنل شیاردار WPC"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hcdce6a60239d4d288edccad7bfaab41bu.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "پنل WPC با طرح چوب داخلی و رنگ و اندازه سفارشی؛ پروفیل سفارش تأیید شود."],
      [
        "نوع",
        "پنل شیاردار WPC"
      ],
      [
        "حداقل سفارش",
        "۵۰۰ متر"
      ]
    ],
    "desc": "پنل دیواری شیاردار WPC داخلی؛ مشخصات و قیمت بر اساس آگهی تأمین‌کننده است.",
    "supplier": "Haining Uka Decoration Material Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601803568307.html"
  },
  258: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "کیت ابزار دستی و دریل شارژی",
    "en": "Cordless Drill and Hand Tool Combo Kit",
    "badge": "کیت ابزار ترکیبی",
    "price": "$87",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ ست",
        "$87 / ست"
      ],
      [
        "۵۰۰ ست و بیشتر",
        "$11.30 / ست"
      ]
    ],
    "moq": "۱۰۰ ست",
    "chips": [
      "کیت ابزار ترکیبی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H58f0dab20ef04bc2ba3257a2bfcfd92fL.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "دریل و ابزار دستی در آگهی ذکر شده؛ تعداد قطعات و شمول باتری و شارژر تأیید شود."],
      [
        "نوع",
        "کیت ابزار ترکیبی"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ ست"
      ]
    ],
    "desc": "کیت ابزار دستی و دریل شارژی؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Hangzhou Ruiteng Tools Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601023275318.html"
  },
  259: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "مجموعه ابزار تعمیر ۱۰ تکه",
    "en": "10PCS Automotive Tool Set",
    "badge": "مجموعه ۱۰ تکه",
    "price": "$7",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۲٬۰۰۰ ست و بیشتر",
        "$7 / ست"
      ]
    ],
    "moq": "۲٬۰۰۰ ست",
    "chips": [
      "مجموعه ۱۰ تکه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/HTB1lFFPkdcnBKNjSZR0q6AFqFXag.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل RT10B-1 با جعبه حمل؛ فهرست اقلام و رنگ تأیید شود."],
      [
        "نوع",
        "مجموعه ۱۰ تکه"
      ],
      [
        "حداقل سفارش",
        "۲٬۰۰۰ ست"
      ]
    ],
    "desc": "مجموعه ابزار تعمیر ۱۰ تکه؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Hangzhou Ruiteng Tools Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1322973978.html"
  },
  260: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "ترولی ابزار فلزی ۳۵۹ تکه",
    "en": "RTTOOL 359pcs Tool Trolley Cabinet",
    "badge": "ترولی ۳۵۹ تکه",
    "price": "$518",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۴۴ تا ۴۱۳ ست",
        "$518 / ست"
      ],
      [
        "۴۱۴ ست و بیشتر",
        "$468 / ست"
      ]
    ],
    "moq": "۱۴۴ ست",
    "chips": [
      "ترولی ۳۵۹ تکه"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H5b4dfcfe765042edbd492a8cdf9d977bp.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل RT359A با ۳۵۹ قطعه؛ تعداد کشو در آگهی ۷ و ۱۲ آمده و باید تأیید شود."],
      [
        "نوع",
        "ترولی ۳۵۹ تکه"
      ],
      [
        "حداقل سفارش",
        "۱۴۴ ست"
      ]
    ],
    "desc": "ترولی ابزار فلزی ۳۵۹ تکه؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Hangzhou Ruiteng Tools Co., Ltd.",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1600827556925.html"
  },
  261: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "تراز لیزری سبز مدل DW089LG",
    "en": "DW089LG 16 Line Green Laser Level",
    "badge": "تراز لیزری",
    "price": "$55",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۹ عدد",
        "$55 / عدد"
      ],
      [
        "۵۰ تا ۱۹۹ عدد",
        "$53 / عدد"
      ],
      [
        "۲۰۰ عدد و بیشتر",
        "$52 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "تراز لیزری"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hecd9a6b9bc0644159f5589b2352aeca0R.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "تراز سبز DW089LG؛ تعداد خطوط ۱۲ یا ۱۶ و نوع باتری در آگهی متناقض است؛ نسخه و اصالت تأیید شود."],
      [
        "نوع",
        "تراز لیزری"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "تراز لیزری سبز مدل DW089LG؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856311569.html"
  },
  262: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "باتری ابزار ۲۰ ولت مدل DCB206",
    "en": "20V MAX 6Ah Power Tool Battery DCB206",
    "badge": "باتری ۶ آمپرساعت",
    "price": "$20",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۹۹۹ عدد",
        "$20 / عدد"
      ],
      [
        "۱٬۰۰۰ تا ۷٬۹۹۹ عدد",
        "$19 / عدد"
      ],
      [
        "۸٬۰۰۰ عدد و بیشتر",
        "$18 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "باتری ۶ آمپرساعت"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A24879b001b794612939f1f6e00abccb7y.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل DCB206، ظرفیت اعلامی ۶ آمپرساعت و ۲۰ ولت؛ شیمی باتری و اصالت تأیید شود."],
      [
        "نوع",
        "باتری ۶ آمپرساعت"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "باتری ابزار ۲۰ ولت مدل DCB206؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601875762496.html"
  },
  263: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "فرز شارژی ۲۰ ولت مدل DCG405",
    "en": "DCG405 20V Cordless Brushless Angle Grinder",
    "badge": "فرز شارژی",
    "price": "$29.50",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۹ عدد",
        "$29.50 / عدد"
      ],
      [
        "۵۰ تا ۴۹۹ عدد",
        "$28.50 / عدد"
      ],
      [
        "۵۰۰ عدد و بیشتر",
        "$27.50 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "فرز شارژی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A752647dc7db149528e910b653f0ba57fB.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "فرز شارژی با موتور برس‌لس و سرعت درج‌شده تا ۹۵۰۰ دور؛ مدل، باتری و اصالت تأیید شود."],
      [
        "نوع",
        "فرز شارژی"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "فرز شارژی ۲۰ ولت مدل DCG405؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856247868.html"
  },
  264: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "دریل شارژی چکشی ۲۰ ولت برس‌لس",
    "en": "20V Brushless Cordless Impact Drill",
    "badge": "ابزار شارژی",
    "price": "$27.90",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۹۹ عدد",
        "$27.90 / عدد"
      ],
      [
        "۱۰۰ تا ۴۹۹ عدد",
        "$26.90 / عدد"
      ],
      [
        "۵۰۰ عدد و بیشتر",
        "$25.90 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار شارژی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/He78be66f0f4d448ca40a063c172f46d4h.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل DCD796، ولتاژ ۲۰، سه‌نظام ۱۳ میلی‌متر و گشتاور اعلامی ۹۰ نیوتن‌متر؛ اصالت تأیید شود."],
      [
        "نوع",
        "ابزار شارژی"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "دریل شارژی چکشی ۲۰ ولت برس‌لس؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856301249.html"
  },
  265: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "سشوار صنعتی شارژی ۱۸ ولت",
    "en": "18V Cordless Adjustable Hot Air Gun",
    "badge": "ابزار شارژی",
    "price": "$26",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۹ عدد",
        "$26 / عدد"
      ],
      [
        "۱۰ تا ۴۹۹ عدد",
        "$25 / عدد"
      ],
      [
        "۵۰۰ تا ۹۹۹ عدد",
        "$20 / عدد"
      ],
      [
        "۱٬۰۰۰ عدد و بیشتر",
        "$18 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار شارژی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ad280325555184f98afba47f9c2bc5c1de.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "سشوار شارژی ۱۸ ولت؛ محدوده دما در بخش‌های آگهی متفاوت است و باید تأیید شود."],
      [
        "نوع",
        "ابزار شارژی"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "سشوار صنعتی شارژی ۱۸ ولت؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856364048.html"
  },
  266: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "فرز شارژی ۱۸ ولت ۱۲۵ میلی‌متر",
    "en": "18V Cordless 125mm Angle Grinder",
    "badge": "ابزار شارژی",
    "price": "از $26",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "سفارش عمده",
        "$26 – $95.50 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار شارژی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hc93eeb49bbc3476cb2fce9d75baca580F.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "فرز ۱۲۵ میلی‌متری با سرعت اعلامی ۹۰۰۰ دور و موتور برس‌لس؛ نام مدل و رنگ آگهی نیازمند تأیید است."],
      [
        "نوع",
        "ابزار شارژی"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "فرز شارژی ۱۸ ولت ۱۲۵ میلی‌متر؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_11000036973398.html"
  },
  267: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "کیت ابزار شارژی ۲۰ کاره با باتری",
    "en": "Cordless 20-in-1 Power Tool Combo Kit",
    "badge": "ابزار صنعتی",
    "price": "$636",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۴ ست",
        "$636 / ست"
      ],
      [
        "۵ تا ۴۹ ست",
        "$632 / ست"
      ],
      [
        "۵۰ و بیشتر ست",
        "$628 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Aea2f77dc317b4321a0918c8189e8a84b8.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "در آگهی ۲۰ کاره و در توضیح ۲۱ قطعه آمده؛ فهرست ابزار، تعداد باتری و اصالت تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "کیت ابزار شارژی ۲۰ کاره با باتری؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856324291.html"
  },
  268: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "مجموعه ابزار شارژی ۹ کاره ۱۸ ولت",
    "en": "18V Cordless 9-in-1 Power Tool Kit",
    "badge": "ابزار صنعتی",
    "price": "$232.50",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۹ ست",
        "$232.50 / ست"
      ],
      [
        "۱۰ و بیشتر ست",
        "$228.50 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H9d8c957cd69f41bdab1e0939e01b6b0d6.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "کیت ۱۸ ولت با دریل، فرز، پیچ‌گوشتی، آچار، باتری و شارژر طبق آگهی؛ ترکیب دقیق تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "مجموعه ابزار شارژی ۹ کاره ۱۸ ولت؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856190996.html"
  },
  269: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "منگنه‌کوب شارژی نجاری برس‌لس",
    "en": "Cordless Brushless Woodworking Staple Gun",
    "badge": "ابزار صنعتی",
    "price": "$41.50",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۹ عدد",
        "$41.50 / عدد"
      ],
      [
        "۵۰ تا ۹۹۹ عدد",
        "$41 / عدد"
      ],
      [
        "۱٬۰۰۰ تا ۹٬۹۹۹ عدد",
        "$40.50 / عدد"
      ],
      [
        "۱۰٬۰۰۰ و بیشتر عدد",
        "$40 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H0aff4854b8714027aa91de52e9cd6d51h.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان منگنه‌کوب و جدول میخ‌کوب DFN350G است؛ بازه میخ ۱۰ تا ۳۰ میلی‌متر و نوع اتصال استعلام شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "منگنه‌کوب شارژی نجاری برس‌لس؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856301615.html"
  },
  270: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "اره گردبر شارژی ۱۸ ولت ۱۲۵ میلی‌متر",
    "en": "18V 125mm Cordless Circular Saw",
    "badge": "ابزار صنعتی",
    "price": "$28",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۹ عدد",
        "$28 / عدد"
      ],
      [
        "۵۰ تا ۹۹۹ عدد",
        "$27.50 / عدد"
      ],
      [
        "۱٬۰۰۰ تا ۹٬۹۹۹ عدد",
        "$27 / عدد"
      ],
      [
        "۱۰٬۰۰۰ و بیشتر عدد",
        "$25 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H5cac2fb52c3d4ba2aa961d352be3e209G.jpeg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "گردبر ۱۸ ولت، تیغه ۱۲۵ میلی‌متر و موتور برس‌لس طبق جدول؛ مدل و اصالت تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "اره گردبر شارژی ۱۸ ولت ۱۲۵ میلی‌متر؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856301474.html"
  },
  271: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "اره افقی‌بر شارژی ۱۸ ولت",
    "en": "18V Cordless Reciprocating Saw",
    "badge": "ابزار صنعتی",
    "price": "$27",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲ تا ۴۹ عدد",
        "$27 / عدد"
      ],
      [
        "۵۰ تا ۹۹۹ عدد",
        "$26.50 / عدد"
      ],
      [
        "۱٬۰۰۰ تا ۹٬۹۹۹ عدد",
        "$26 / عدد"
      ],
      [
        "۱۰٬۰۰۰ و بیشتر عدد",
        "$25 / عدد"
      ]
    ],
    "moq": "۲ عدد",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Haf56eeab4fe14a4c897af47893de4cfaJ.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "اره افقی‌بر ۱۸ ولت مدل درج‌شده DJR182؛ نوع موتور و اصالت تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۲ عدد"
      ]
    ],
    "desc": "اره افقی‌بر شارژی ۱۸ ولت؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856220770.html"
  },
  272: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "رنده نجاری شارژی ۱۸ ولت",
    "en": "18V Cordless Electric Wood Planer",
    "badge": "ابزار صنعتی",
    "price": "$36.50",
    "unit": "قیمت هر بسته",
    "tiers": [
      [
        "۱ تا ۴۹ بسته",
        "$36.50 / بسته"
      ],
      [
        "۵۰ تا ۴۹۹ بسته",
        "$36 / بسته"
      ],
      [
        "۵۰۰ تا ۹۹۹ بسته",
        "$35.50 / بسته"
      ],
      [
        "۱٬۰۰۰ و بیشتر بسته",
        "$34.50 / بسته"
      ]
    ],
    "moq": "۱ بسته",
    "chips": [
      "ابزار صنعتی"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A8d5793cb69ec40c3ad7389d9c36ad94dj.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "رنده شارژی ۱۸ ولت؛ جدول ابزار بدون باتری را ذکر می‌کند؛ اقلام و مدل تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ بسته"
      ]
    ],
    "desc": "رنده نجاری شارژی ۱۸ ولت؛ اطلاعات بر اساس آگهی فروشنده است و مشخصات و اصالت برند باید پیش از سفارش بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "ارسال تا درب فروشگاه • دریایی ۷۰–۱۲۰ روز • زمینی ۴۵–۶۰ روز",
    "url": "https://www.alibaba.com/product-detail/subject_1601856343339.html"
  },
  273: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "دریل بتن‌کن برقی HR2470F",
    "en": "220V Electric Hammer Drill HR2470F",
    "badge": "ابزار و تجهیزات",
    "price": "$69",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲ تا ۴۹ عدد",
        "$69 / عدد"
      ],
      [
        "۵۰ تا ۴۹۹ عدد",
        "$68 / عدد"
      ],
      [
        "۵۰۰ و بیشتر عدد",
        "$67 / عدد"
      ]
    ],
    "moq": "۲ عدد",
    "chips": [
      "ابزار و تجهیزات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H24d6fd57ba93442780b3c88b39fbbb90b.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل HR2470F، برق ۲۲۰ ولت در عنوان؛ اقلام و اصالت تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۲ عدد"
      ]
    ],
    "desc": "دریل بتن‌کن برقی HR2470F؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19ImBq?ck=pdp"
  },
  274: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "اره زنجیری شارژی ۱۸ ولت",
    "en": "18V Cordless Portable Chainsaw",
    "badge": "ابزار و تجهیزات",
    "price": "$34.50",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۹ عدد",
        "$34.50 / عدد"
      ],
      [
        "۵۰ تا ۴۹۹ عدد",
        "$33.50 / عدد"
      ],
      [
        "۵۰۰ و بیشتر عدد",
        "$32.50 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار و تجهیزات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H5083040a9dd44d43930d39bf609f5c7dV.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "اره شارژی ۱۸ ولت مدل CS008 در آگهی؛ باتری و اصالت تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "اره زنجیری شارژی ۱۸ ولت؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19ImBs?ck=pdp"
  },
  275: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "کیت کامل ابزار شارژی صنعتی ۱۸ ولت",
    "en": "18V Brushless Cordless Complete Power Tool Combo Kit",
    "badge": "ابزار و تجهیزات",
    "price": "$875",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ تا ۴ ست",
        "$875 / ست"
      ],
      [
        "۵ تا ۴۹ ست",
        "$870 / ست"
      ],
      [
        "۵۰ و بیشتر ست",
        "$865 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "ابزار و تجهیزات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha4f9e4911326450ebe618ffa74609c64N.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "کیت ۱۸ ولت؛ ابزار، باتری، شارژر و اصالت دقیقاً تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "کیت کامل ابزار شارژی صنعتی ۱۸ ولت؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Shenzhen Lintan Electronic Technology Co., Ltd",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19ImBv?ck=pdp"
  },
  276: {
    "cat": "tool",
    "catLabel": "ابزار و تجهیزات",
    "fa": "جعبه ابزار برق‌کاری همراه مولتی‌متر",
    "en": "Professional Electrician Repair Tool Kit Multimeter",
    "badge": "ابزار و تجهیزات",
    "price": "$19",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ و بیشتر عدد",
        "$19 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "ابزار و تجهیزات"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H1f005b5246014740bacb26d36ee3b380h.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "نسخه‌های ۳۰ و ۳۵ قطعه در آگهی آمده؛ مولتی‌متر و فهرست دقیق اقلام تأیید شود."],
      [
        "کاربرد",
        "ابزار و تجهیزات"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "جعبه ابزار برق‌کاری همراه مولتی‌متر؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود. قیمت تخفیفی موقت است.",
    "supplier": "Yucheng Shitu Measuring Tools Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19ImBw?ck=pdp"
  },
  277: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن موتور تمام سنتتیک CK-4 10W-30",
    "en": "WISUN Full Synthetic Engine Oil CK-4 10W-30",
    "badge": "صنعت خودرو",
    "price": "$2.70",
    "unit": "قیمت هر لیتر",
    "tiers": [
      [
        "۲۰۰ تا ۹۹۹ لیتر",
        "$2.70 / لیتر"
      ],
      [
        "۱۰۰۰ و بیشتر لیتر",
        "$2.20 / لیتر"
      ]
    ],
    "moq": "۲۰۰ لیتر",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H899c8ec19aef4cd09344dc2eb448ea60P.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "روغن موتور CK-4 با گرانروی 10W-30 در عنوان؛ گرید و ظرف تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۲۰۰ لیتر"
      ]
    ],
    "desc": "روغن موتور تمام سنتتیک CK-4 10W-30؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Guangzhou Wisun Energy Saving Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19IkcR?ck=pdp"
  },
  278: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن موتور سنتتیک 5W-30 و 10W-40",
    "en": "Synthetic Engine Oil 5W-30 / 10W-40",
    "badge": "صنعت خودرو",
    "price": "$2.40",
    "unit": "قیمت هر لیتر",
    "tiers": [
      [
        "۶۰ تا ۵۹۹ لیتر",
        "$2.40 / لیتر"
      ],
      [
        "۶۰۰ تا ۲۹۹۹ لیتر",
        "$2.14 / لیتر"
      ],
      [
        "۳۰۰۰ و بیشتر لیتر",
        "$1.96 / لیتر"
      ]
    ],
    "moq": "۶۰ لیتر",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H9afed1c221e24898b2997a9dacf0def0s.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "روغن موتور سنتتیک؛ 5W-30، 10W-40 و 5W-40 در آگهی آمده؛ گرید و حجم سفارش تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۶۰ لیتر"
      ]
    ],
    "desc": "روغن موتور سنتتیک 5W-30 و 10W-40؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود. قیمت تخفیفی موقت است.",
    "supplier": "Shandong Nerain New Energy Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19Ilqm?ck=pdp"
  },
  279: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن موتور با بسته‌بندی سفارشی",
    "en": "OEM ODM Private Label Automotive Engine Oil",
    "badge": "صنعت خودرو",
    "price": "از $7.45",
    "unit": "قیمت هر عدد",
    "tiers": [],
    "moq": "۲۰۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H7c3e9623637d498c94db82328960f8d2n.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "روغن موتور 5W-30 با امکان بسته‌بندی سفارشی؛ حجم ظرف و حداقل سفارش سفارشی‌سازی تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۲۰۰۰ عدد"
      ]
    ],
    "desc": "روغن موتور با بسته‌بندی سفارشی؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "GuangZhou ZhuoHang Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19Ilqr?ck=pdp"
  },
  280: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن ترمز هیدرولیک DOT 3 و DOT 4",
    "en": "Hydraulic Brake Fluid DOT 3 DOT 4",
    "badge": "صنعت خودرو",
    "price": "از $0.48",
    "unit": "قیمت هر کیلوگرم",
    "tiers": [],
    "moq": "۳۰۰۰ کیلوگرم",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hb593e51d57aa450eb9bbea74c0728453G.png_960x960q80.jpg"
    ],
    "specs": [
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۳۰۰۰ کیلوگرم"
      ]
    ],
    "desc": "روغن ترمز هیدرولیک DOT 3 و DOT 4؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Anhui Guanao Industry Co.,ltd",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19Ilqu?ck=pdp"
  },
  281: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن موتور سنتتیک 5W-40 ترزو",
    "en": "TERZO Fully Synthetic Engine Oil 5W40",
    "badge": "صنعت خودرو",
    "price": "$16.25",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۴۰ عدد",
        "$16.25 / عدد"
      ],
      [
        "۴۱ تا ۲۰۰ عدد",
        "$13 / عدد"
      ],
      [
        "۲۰۱ و بیشتر عدد",
        "$10.83 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A8baf94ab4a1c43d48ce49e6299ad57e71.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "گرانروی 5W-40؛ عنوان API SP و جدول SN دارد، گرید و اصالت تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "روغن موتور سنتتیک 5W-40 ترزو؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Guangdong Orun Petrochemical Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19IlaO?ck=pdp"
  },
  282: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "روغن موتور دیزل سنگین نرین",
    "en": "Nerain Heavy Duty Diesel Engine Oil",
    "badge": "صنعت خودرو",
    "price": "$1.40",
    "unit": "قیمت هر لیتر",
    "tiers": [
      [
        "۱۰۰ تا ۴۹۹ لیتر",
        "$1.40 / لیتر"
      ],
      [
        "۵۰۰ تا ۹۹۹ لیتر",
        "$1.33 / لیتر"
      ],
      [
        "۱۰۰۰ و بیشتر لیتر",
        "$1.26 / لیتر"
      ]
    ],
    "moq": "۱۰۰ لیتر",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H4ec8b3ddec95485eae1ed7c70cbd614ee.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "روغن دیزل با گرانروی‌های 10W-40، 15W-40 و 20W-50؛ مدل و گرید سفارش تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۱۰۰ لیتر"
      ]
    ],
    "desc": "روغن موتور دیزل سنگین نرین؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Shandong Nerain New Energy Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/19IlaP?ck=pdp"
  },
  283: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "شمع موتور TORCH F5RTC",
    "en": "TORCH F5RTC Spark Plug",
    "badge": "صنعت خودرو",
    "price": "$0.89",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲۰۰ تا ۶۰۰ عدد",
        "$0.89 / عدد"
      ],
      [
        "۸۰۰ و بیشتر عدد",
        "$0.77 / عدد"
      ]
    ],
    "moq": "۲۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hf63fb00644a44c958bc1226239b13828U.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "شمع F5RTC؛ سازگاری کد و جنس الکترود با فروشنده و خودرو تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۲۰۰ عدد"
      ]
    ],
    "desc": "شمع موتور TORCH F5RTC؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Fob Auto Parts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkN?ck=pdp"
  },
  284: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "شمع موتور 18878 مناسب کیا و هیوندای",
    "en": "Automotive Spark Plugs 18878-08115 Kia Hyundai",
    "badge": "صنعت خودرو",
    "price": "$4.03",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۱ تا ۱۹۹ عدد",
        "$4.03 / عدد"
      ],
      [
        "۲۰۰ تا ۴۹۹ عدد",
        "$3.74 / عدد"
      ],
      [
        "۵۰۰ و بیشتر عدد",
        "$3.43 / عدد"
      ]
    ],
    "moq": "۱۱ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H69cc303acbfd4e23afd49095c5135d631.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "شماره 18878-08115 و رزوه M14×1.25/19mm طبق آگهی؛ سازگاری خودرو تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۱۱ عدد"
      ]
    ],
    "desc": "شمع موتور 18878 مناسب کیا و هیوندای؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Beijing Jingxiang Auto Parts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkY?ck=pdp"
  },
  285: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "شمع ایریدیوم MG HS شماره 10427930",
    "en": "Iridium Spark Plug OE 10427930 for MG HS",
    "badge": "صنعت خودرو",
    "price": "$41.40",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۱۹ عدد",
        "$41.40 / عدد"
      ],
      [
        "۲۰ تا ۴۹ عدد",
        "$39.33 / عدد"
      ],
      [
        "۵۰ و بیشتر عدد",
        "$35.39 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hbd6c198ea2174ab1bc94f5df6f33976d2.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "کد 10427930 و رزوه M14×1.25 طبق آگهی؛ سازگاری با خودرو تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "شمع ایریدیوم MG HS شماره 10427930؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Chongqing Mingfu Trading Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkb?ck=pdp"
  },
  286: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "شمع خودرو شورولت 41-962",
    "en": "41-962 Spark Plug for Chevrolet",
    "badge": "صنعت خودرو",
    "price": "$0.89",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۴ و بیشتر عدد",
        "$0.89 / عدد"
      ]
    ],
    "moq": "۴ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H8c7946a4636b4fbab7995babfdb3c9c6L.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "کد 41-962 و جنس نیکل طبق آگهی؛ سازگاری با موتور و سال خودرو تأیید شود."],
      [
        "کاربرد",
        "صنعت خودرو"
      ],
      [
        "حداقل سفارش",
        "۴ عدد"
      ]
    ],
    "desc": "شمع خودرو شورولت 41-962؛ اطلاعات براساس آگهی فروشنده است و اصالت و مشخصات باید بررسی شود.",
    "supplier": "Wenzhou Yusheng Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkc?ck=pdp"
  },
  287: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "شمع موتور LZKR6B-10E",
    "en": "LZKR6B-10E Spark Plug",
    "badge": "صنعت خودرو",
    "price": "$0.58",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۲۹۹ عدد",
        "$0.58 / عدد"
      ],
      [
        "۳۰۰ تا ۹۹۹ عدد",
        "$0.56 / عدد"
      ],
      [
        "۱۰۰۰ و بیشتر عدد",
        "$0.55 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H31a43f72ddf9478eb70275c41c44de85m.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "کدهای LZKR6B-10E و 18855-10060؛ جنس الکترود در بخش‌ها متفاوت است و سازگاری تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "شمع موتور LZKR6B-10E؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Ningbo Aoben Autoparts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO73?ck=pdp"
  },
  288: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "مانیتور پشت‌سری ۱۳ اینچ XTRONS",
    "en": "XTRONS 13 Inch Rear-Seat Android Monitor",
    "badge": "صنعت خودرو",
    "price": "$170.10",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲ تا ۲۰ عدد",
        "$170.10 / عدد"
      ],
      [
        "۲۱ تا ۵۰ عدد",
        "$165.60 / عدد"
      ],
      [
        "۵۱ و بیشتر عدد",
        "$161.10 / عدد"
      ]
    ],
    "moq": "۲ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H5a59a38185f140b78576b6b444e3e2b7T.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "نمایشگر ۱۳ اینچ اندرویدی پشت‌سری، وضوح 2880×1920؛ رم و حافظه نسخه سفارش تأیید شود."],
      [
        "حداقل سفارش",
        "۲ عدد"
      ]
    ],
    "desc": "مانیتور پشت‌سری ۱۳ اینچ XTRONS؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود. قیمت تخفیفی موقت است.",
    "supplier": "UG ELECTRONICS LIMITED",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO76?ck=pdp"
  },
  289: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "مانیتور ۱۵ اینچ جیپ رانگلر",
    "en": "15 Inch Jeep Wrangler Navigation CarPlay",
    "badge": "صنعت خودرو",
    "price": "از $496",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ و بیشتر عدد",
        "از $496 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hbb03bf25af0245b7835cd87847b816f7A.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "نمایشگر ۱۵ اینچ برای Wrangler 2018–2022؛ نوع صفحه در عنوان و جدول متفاوت و سازگاری خودرو نیازمند تأیید است."],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "مانیتور ۱۵ اینچ جیپ رانگلر؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود. قیمت بسته به مدل و مشخصات متغیر است.",
    "supplier": "Zhengzhou Chenghang Import And Export Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOki?ck=pdp"
  },
  290: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "مانیتور سقفی خودرو Denza D9",
    "en": "Denza D9 Android Car Roof Monitor",
    "badge": "صنعت خودرو",
    "price": "$495",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۳ تا ۴۹ عدد",
        "$495 / عدد"
      ],
      [
        "۵۰ تا ۹۹ عدد",
        "$300 / عدد"
      ],
      [
        "۱۰۰ و بیشتر عدد",
        "$225 / عدد"
      ]
    ],
    "moq": "۳ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H76a9fef82ae6489694719265836c9d1ax.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مانیتور سقفی Denza D9 با وضوح اعلامی 1920×1080؛ سایز و سازگاری خودرو تأیید شود."],
      [
        "حداقل سفارش",
        "۳ عدد"
      ]
    ],
    "desc": "مانیتور سقفی خودرو Denza D9؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "POPELF TECHNOLOGY LIMITED",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkk?ck=pdp"
  },
  291: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "پخش اندروید ۸٫۸ اینچ مرسدس W204",
    "en": "Mercedes W204 Android Multimedia Player 8.8 Inch",
    "badge": "صنعت خودرو",
    "price": "از $155",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱ و بیشتر ست",
        "از $155 / ست"
      ]
    ],
    "moq": "۱ ست",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hebde5345d7ae44bea2ee49013ec54f67X.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "نمایشگر اندروید ۸٫۸ اینچ برای W204/S204؛ نوع سیستم خودرو، رم و تجهیزات همراه تأیید شود."],
      [
        "حداقل سفارش",
        "۱ ست"
      ]
    ],
    "desc": "پخش اندروید ۸٫۸ اینچ مرسدس W204؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود. قیمت بسته به مدل و مشخصات متغیر است.",
    "supplier": "Shenzhen Decheng Dingxin Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7H?ck=pdp"
  },
  292: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "دیسک ترمز خودرو جلو و عقب",
    "en": "Auto Rear Front Brake Disc",
    "badge": "صنعت خودرو",
    "price": "$9",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۳۰ تا ۲۹۹ عدد",
        "$9 / عدد"
      ],
      [
        "۳۰۰ تا ۹۹۹ عدد",
        "$7.80 / عدد"
      ],
      [
        "۱۰۰۰ و بیشتر عدد",
        "$5.20 / عدد"
      ]
    ],
    "moq": "۳۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H83b7d690e1c4492bb6f13a3a47739f41V.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "شماره OE درج‌شده 4351630061؛ قطر، محور، جنس و سازگاری دقیق با خودرو تأیید شود."],
      [
        "حداقل سفارش",
        "۳۰ عدد"
      ]
    ],
    "desc": "دیسک ترمز خودرو جلو و عقب؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Shandong Frontech Auto Parts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7M?ck=pdp"
  },
  293: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لنت ترمز عقب هوندا D621",
    "en": "D621 Ceramic Rear Brake Pads for Honda",
    "badge": "صنعت خودرو",
    "price": "$6.83",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۱۰۰ تا ۱۹۹ ست",
        "$6.83 / ست"
      ],
      [
        "۲۰۰ و بیشتر ست",
        "$6.33 / ست"
      ]
    ],
    "moq": "۱۰۰ ست",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H3ff39bcb16fb450a9a806d23202f382dU.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "لنت D621 برای هوندا در عنوان؛ شماره OE و سازگاری خودرو و محور با فروشنده تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ ست"
      ]
    ],
    "desc": "لنت ترمز عقب هوندا D621؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Shandong Changxu Auto Parts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOkw?ck=pdp"
  },
  294: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لنت ترمز سرامیکی خودرو D2375",
    "en": "Ceramic Brake Pads D2375-9603",
    "badge": "صنعت خودرو",
    "price": "$3.18",
    "unit": "قیمت هر ست",
    "tiers": [
      [
        "۵۰ تا ۴۹۹ ست",
        "$3.18 / ست"
      ],
      [
        "۵۰۰ تا ۹۹۹ ست",
        "$2.52 / ست"
      ],
      [
        "۱۰۰۰ و بیشتر ست",
        "$2.23 / ست"
      ]
    ],
    "moq": "۵۰ ست",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H8852cbaa8ab9421eb039c170a037117bD.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "مدل D2375-9603، کد OE درج‌شده D10606RS0A؛ سازگاری با خودرو تأیید شود."],
      [
        "حداقل سفارش",
        "۵۰ ست"
      ]
    ],
    "desc": "لنت ترمز سرامیکی خودرو D2375؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Rizhao Dss International Trading Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7R?ck=pdp"
  },
  295: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لنت ترمز D1394 تویوتا پرادو",
    "en": "D1394 Brake Pads Toyota Prado",
    "badge": "صنعت خودرو",
    "price": "$6.20",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۵ تا ۹۹ عدد",
        "$6.20 / عدد"
      ],
      [
        "۱۰۰ تا ۴۹۹۹ عدد",
        "$5.70 / عدد"
      ],
      [
        "۵۰۰۰ و بیشتر عدد",
        "$4.20 / عدد"
      ]
    ],
    "moq": "۵ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hbb6cf14ba5274727b2163cf3ce4db7c1A.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان D1394 برای پرادو است اما کدهای OE جدول متفاوت‌اند؛ سازگاری دقیق و واحد فروش تأیید شود."],
      [
        "حداقل سفارش",
        "۵ عدد"
      ]
    ],
    "desc": "لنت ترمز D1394 تویوتا پرادو؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Zhengzhou Naisaluo Auto Parts Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7Z?ck=pdp"
  },
  296: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "تسمه تایم صنعتی 3M 5M 8M",
    "en": "3M 5M 8M Industrial Rubber Timing Belt",
    "badge": "صنعت خودرو",
    "price": "$0.25",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰ تا ۴۹ عدد",
        "$0.25 / عدد"
      ],
      [
        "۵۰ تا ۹۹ عدد",
        "$0.18 / عدد"
      ],
      [
        "۱۰۰ و بیشتر عدد",
        "$0.17 / عدد"
      ]
    ],
    "moq": "۱۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H432ca22c42f04753a868cd14f1d9469ao.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "تسمه تایم لاستیکی 3M، 5M یا 8M؛ طول، عرض و گام انتخابی تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰ عدد"
      ]
    ],
    "desc": "تسمه تایم صنعتی 3M 5M 8M؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Ningbo Sinoconve Belt Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7i?ck=pdp"
  },
  297: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "تسمه تایم صنعتی B40XXL-6.4",
    "en": "B40XXL-6.4 Rubber Timing Belt",
    "badge": "صنعت خودرو",
    "price": "$0.90",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۲ تا ۹ عدد",
        "$0.90 / عدد"
      ],
      [
        "۱۰ تا ۳۹ عدد",
        "$0.80 / عدد"
      ],
      [
        "۴۰ تا ۱۹۹ عدد",
        "$0.75 / عدد"
      ],
      [
        "۲۰۰ و بیشتر عدد",
        "$0.65 / عدد"
      ]
    ],
    "moq": "۲ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Hb3c47f6112684a04a2924e6fc719fdfcj.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "B40XXL-6.4، ۴۰ دندانه، گام ۳٫۱۷۵، طول ۱۲۷ و عرض ۶٫۴ میلی‌متر؛ حداقل سفارش آگهی متناقض است."],
      [
        "حداقل سفارش",
        "۲ عدد"
      ]
    ],
    "desc": "تسمه تایم صنعتی B40XXL-6.4؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود. آگهی در توضیحات حداقل ۱۰ عدد نیز ذکر کرده؛ پیش از سفارش استعلام شود.",
    "supplier": "Yunqi Electromechanical Technology (Wuxi) Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO7k?ck=pdp"
  },
  298: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "تسمه شیاردار خودرو 6PK1665",
    "en": "PK Ribbed V Belt 6PK1665",
    "badge": "صنعت خودرو",
    "price": "$3.21",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۹۹۹ عدد",
        "$3.21 / عدد"
      ],
      [
        "۱۰۰۰ تا ۴۹۹۹ عدد",
        "$2.71 / عدد"
      ],
      [
        "۵۰۰۰ و بیشتر عدد",
        "$2.59 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha64c74c238a44f73b912f0370935e5303.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "تسمه شیاردار 6PK1665 با جنس CR/EPDM؛ کد و سازگاری تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "تسمه شیاردار خودرو 6PK1665؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Ningbo Fulong Synchronous Belt Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOl7?ck=pdp"
  },
  299: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک آفرود LT275/55R20",
    "en": "LT275/55R20 All Terrain Tire",
    "badge": "صنعت خودرو",
    "price": "$156",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰ تا ۴۹ عدد",
        "$156 / عدد"
      ],
      [
        "۵۰ و بیشتر عدد",
        "$136 / عدد"
      ]
    ],
    "moq": "۱۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha1a17a021b374b5cb096c51e631b6fbeX.png_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "سایز عنوان LT275/55R20 10PR؛ عنوان رادیال و جدول بایاس می‌گوید؛ ساختار، شاخص بار و سرعت تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰ عدد"
      ]
    ],
    "desc": "لاستیک آفرود LT275/55R20؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Jinan Rising International Trading Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOlF?ck=pdp"
  },
  300: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک سواری ZMAX سایزهای مختلف",
    "en": "ZMAX Tires 14–19 Inch",
    "badge": "صنعت خودرو",
    "price": "$23",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۱۹۹ عدد",
        "$23 / عدد"
      ],
      [
        "۲۰۰ و بیشتر عدد",
        "$21 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H8d700bd1c6e040c0aa78ef74bf0d2023n.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "سایزهای ۱۴ تا ۱۹ اینچ در عنوان؛ جدول نوع را تیوب معرفی می‌کند، نوع و اندازه واقعی تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "لاستیک سواری ZMAX سایزهای مختلف؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Qinghe County Kunlin Trading Co., Ltd",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOlJ?ck=pdp"
  },
  301: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک خودرو نو یا کارکرده عمده",
    "en": "New or Used Car Tyres in Bulk",
    "badge": "صنعت خودرو",
    "price": "$2",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ و بیشتر عدد",
        "$2 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/A214fb8e5c64841a2822c9e949068b19cQ.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "آگهی لاستیک نو یا کارکرده است؛ سایز، تاریخ تولید، وضعیت و اصالت پیش از سفارش تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "لاستیک خودرو نو یا کارکرده عمده؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "EE TRADE HOLDING",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOlN?ck=pdp"
  },
  302: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک یوکوهاما AE51B 215/55R17",
    "en": "Yokohama AE51B 215/55R17 Tire",
    "badge": "صنعت خودرو",
    "price": "$65.99",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱ تا ۹۹ عدد",
        "$65.99 / عدد"
      ],
      [
        "۱۰۰ و بیشتر عدد",
        "$59.99 / عدد"
      ]
    ],
    "moq": "۱ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H4132ff0b2ace41379afb1c405e58bcf2w.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "AE51B سایز 215/55R17 94V در عنوان؛ تاریخ تولید و اصالت تأیید شود."],
      [
        "حداقل سفارش",
        "۱ عدد"
      ]
    ],
    "desc": "لاستیک یوکوهاما AE51B 215/55R17؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Changzhou Chengxin Automotive Fittings Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOlO?ck=pdp"
  },
  303: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک آفرود AT MT سایز ۱۶",
    "en": "AT MT 235/70R16 LT245/75R16 Tire",
    "badge": "صنعت خودرو",
    "price": "$21.22",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۴ تا ۱۹۹۹ عدد",
        "$21.22 / عدد"
      ],
      [
        "۲۰۰۰ تا ۴۹۹۹ عدد",
        "$19.21 / عدد"
      ],
      [
        "۵۰۰۰ و بیشتر عدد",
        "$15.21 / عدد"
      ]
    ],
    "moq": "۴ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/H86a1ee9683604870bb8bcf90ddd58ee1i.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان سایز 235/70R16 یا LT245/75R16 تیوبلس است اما جدول نوع دیگری دارد؛ سایز و نوع تأیید شود."],
      [
        "حداقل سفارش",
        "۴ عدد"
      ]
    ],
    "desc": "لاستیک آفرود AT MT سایز ۱۶؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Qingdao Wanlong Tire Technology Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO84?ck=pdp"
  },
  304: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک سواری کِبِک سایزهای مختلف",
    "en": "Kebek Passenger Car Tires",
    "badge": "صنعت خودرو",
    "price": "$21",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۱۰۰ تا ۹۹۹۹ عدد",
        "$21 / عدد"
      ],
      [
        "۱۰۰۰۰ و بیشتر عدد",
        "$14 / عدد"
      ]
    ],
    "moq": "۱۰۰ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/He9b574339e194effa509d28ad9b955c4o.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "سایزهای 165/65R13، 175/65R14، 195/65R15 و 205/55R16 در عنوان؛ تاریخ تولید و برند تأیید شود."],
      [
        "حداقل سفارش",
        "۱۰۰ عدد"
      ]
    ],
    "desc": "لاستیک سواری کِبِک سایزهای مختلف؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Qingdao Kebek Tire Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgOlR?ck=pdp"
  },
  305: {
    "cat": "auto",
    "catLabel": "صنعت خودرو",
    "fa": "لاستیک رادیال سواری 195/65R15",
    "en": "195/65R15 Radial Passenger Car Tire",
    "badge": "صنعت خودرو",
    "price": "$12",
    "unit": "قیمت هر عدد",
    "tiers": [
      [
        "۴ و بیشتر عدد",
        "$12 / عدد"
      ]
    ],
    "moq": "۴ عدد",
    "chips": [
      "صنعت خودرو"
    ],
    "imgs": [
      "https://s.alicdn.com/@sc04/kf/Ha156462594e0453a8368576a48dc9fa89.jpg_960x960q80.jpg"
    ],
    "specs": [
      ["نکته آگهی", "عنوان 195/65R15 است ولی عرض و قطر جدول متفاوت است؛ سایز واقعی و تاریخ تولید تأیید شود."],
      [
        "حداقل سفارش",
        "۴ عدد"
      ]
    ],
    "desc": "لاستیک رادیال سواری 195/65R15؛ مشخصات، سازگاری و اصالت پیش از سفارش بررسی شود.",
    "supplier": "Hubei Aulice Tyre Co., Ltd.",
    "ship": "هزینه و شرایط ارسال باید استعلام شود.",
    "url": "https://www.alibaba.com/x/1lBgO8A?ck=pdp"
  },
  /*__NEXT__*/
};

/* دسته‌بندی‌های فیلتر */
const CATEGORIES = [
  { key: "all", label: "همه" },
  { key: "glove", label: "دستکش صنعتی" },
  { key: "cutter", label: "قیچی لوله" },
  { key: "tool", label: "ابزارها" },
  { key: "tool:tool", label: "ابزار و تجهیزات", parent: "tool", cat: "tool" },
  { key: "tool:plier", label: "انبرها", parent: "tool", cat: "plier" },
  { key: "tool:wrench", label: "آچارها", parent: "tool", cat: "wrench" },
  { key: "tool:valve", label: "شیرالات", parent: "tool", cat: "valve" },
  { key: "machine", label: "دستگاه‌های صنعتی" },
  { key: "foam", label: "فوم" },
  { key: "resin", label: "رزین‌ها و ایزوگام" },
  { key: "panel", label: "پنل‌های PVC" },
  { key: "filter", label: "فیلترهای آب" },
  { key: "elevator", label: "آسانسور" },
  { key: "kitchen", label: "آشپزخانه" },
  { key: "hvac", label: "گرمایش و سرمایش" },
  { key: "stone", label: "صنعت سنگ و بتن" },
  { key: "auto", label: "صنعت خودرو" }
];
