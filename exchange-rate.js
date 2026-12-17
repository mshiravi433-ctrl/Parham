// قیمت تتر در بازار ریالی نوبیتکس، تنها برای برآورد قیمت دلاری کالا.
function showTomanPrice(dollarPrice) {
  const priceElement = document.getElementById('priceToman');
  const rateElement = document.getElementById('priceRate');
  const match = /^(از\s*)?\$([\d,]+(?:\.\d+)?)$/.exec(dollarPrice);
  if (!match) {
    priceElement.textContent = 'قیمت تومانی برای این کالا قابل محاسبه نیست.';
    return;
  }
  const dollars = Number(match[2].replace(/,/g, ''));
  const format = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });

  async function refresh() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch('https://apiv2.nobitex.ir/v3/orderbook/USDTIRT', {
        signal: controller.signal, cache: 'no-store', credentials: 'omit'
      });
      if (!response.ok) throw new Error('Rate unavailable');
      const data = await response.json();
      const rial = Number(data.lastTradePrice);
      const updated = Number(data.lastUpdate);
      // نرخ قدیمی یا نامعتبر نباید به عنوان نرخ روز نمایش داده شود.
      if (data.status !== 'ok' || !Number.isFinite(rial) || rial <= 0 ||
          !Number.isFinite(updated) || updated > Date.now() + 60000 || Date.now() - updated > 600000) {
        throw new Error('Invalid or stale rate');
      }
      const toman = rial / 10;
      priceElement.textContent = 'تقریباً ' + (match[1] ? 'از ' : '') + format.format(dollars * toman) + ' تومان';
      const time = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', dateStyle: 'short', timeStyle: 'short' }).format(new Date(updated));
      rateElement.textContent = 'بر اساس آخرین معاملهٔ تتر نوبیتکس: ' + format.format(toman) + ' تومان؛ به‌روزرسانی ' + time + ' (تهران). بدون کارمزد و ارسال.';
    } catch (_) {
      priceElement.textContent = 'دریافت نرخ نوبیتکس ممکن نیست؛ قیمت تومانی موقتاً در دسترس نیست.';
      rateElement.textContent = '';
    } finally {
      clearTimeout(timeout);
    }
  }
  refresh();
  setInterval(refresh, 300000);
}
