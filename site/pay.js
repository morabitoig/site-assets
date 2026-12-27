/* Payment page: the online button opens a popup until it has a real link, and the voucher prints on its own page */
(function () {
  var d = document;
  function ready() {
    /* The shared header band ends below the element with this class */
    var lead = d.querySelector('.pay-lead');
    if (lead) lead.classList.add('ld-meta');
    /* Until the button has a real web address, it opens the popup */
    var pop = d.querySelector('dialog.pay-pop');
    [].forEach.call(d.querySelectorAll('[data-pay-online]'), function (a) {
      if (/^https?:/.test((a.getAttribute('href') || '').trim())) {
        a.target = '_blank';
        a.rel = 'noopener';
        if (!/new tab/.test(a.getAttribute('aria-label') || '')) a.setAttribute('aria-label', a.textContent.trim() + ', opens in a new tab');
        return;
      }
      if (!pop || !pop.showModal) return;
      var b = d.createElement('button');
      b.type = 'button';
      b.className = a.className;
      b.textContent = a.textContent;
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function () { pop.showModal(); });
      a.parentNode.replaceChild(b, a);
    });
    if (pop) pop.addEventListener('click', function (e) {
      if (e.target === pop || e.target.closest('[data-pop-close]')) pop.close();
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
