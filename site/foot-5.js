/* Accessibility fixes for markup that Webflow or the slider library writes */
(function () {
  var d = document;
  function all(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function fix() {
    var m = d.querySelector('main') || d.querySelector('.page-main');
    if (m) {
      if (m.tagName !== 'MAIN') m.setAttribute('role', 'main');
      if (!d.getElementById('main')) m.id = m.id || 'main';
      m.setAttribute('tabindex', '-1');
      var k = d.querySelector('.mig-skip');
      if (k) k.setAttribute('href', '#' + m.id);
    }
    all('[role="tablist"] > li').forEach(function (li) { li.setAttribute('role', 'presentation'); li.removeAttribute('tabindex'); });
    all('.swiper-wrapper[role="list"], [id^="swiper-wrapper"][role="list"]').forEach(function (e) { e.removeAttribute('role'); });
    all('div.breadcrumb_component[aria-label]').forEach(function (e) { e.setAttribute('role', 'navigation'); });
    /* Readers who set their own text spacing must be able to override ours */
    all('[style*="letter-spacing"],[style*="line-height"]').forEach(function (e) {
      ['letter-spacing', 'line-height'].forEach(function (k) {
        if (!e.style.getPropertyPriority(k)) return;
        e.style.setProperty(k, e.style.getPropertyValue(k));
      });
    });
    /* One heading size inside the notices */
    all('.ld-doc h2').forEach(function (e) {
      e.style.setProperty('font-size', innerWidth < 768 ? '26px' : '32px', 'important');
      e.style.setProperty('line-height', '1.15');
      e.style.setProperty('letter-spacing', '-.01em');
    });
    /* About us: section headings match, card headings stay smaller */
    [['.ab-how_title', 32, 32], ['.ab-card_title', 26, 23]].forEach(function (x) {
      all(x[0]).forEach(function (e) { e.style.setProperty('font-size', (innerWidth < 992 ? x[2] : x[1]) + 'px', 'important'); e.style.setProperty('line-height', '1.2'); });
    });
    all('.ld-table').forEach(function (e, i) {
      if (e.scrollWidth <= e.clientWidth + 1) return;
      e.setAttribute('tabindex', '0');
      e.setAttribute('role', 'region');
      e.setAttribute('aria-label', 'Table ' + (i + 1) + ', scrolls sideways');
    });
    if (/^\/(accessibility|privacy|cookies|legal)(\/|$)/.test(location.pathname)) all('.mig-endcta').forEach(function (e) { e.remove(); });
    all('main *, .page-main *').forEach(function (e) {
      if (!e.firstChild || e.closest('svg')) return;
      if (![].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); })) return;
      if (getComputedStyle(e).color === 'rgb(176, 141, 87)') e.classList.add('mig-gold-text');
    });
  }
  /* A film that plays by itself for more than five seconds needs a way to stop it */
  function film() {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    all('video[autoplay]').forEach(function (v) {
      if (v._mig) return;
      v._mig = 1;
      var b = d.createElement('button');
      b.type = 'button';
      b.className = 'mig-pause';
      function draw() {
        var p = v.paused;
        b.setAttribute('aria-label', p ? 'Play the background film' : 'Pause the background film');
        b.innerHTML = p
          ? '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" fill="currentColor"/></svg>';
      }
      var held = false;
      b.addEventListener('click', function () { held = !v.paused; if (held) v.pause(); else v.play(); });
      v.addEventListener('play', function () { if (held) v.pause(); draw(); });
      v.addEventListener('pause', draw);
      if (calm) { held = true; v.pause(); }
      draw();
      var host = v.closest('section, header') || v.parentNode;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.appendChild(b);
    });
  }
  function go() { fix(); film(); }
  if (d.readyState === 'complete') setTimeout(go, 50);
  else addEventListener('load', function () { setTimeout(go, 50); setTimeout(fix, 1500); });
})();
