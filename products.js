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
      ["بافت", "صاف (Smooth)"], ["نوع مچ", "بافتنی (Knit Wrist)"],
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
  }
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
  { key: "machine", label: "دستگاه‌های صنعتی" },
  { key: "foam", label: "فوم" },
  { key: "resin", label: "رزین‌ها و ایزوگام" },
  { key: "panel", label: "پنل‌های PVC" },
  { key: "filter", label: "فیلترهای آب" },
  { key: "elevator", label: "آسانسور" }
];
