/* Payment page: the online button shows "Coming soon" until it has a real link, and the voucher prints on its own page */
(function () {
  var d = document;
  function ready() {
    /* The shared header band ends below the element with this class */
    var lead = d.querySelector('.pay-lead');
    if (lead) lead.classList.add('ld-meta');
    [].forEach.call(d.querySelectorAll('[data-pay-online]'), function (a) {
      var h = (a.getAttribute('href') || '').trim();
      if (!h || h === '#') {
        var s = d.createElement('span');
        s.className = a.className + ' is-soon';
        s.textContent = 'Coming soon';
        a.parentNode.replaceChild(s, a);
      } else {
        a.target = '_blank';
        a.rel = 'noopener';
        if (!/new tab/.test(a.getAttribute('aria-label') || '')) a.setAttribute('aria-label', a.textContent.trim() + ', opens in a new tab');
      }
    });
    var f = d.querySelector('form.vch');
    if (!f) return;
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    function print(blank) {
      var old = d.querySelector('.vch-sheet');
      if (old) old.remove();
      var box = d.createElement('div');
      box.className = 'vch-sheet';
      box.setAttribute('aria-hidden', 'true');
      var c = f.cloneNode(true);
      var a = f.querySelectorAll('input'), b = c.querySelectorAll('input');
      [].forEach.call(a, function (x, i) {
        b[i].removeAttribute('id');
        if (x.type === 'checkbox') { if (!blank && x.checked) b[i].setAttribute('checked', ''); b[i].checked = !blank && x.checked; }
        else { b[i].value = blank ? '' : x.value; b[i].setAttribute('value', blank ? '' : x.value); }
      });
      box.appendChild(c);
      d.body.appendChild(box);
      d.documentElement.classList.add('vch-print');
      var img = box.querySelector('img');
      function go() { window.print(); }
      if (img && !img.complete) { img.onload = img.onerror = go; } else go();
    }
    addEventListener('afterprint', function () {
      d.documentElement.classList.remove('vch-print');
      var s = d.querySelector('.vch-sheet');
      if (s) s.remove();
    });
    f.querySelector('[data-vch="print"]').addEventListener('click', function () { print(false); });
    f.querySelector('[data-vch="blank"]').addEventListener('click', function () { print(true); });
    window.MIGVoucher = print;
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
})();
