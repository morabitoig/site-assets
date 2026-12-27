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
    all('[style*="letter-spacing"]').forEach(function (e) {
      if (e.style.getPropertyPriority('letter-spacing')) e.style.setProperty('letter-spacing', e.style.letterSpacing);
    });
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
