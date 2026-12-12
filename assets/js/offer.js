/* Ananta EMI offer: the indicative home-loan calculator in the EMI section.
   It works out a standard reducing-balance EMI from the sliders, for comparison with the offer figure.
   Figures are illustrative only; the sales team shares the sanctioned payment plan. */
(function () {
  'use strict';
  var form = document.getElementById('emi-calc');
  if (!form) return;

  var price = document.getElementById('calc-price');
  var down = document.getElementById('calc-down');
  var rate = document.getElementById('calc-rate');
  var years = document.getElementById('calc-years');

  var priceOut = document.getElementById('out-price');
  var downOut = document.getElementById('out-down');
  var rateOut = document.getElementById('out-rate');
  var yearsOut = document.getElementById('out-years');
  var emiOut = document.getElementById('out-emi');
  var loanOut = document.getElementById('out-loan');
  var interestOut = document.getElementById('out-interest');

  // Indian grouping: ₹54,152 · ₹1,29,96,480
  function inr(n) {
    n = Math.round(n);
    var s = String(n), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
    return '₹' + last;
  }
  function trim(v, dp) { return String(Number(v.toFixed(dp))); }
  function lakhs(n) {
    if (n >= 10000000) return '₹' + trim(n / 10000000, 2) + ' Cr';
    return '₹' + trim(n / 100000, 2) + ' Lakhs';
  }

  function update() {
    var p = Number(price.value);
    var d = Number(down.value);
    var r = Number(rate.value);
    var y = Number(years.value);
    var loan = p * (1 - d / 100);
    var i = r / 1200;
    var n = y * 12;
    var emi = i === 0 ? loan / n : loan * i * Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1);

    priceOut.textContent = lakhs(p);
    downOut.textContent = d + '% · ' + lakhs(p - loan);
    rateOut.textContent = trim(r, 2) + '%';
    yearsOut.textContent = y + ' years';
    emiOut.textContent = inr(emi);
    loanOut.textContent = lakhs(loan);
    interestOut.textContent = lakhs(emi * n - loan);
  }

  [price, down, rate, years].forEach(function (el) {
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });
  update();
})();
