/* Ananta EMI offer: the EMI under the offer follows the home price in proportion,
   from ₹8,499* a month on a ₹78 Lakhs* 3 BHK. Indicative only; the sanctioned payment plan prevails. */
(function () {
  'use strict';
  var form = document.getElementById('emi-calc');
  if (!form) return;
  var RATE = 8499 / 7800000; // offer EMI per rupee of home price, per month
  var price = document.getElementById('calc-price');
  var priceOut = document.getElementById('out-price');
  var emiOut = document.getElementById('out-emi');
  var loanOut = document.getElementById('out-loan');
  var yearOut = document.getElementById('out-year');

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
    var p = Number(price.value);
    var emi = Math.round(p * RATE);
    priceOut.textContent = lakhs(p);
    emiOut.textContent = inr(emi);
    loanOut.textContent = lakhs(p);
    yearOut.textContent = lakhs(emi * 12);
  }
  price.addEventListener('input', update);
  price.addEventListener('change', update);
  update();
})();
