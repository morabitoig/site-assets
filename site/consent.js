/* MIG consent. Nothing optional is stored or sent until the visitor accepts. */
(function () {
  var K = 'mig_consent', w = window, d = document, YEAR = 31536e6;
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var save = Storage.prototype.setItem;
  function write(k, v) { try { save.call(localStorage, k, v); } catch (e) {} }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
  var gpc = !!navigator.globalPrivacyControl;
  /* Ask again after 12 months */
  var at = Date.parse(read(K + '_at') || '');
  if (read(K) && at && Date.now() - at > YEAR) { drop(K); drop(K + '_at'); }
  if (gpc && !read(K)) { write(K, 'rejected'); write(K + '_at', new Date().toISOString()); write(K + '_by', 'gpc'); }

  function analytics(ok) {
    function go() {
      try {
        w.wf && w.wf.ready && w.wf.ready(function () {
          if (ok) w.wf.allowUserTracking && w.wf.allowUserTracking({ activate: true });
          else w.wf.denyUserTracking && w.wf.denyUserTracking();
        });
      } catch (e) {}
    }
    go();
  }
  function wipe() {
    [w.localStorage, w.sessionStorage].forEach(function (s) {
      try { Object.keys(s).forEach(function (k) { if (/^intellimize/.test(k)) s.removeItem(k); }); } catch (e) {}
    });
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!n) return;
      var h = location.hostname.split('.'), x = '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      d.cookie = n + x;
      while (h.length > 1) { d.cookie = n + x + ';domain=.' + h.join('.'); h.shift(); }
    });
  }
  function run() {
    [].forEach.call(d.querySelectorAll('script[type="text/plain"][data-consent]'), function (s) {
      var n = d.createElement('script');
      [].forEach.call(s.attributes, function (a) { if (a.name !== 'type' && a.name !== 'data-consent') n.setAttribute(a.name, a.value); });
      n.text = s.text;
      s.parentNode.replaceChild(n, s);
    });
  }
  function set(v) {
    write(K, v); write(K + '_at', new Date().toISOString()); write(K + '_by', 'visitor');
    if (v === 'accepted') { analytics(true); run(); } else { analytics(false); wipe(); }
    w.dispatchEvent(new CustomEvent('mig-consent', { detail: v }));
  }

  var box, back;
  function close() { if (!box) return; box.remove(); box = null; if (back) { back.focus(); back = null; } }
  function show(from) {
    if (box) { box.querySelector('button').focus(); return; }
    var v = read(K), t = Date.parse(read(K + '_at') || ''), note = '';
    if (gpc && read(K + '_by') === 'gpc') note = 'Opt-out request honored. Your browser sends a Global Privacy Control signal, so optional cookies are off.';
    else if (v) note = 'Your choice now: ' + (v === 'accepted' ? 'accepted' : 'rejected') + (t ? ', ' + new Date(t).toLocaleDateString('en-US') : '') + '.';
    box = d.createElement('div');
    box.id = 'mig-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'mig-cc-t');
    box.innerHTML =
      '<h2 id="mig-cc-t">Your cookie choices</h2>' +
      '<p>This site needs a few cookies to work. If you accept, we also use Webflow Analyze to count visits and see which pages are read. You can change your choice at any time under Cookie settings at the bottom of every page. See our <a href="/cookies">cookie notice</a>.</p>' +
      (note ? '<p class="cc-now">' + note + '</p>' : '') +
      '<div><button type="button" data-v="rejected">Reject</button><button type="button" data-v="accepted">Accept</button></div>';
    box.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-v');
      if (c) { set(c); close(); }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && read(K)) close(); });
    d.body.insertBefore(box, d.body.firstChild);
    if (from) { back = from; box.querySelector('button').focus(); }
  }
  function link() {
    [].forEach.call(d.querySelectorAll('.footer_legal-list'), function (l) {
      if (l.querySelector('[data-cc]')) return;
      var li = d.createElement('li');
      li.className = 'footer_legal-item';
      li.innerHTML = '<button type="button" class="footer_legal-link" data-cc>Cookie settings</button>';
      li.firstChild.addEventListener('click', function (e) { show(e.currentTarget); });
      l.appendChild(li);
    });
  }
  function init() { link(); if (!read(K)) show(); if (read(K) === 'accepted') run(); }
  w.MIGConsent = { get: function () { return read(K); }, set: set, open: function () { show(); } };
  w.addEventListener('mig-consent-open', function () { show(); });
  analytics(read(K) === 'accepted');
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
