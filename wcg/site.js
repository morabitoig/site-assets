if(window.__wcgInit){throw new Error('wcg: site.js loaded twice');}window.__wcgInit=1;document.documentElement.classList.add('wcg-js');
/* Webflow bridge: Webflow drops the hidden attribute, so markup carries data-hidden instead; links stand in for buttons */
document.querySelectorAll('[data-hidden]').forEach(e=>{e.hidden=true;e.removeAttribute('data-hidden')});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#"]');if(a)e.preventDefault()});
[['.team_search-input','Search news'],['.projects_search-input','Search projects']].forEach(([q,t])=>document.querySelectorAll(q).forEach(i=>{i.placeholder=t;i.setAttribute('aria-label',t)}));
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobile drawer
  const btn = $('#mbtn'), dr = $('#drawer'), scrim = $('#scrim'), x = $('#xbtn');
  let last = null;
  const open = () => { last = document.activeElement; dr.hidden = false; scrim.hidden = false; btn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; x.focus(); };
  const close = () => { dr.hidden = true; scrim.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; (last || btn).focus(); };
  btn && btn.addEventListener('click', open);
  x && x.addEventListener('click', close);
  scrim && scrim.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dr && !dr.hidden) close();
    if (e.key === 'Tab' && dr && !dr.hidden) {
      const f = $$('a,button,summary', dr).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Filters (projects, news)
  const grid = $('#pgrid');
  $$('.filt .chip').forEach(c => c.addEventListener('click', () => {
    $$('.filt .chip').forEach(o => { o.classList.toggle('on', o === c); o.setAttribute('aria-pressed', o === c); });
    const f = c.dataset.f;
    $$('[data-m]', grid).forEach(card => card.hidden = !(f === 'all' || card.dataset.m === f));
  }));

  // Mock forms: validate, then confirm without sending
  $$('form[data-mock]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const req = $$('[required]', form);
    let bad = null;
    req.forEach(el => { const ok = el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && el.checkValidity(); el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok && !bad) bad = el; });
    const okMsg = $('.ok', form), errMsg = $('.err', form);
    if (bad) { if (errMsg) errMsg.hidden = false; if (okMsg) okMsg.hidden = true; bad.focus(); return; }
    if (errMsg) errMsg.hidden = true;
    if (form.dataset.next) { location.href = form.dataset.next; return; }
    if (okMsg) okMsg.hidden = false;
    form.reset(); req.forEach(el => el.removeAttribute('aria-invalid'));
  }));

  // Cookie consent
  const K = 'wcg-consent';
  const read = () => { try { return JSON.parse(localStorage.getItem(K)); } catch (e) { return null; } };
  const save = v => { try { localStorage.setItem(K, JSON.stringify({ ...v, t: Date.now() })); } catch (e) {} };
  const bar = $('#cookie'), dlg = $('#cdlg'), an = $('#c-an'), mk = $('#c-mk');
  let state = read();
  if (!state && bar) bar.hidden = false;
  const done = v => { state = v; save(v); if (bar) bar.hidden = true; };
  $('#c-accept') && $('#c-accept').addEventListener('click', () => done({ analytics: true, marketing: true }));
  $('#c-reject') && $('#c-reject').addEventListener('click', () => done({ analytics: false, marketing: false }));
  $$('[data-cookie-settings]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    if (an) an.checked = !!(state && state.analytics);
    if (mk) mk.checked = !!(state && state.marketing);
    if (dlg && dlg.showModal) dlg.showModal();
  }));
  $('#d-save') && $('#d-save').addEventListener('click', () => done({ analytics: an.checked, marketing: mk.checked }));
  $('#d-reject') && $('#d-reject').addEventListener('click', () => done({ analytics: false, marketing: false }));
}
{
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // reading progress
  const bar = document.getElementById('prog');
  if (bar) { const up = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); bar.style.width = (p * 100).toFixed(1) + '%'; }; addEventListener('scroll', up, { passive: true }); up(); }
  // TOC highlight
  const links = $$('.atoc nav a');
  if (links.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-20% 0px -70% 0px' });
    $$('.abody h2[id]').forEach(h => io.observe(h));
  }
  // copy link
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => { try { navigator.clipboard.writeText(location.href).then(() => { b.textContent = 'Link copied'; }, () => { b.textContent = 'Copy failed'; }); } catch (e) { b.textContent = 'Copy failed'; } }));
  // news search + sidebar topic filter (layout B)
  const q = document.getElementById('nq'), grid = document.getElementById('pgrid');
  if (q && grid) q.addEventListener('input', () => { const v = q.value.toLowerCase(); $$('[data-m]', grid).forEach(r => r.hidden = !r.textContent.toLowerCase().includes(v)); });
  // multi-tag filter fix: data-m may hold several topics
  $$('.filt .chip').forEach(c => c.addEventListener('click', () => { const f = c.dataset.f; if (!grid) return; $$('[data-m]', grid).forEach(card => card.hidden = !(f === 'all' || card.dataset.m.split(' ').includes(f))); }));
}
{
  const g = document.getElementById('nxgrid');
  if (g) {
    const items = [...g.children], more = document.getElementById('nxmore'), empty = document.getElementById('nxempty'), q = document.getElementById('nxq');
    let f = 'all', expanded = false;
    const hasMore = items.some(i => i.hasAttribute('data-more'));
    const apply = () => {
      const v = ((q && q.value) || '').toLowerCase().trim(), filtering = f !== 'all' || !!v; let shown = 0;
      items.forEach(it => { const ok = (f === 'all' || it.dataset.t === f) && (!v || it.textContent.toLowerCase().includes(v)); it.hidden = !ok || (!filtering && !expanded && it.hasAttribute('data-more')); if (!it.hidden) shown++; });
      if (more) more.parentElement.hidden = filtering || expanded || !hasMore;
      if (empty) empty.hidden = shown > 0;
    };
    document.querySelectorAll('[data-nxf]').forEach(b => b.addEventListener('click', () => { f = b.dataset.nxf; document.querySelectorAll('[data-nxf]').forEach(o => { const on = o.dataset.nxf === f; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); }); apply(); }));
    if (q) q.addEventListener('input', apply);
    if (more) more.addEventListener('click', () => { expanded = true; apply(); });
    apply();
  }
  const tl = [...document.querySelectorAll('.ax-toc a')];
  if (tl.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) tl.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-15% 0px -70% 0px' });
    document.querySelectorAll('.ax-body [id]').forEach(h => io.observe(h));
  }
  document.querySelectorAll('[data-copylink]').forEach(b => b.addEventListener('click', () => { const ok = () => { b.classList.add('done'); b.setAttribute('aria-label', 'Link copied'); }; try { navigator.clipboard.writeText(location.href).then(ok, () => b.setAttribute('aria-label', 'Copy failed')); } catch (e) { b.setAttribute('aria-label', 'Copy failed'); } }));
}
{
  /* Newsroom CMS list: text search and "show more" (the old list plugin never paginated) */
  const grid = document.querySelector('.section-team .team_grid');
  if (grid) {
    const items = [...grid.children];
    const step = 12; let shown = step;
    const input = document.querySelector('.section-team .team_search-input');
    const form = input && input.closest('form');
    if (form) form.addEventListener('submit', e => e.preventDefault());
    const more = document.createElement('button'); more.type = 'button'; more.className = 'btn arr nr-more'; more.textContent = 'Show more news';
    grid.after(more);
    const none = document.createElement('p'); none.className = 'nr-none'; none.textContent = 'No articles match that search.'; none.hidden = true; grid.after(none);
    const apply = () => {
      const q = (input && input.value || '').trim().toLowerCase();
      let n = 0, match = 0;
      items.forEach(it => { const ok = !q || it.textContent.toLowerCase().includes(q); if (ok) match++; const vis = ok && n < shown; if (ok) n++; it.style.display = vis ? '' : 'none'; });
      more.hidden = match <= shown; none.hidden = match > 0;
    };
    more.addEventListener('click', () => { shown += step; apply(); });
    if (input) input.addEventListener('input', () => { shown = step; apply(); });
    apply();
  }
}
{
  /* CMS article template: build the table of contents and share links */
  const nav = document.querySelector('.ae-tocnav');
  if (nav) {
    const hs = [...document.querySelectorAll('.ae-body h2')];
    const used = new Set();
    hs.forEach(h => {
      let id = h.id || h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'section';
      while (used.has(id)) id += '-x';
      used.add(id); h.id = id;
      const a = document.createElement('a'); a.href = '#' + id; a.textContent = h.textContent; nav.appendChild(a);
    });
    if (!hs.length) { const t = nav.closest('.ae-toc'); if (t) t.hidden = true; }
  }
  const u = encodeURIComponent(location.href.split('#')[0]);
  const t = encodeURIComponent((document.querySelector('.af-hc h1') || document.querySelector('h1') || {}).textContent || document.title);
  const map = { li: 'https://www.linkedin.com/sharing/share-offsite/?url=' + u, x: 'https://x.com/intent/post?url=' + u + '&text=' + t, mail: 'mailto:?subject=' + t + '&body=' + u };
  document.querySelectorAll('[data-share]').forEach(a => { if (map[a.dataset.share]) a.href = map[a.dataset.share]; });
}
{
  const tr = document.getElementById('aetrack');
  if (tr) document.querySelectorAll('.ae-ar').forEach(b => b.addEventListener('click', () => { const c = tr.querySelector('.ae-card'); const step = c ? c.getBoundingClientRect().width + 24 : 300; tr.scrollBy({ left: step * Number(b.dataset.dir), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }));
  if (tr) tr.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); tr.scrollBy({ left: (ev.key === 'ArrowRight' ? 1 : -1) * 320, behavior: 'smooth' }); } });
  const tl = [...document.querySelectorAll('.ae-toc a')];
  if (tl.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) tl.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-15% 0px -70% 0px' });
    document.querySelectorAll('.ae-body [id]').forEach(h => io.observe(h));
  }
}
/* ===== interactions round: search, call, header, back to top, counters, reveal, smart form, shareable filters ===== */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hin = document.querySelector('.hin'), hbtn = document.querySelector('.hbtn');
  // site search + click to call
  if (hin && hbtn) {
    const sb = document.createElement('button'); sb.className = 'hsearch'; sb.type = 'button'; sb.setAttribute('aria-label', 'Search the site');
    sb.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="1.8"/></svg>';
    hin.insertBefore(sb, hbtn);
    const call = document.createElement('a'); call.className = 'hcall'; call.href = 'tel:5854400304'; call.setAttribute('aria-label', 'Call Westside at 585-440-0304');
    call.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.2 2.8l2.1 3.6-1.5 1.5a10 10 0 004.3 4.3l1.5-1.5 3.6 2.1-.9 2.9c-.2.6-.8 1-1.4.9C8.4 16 4 11.6 3.4 6.2c-.1-.6.3-1.2.9-1.4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    hin.insertBefore(call, document.getElementById('mbtn'));
    const dlg = document.createElement('div'); dlg.className = 'srch'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Search the site');
    dlg.innerHTML = '<div class="srch-in"><div class="srch-bar"><label for="srch-q" class="vh">Search</label><input id="srch-q" type="search" placeholder="Search services, markets, projects, and news" autocomplete="off"><button type="button" class="srch-x" aria-label="Close search">Close</button></div><p class="srch-hint">Try "data center", "preconstruction", or "housing".</p><ul class="srch-r" id="srch-r" aria-live="polite"></ul></div>';
    document.body.appendChild(dlg);
    let idx = null; const q = dlg.querySelector('#srch-q'), res = dlg.querySelector('#srch-r'), hint = dlg.querySelector('.srch-hint');
    const load = () => idx ? Promise.resolve(idx) : fetch('https://cdn.jsdelivr.net/gh/morabitoig/site-assets@main/wcg/search.json').then(r => r.json()).then(j => (idx = j)).catch(() => (idx = []));
    const run = () => { const v = q.value.trim().toLowerCase(); if (!v) { res.innerHTML = ''; hint.hidden = false; return; } hint.hidden = true;
      const words = v.split(/\s+/); const hits = (idx || []).map(p => { const hay = (p.t + ' ' + p.d + ' ' + p.k).toLowerCase(); let sc = 0; for (const w of words) { if (!hay.includes(w)) return null; sc += p.t.toLowerCase().includes(w) ? 3 : 1; } return [sc, p]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 8);
      res.innerHTML = hits.length ? hits.map(([, p]) => `<li><a href="${esc(p.u)}"${/^https?:/.test(p.u) ? ' target="_blank" rel="noopener"' : ''}><span>${esc(p.k)}</span><b>${esc(p.t)}</b>${p.d ? `<em>${esc(p.d)}</em>` : ''}</a></li>`).join('') : '<li class="srch-none">No results. Try another word.</li>'; };
    let last = null;
    const open = () => { last = document.activeElement; dlg.hidden = false; document.body.style.overflow = 'hidden'; load().then(run); setTimeout(() => q.focus(), 30); };
    const close = () => { dlg.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); };
    sb.addEventListener('click', open); dlg.querySelector('.srch-x').addEventListener('click', close);
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) close(); if (e.key === '/' && dlg.hidden && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); } });
    q.addEventListener('input', run);
  }
  // header shadow + back to top
  const hdr = document.querySelector('.hdr');
  const top = document.createElement('button'); top.className = 'totop'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); top.hidden = true;
  top.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 11l5-5 5 5M10 6v10" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  document.body.appendChild(top); top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  const onScroll = () => { const y = window.scrollY; if (hdr) hdr.classList.toggle('scrolled', y > 8); top.hidden = y < 1200; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // count-up figures (skips years)
  if (!reduce && 'IntersectionObserver' in window) {
    const nums = [...document.querySelectorAll('.fc b, .nr-num b')].filter(b => /^\d[\d,.]*\+?$/.test(b.textContent.trim()) && !/^(19|20)\d\d$/.test(b.textContent.trim()) && parseFloat(b.textContent) > 9);
    const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const el = en.target, txt = el.textContent.trim(), end = parseFloat(txt.replace(/,/g, '')), plus = txt.endsWith('+') ? '+' : ''; const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 900), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString() + plus; if (k < 1) requestAnimationFrame(step); else el.textContent = txt; }; requestAnimationFrame(step); }), { threshold: .6 });
    nums.forEach(n => io.observe(n));
  }
  // gentle reveal for content below the first screen
  if (!reduce && 'IntersectionObserver' in window) {
    const els = [...document.querySelectorAll('.sec .h2, .nx-card, .scard, .feat, .sv-list li, .step, .nr-num, .nd-row, .ae-card, .mk-card, .jb')].filter(el => el.getBoundingClientRect().top > innerHeight);
    els.forEach(el => el.classList.add('rv'));
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io2.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io2.observe(el));
  }
  // smart contact form: fields follow the inquiry type
  const sel = document.getElementById('c-type');
  if (sel) {
    const form = sel.closest('form'), msgL = form.querySelector('label[for="c-msg"]'), locF = form.querySelector('#c-loc') && form.querySelector('#c-loc').closest('.fld');
    const extra = document.createElement('div'); extra.className = 'fld full ct-extra'; extra.hidden = true; sel.closest('.fld').after(extra);
    const show = v => {
      let h = '', msg = 'Project details', loc = true;
      if (v === 'Start a project') h = '<div class="ct-two"><div><label for="c-time">Target start</label><select id="c-time"><option>Within 3 months</option><option>3 to 6 months</option><option>6 to 12 months</option><option>Still planning</option></select></div><div><label for="c-svc">Service</label><select id="c-svc"><option>General contracting</option><option>Preconstruction</option><option>Design-build</option><option>Development or build-to-suit</option><option>Not sure yet</option></select></div></div>';
      else if (v === 'Facility services request') { h = '<div class="ct-two"><div><label for="c-urg">How urgent is it?</label><select id="c-urg"><option>Routine, schedule it</option><option>This week</option><option>Urgent, today</option></select></div><div><label for="c-fac">Facility address</label><input id="c-fac" type="text" autocomplete="street-address"></div></div><p class="ct-note">For an emergency on site, call <a href="tel:5854400304">585-440-0304</a> as well.</p>'; msg = 'Describe the issue'; loc = false; }
      else if (v === 'Trade partner or vendor') { h = '<p class="ct-note ct-route">Trade partners and suppliers register through our vendor form so your trades, licensing, and insurance reach the right team. <a class="lnk arr" href="vendors.html">Go to Become a vendor</a></p>'; msg = 'Message'; loc = false; }
      else if (v === 'Careers') { h = '<p class="ct-note ct-route">See current openings and apply on our careers page. <a class="lnk arr" href="careers.html#jobs">View open roles</a></p>'; msg = 'Message'; loc = false; }
      else if (v === 'General question') { msg = 'Your question'; loc = false; }
      extra.innerHTML = h; extra.hidden = !h; if (msgL) msgL.firstChild.textContent = msg; if (locF) locF.hidden = !loc;
    };
    sel.addEventListener('change', () => show(sel.value)); show(sel.value);
  }
  // shareable newsroom filters: #topic in the address
  const tabs = [...document.querySelectorAll('[data-nxf]')];
  if (tabs.length) {
    tabs.forEach(b => b.addEventListener('click', () => { const f = b.dataset.nxf; try { history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f); } catch (e) {} }));
    const apply = () => { const h = location.hash.slice(1); const t = h && tabs.find(b => b.dataset.nxf === h); if (t) t.click(); };
    apply(); addEventListener('hashchange', apply);
  }
}
/* email address revealed on click, kept out of the page code for scrapers */
document.addEventListener('click', e => {
  const b = e.target.closest('.em-reveal'); if (!b) return;
  const addr = b.dataset.u.split('').reverse().join('') + '@' + b.dataset.d.split('').reverse().join('');
  const a = document.createElement('a'); a.href = 'mailto:' + addr; a.className = b.className.replace('em-reveal', 'em-shown');
  a.innerHTML = b.innerHTML; const t = a.querySelector('.em-txt'); if (t) t.textContent = addr; else a.append(' ' + addr);
  b.replaceWith(a); a.focus();
});
/* icon email links: open mail without the address in page code */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-em-u]'); if (!b) return; e.preventDefault();
  const r = s => s.split('').reverse().join(''); location.href = 'mailto:' + r(b.dataset.emU) + '@' + r(b.dataset.emD);
});
