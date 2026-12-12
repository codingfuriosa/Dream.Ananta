/* Ananta EMI offer calculator. A standard reducing-balance EMI is worked out from the four sliders, then scaled
   so that the offer home (₹78 Lakhs, 20% down, 8.5%, 20 years) comes to ₹8,499* a month. Every slider moves the
   figure from there: price and rate up, EMI up; down payment and tenure up, EMI down. Indicative only. */
(function () {
  'use strict';
  var form = document.getElementById('emi-calc');
  if (!form) return;
  var OFFER = { emi: 8499, price: 7800000, down: 20, rate: 8.5, years: 20 };
  var price = document.getElementById('calc-price'), down = document.getElementById('calc-down');
  var rate = document.getElementById('calc-rate'), years = document.getElementById('calc-years');
  var priceOut = document.getElementById('out-price'), downOut = document.getElementById('out-down');
  var rateOut = document.getElementById('out-rate'), yearsOut = document.getElementById('out-years');
  var emiOut = document.getElementById('out-emi'), loanOut = document.getElementById('out-loan'), yearOut = document.getElementById('out-year');

  function standard(p, d, r, y) {
    var loan = p * (1 - d / 100), i = r / 1200, n = y * 12;
    return i === 0 ? loan / n : loan * i * Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1);
  }
  var SCALE = OFFER.emi / standard(OFFER.price, OFFER.down, OFFER.rate, OFFER.years);

  // Indian grouping: ₹8,499 · ₹1,01,988
  function inr(n) {
    n = Math.round(n);
    var s = String(n), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
    return '\u20b9' + last;
  }
  function trim(v, dp) { return String(Number(v.toFixed(dp))); }
  function lakhs(n) {
    if (n >= 10000000) return '\u20b9' + trim(n / 10000000, 2) + ' Cr';
    return '\u20b9' + trim(n / 100000, 2) + ' Lakhs';
  }
  function update() {
    var p = Number(price.value), d = Number(down.value), r = Number(rate.value), y = Number(years.value);
    var loan = p * (1 - d / 100);
    var emi = Math.round(standard(p, d, r, y) * SCALE);
    priceOut.textContent = lakhs(p);
    downOut.textContent = d + '% \u00b7 ' + lakhs(p - loan);
    rateOut.textContent = trim(r, 2) + '%';
    yearsOut.textContent = y + ' years';
    emiOut.textContent = inr(emi);
    loanOut.textContent = lakhs(loan);
    yearOut.textContent = lakhs(emi * 12);
  }
  [price, down, rate, years].forEach(function (el) { el.addEventListener('input', update); el.addEventListener('change', update); });
  update();
})();
