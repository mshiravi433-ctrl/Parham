/* پیش‌فاکتور برآوردی: مبالغ و وزن‌ها تنها با داده‌های تأییدشدهٔ کاربر محاسبه می‌شوند. */
(function (root) {
  function number(value) {
    const normalized = String(value ?? '').trim().replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
      .replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٬,\s]/g, '').replace(/٫/g, '.');
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(normalized)) return NaN;
    return Number(normalized);
  }
  function calculate({ quantity, unitPrice, weight, weightUnit }) {
    const q = number(quantity), price = number(unitPrice), w = number(weight);
    if (![q, price, w].every(Number.isFinite) || q <= 0 || price <= 0 || w <= 0 || !['kg','g'].includes(weightUnit)) return null;
    const kgPerUnit = weightUnit === 'g' ? w / 1000 : w;
    const totalWeight = q * kgPerUnit, goods = q * price, freightYuan = totalWeight * 50, freight = freightYuan * 0.15;
    const commission = (goods + freight) * 0.07, total = goods + freight + commission;
    if (![kgPerUnit, totalWeight, goods, freightYuan, freight, commission, total].every(Number.isFinite)) return null;
    return { quantity:q, unitPrice:price, kgPerUnit, totalWeight, goods, freightYuan, freight, commission, total };
  }
  function init(product, productId) {
    const form = document.getElementById('quoteForm');
    if (!form) return;
    const el = id => document.getElementById(id);
    const fmt = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 3 });
    const money = new Intl.NumberFormat('fa-IR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const display = id => el(id).value.trim();
    const saleUnit = (product.unit.match(/قیمت\s+(هر\s+[^\s(]+)/) || [])[1] || 'واحد فروش';
    const weightSpec = product.specs.find(([key]) => /^(وزن|وزن محصول|وزن خالص)$/.test(key.trim()));
    el('quoteUnit').textContent = saleUnit;
    const priceMatch = product.price.trim().match(/^(از\s*)?\$([\d,]+(?:\.\d+)?)$/);
    const catalogPrice = priceMatch ? number(priceMatch[2]) : NaN;
    el('quotePrice').value = Number.isFinite(catalogPrice) && catalogPrice > 0 ? String(catalogPrice) : '';
    el('quoteReference').textContent = 'قیمت درج‌شده: ' + product.price + '؛ حداقل سفارش ثبت‌شده: ' + product.moq + '. ' + (priceMatch && priceMatch[1] ? 'محاسبه با قیمت پایه انجام می‌شود؛ قیمت مدل و مقدار انتخابی باید تأیید شود.' : 'محاسبه با قیمت درج‌شده کالا است و قیمت نهایی باید تأیید شود.');
    const weightRef = typeof WEIGHT_REFERENCES !== 'undefined' ? WEIGHT_REFERENCES[productId] : null;
    el('quoteWeightReference').textContent = weightRef ? weightRef.text : (weightSpec ? 'وزن درج‌شده در مشخصات: ' + weightSpec[1] + '؛ ارتباط آن با واحد فروش و وزن بسته‌بندی را تأیید کنید.' : 'وزن قابل اتکا برای واحد فروش ثبت نشده است؛ از فروشنده استعلام و وارد کنید.');
    if (weightRef) {
      el('weightSourceLink').href = weightRef.source;
      el('quoteWeightSource').hidden = false;
      if (weightRef.kg) {
        el('useReferenceWeight').hidden = false;
        el('useReferenceWeight').addEventListener('click', () => {
          el('quoteWeight').value = String(Number(weightRef.kg.toFixed(6)));
          el('quoteWeightUnit').value = 'kg';
          update();
        });
      }
    }
    const colorSpec = product.specs.find(([key]) => /^(رنگ|رنگ‌بندی|رنگ ها|رنگ‌ها)$/.test(key.trim()));
    el('quoteFeatures').value = colorSpec ? 'رنگ: ' + colorSpec[1] : '';
    function update() {
      const result = calculate({ quantity:display('quoteQty'), unitPrice:display('quotePrice'), weight:display('quoteWeight'), weightUnit:display('quoteWeightUnit') });
      el('quoteResults').hidden = !result;
      el('quotePrint').disabled = !result;
      el('quoteMissing').hidden = !!result;
      if (!result) return null;
      const texts = {
        quoteTotalWeight: fmt.format(result.totalWeight) + ' کیلوگرم',
        quoteGoods: '$' + money.format(result.goods),
        quoteFreightYuan: fmt.format(result.freightYuan) + ' یوان',
        quoteFreight: '$' + money.format(result.freight),
        quoteFee: '$' + money.format(result.commission),
        quoteTotal: '$' + money.format(result.total)
      };
      Object.entries(texts).forEach(([id, value]) => { el(id).textContent = value; });
      return result;
    }
    form.addEventListener('input', update); form.addEventListener('change', update);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const result = update();
      if (!result || !form.reportValidity()) return;
      const set = (id, text) => { el(id).textContent = text; };
      set('printDate', new Intl.DateTimeFormat('fa-IR', { dateStyle:'long' }).format(new Date()));
      set('printProduct', product.fa + ' — کد ' + productId);
      set('printFeatures', display('quoteFeatures') || 'مشخصات انتخابی اعلام نشده؛ نیازمند تأیید');
      set('printCustomer', display('quoteCustomer') || 'تعیین نشده');
      set('printQty', fmt.format(result.quantity) + ' × ' + saleUnit);
      set('printUnitPrice', (priceMatch && priceMatch[1] ? 'قیمت پایه از ' : '') + '$' + money.format(result.unitPrice));
      set('printWeightUnit', fmt.format(result.kgPerUnit) + ' کیلوگرم برای ' + saleUnit);
      set('printTotalWeight', fmt.format(result.totalWeight) + ' کیلوگرم');
      for (const [target, source] of [['printGoods','quoteGoods'],['printFreightYuan','quoteFreightYuan'],['printFreight','quoteFreight'],['printFee','quoteFee'],['printTotal','quoteTotal']]) set(target, el(source).textContent);
      window.print();
    });
    update();
  }
  root.ParhamProforma = { number, calculate, init };
})(typeof window !== 'undefined' ? window : globalThis);
