
  (function () {
    function init() {
      var nav = document.querySelector('[data-navbar]');
      if (!nav || nav.hasAttribute('data-ready')) return;
      var mq = window.matchMedia('(max-width: 991px)');
      var hasHero = !!document.querySelector('[data-navbar-transparent]');
      var menus = [].slice.call(nav.querySelectorAll('[data-menu]'));
      var triggers = [].slice.call(nav.querySelectorAll('[data-menu-target]'));
      var burger = nav.querySelector('[data-burger]');
      var searchBtn = nav.querySelector('[data-search-toggle]');
      /* Native Webflow Search: same placeholder as the original embed form */
      [].slice.call(nav.querySelectorAll('.navbar_search-input')).forEach(function (si) {
        si.setAttribute('placeholder', 'Search');
      });
      /* On phones each dropdown opens in place, inside its own row. On laptops it is a panel under the bar. */
      function place() {
        triggers.forEach(function (t) {
          var m = nav.querySelector('[data-menu="' + t.getAttribute('data-menu-target') + '"]');
          var row = t.closest('.navbar_item');
          if (!m || !row) return;
          if (mq.matches) {
            if (m.parentNode !== row) row.appendChild(m);
          } else if (m.parentNode !== nav) {
            nav.appendChild(m);
          }
        });
      }
      var current = null,
        lastY = window.pageYOffset;
      function busy() {
        return !!current || nav.classList.contains('is-menu-open') || nav.classList.contains('is-search-open');
      }
      function update() {
        var y = window.pageYOffset;
        nav.classList.toggle('is-transparent', hasHero && y <= 0 && !busy());
        if (!busy()) {
          if (y > lastY && y > nav.offsetHeight) {
            nav.classList.add('is-hidden');
          } else if (y < lastY) {
            nav.classList.remove('is-hidden');
          }
        }
        lastY = y;
      }
      function closeMenus() {
        menus.forEach(function (m) {
          m.classList.remove('is-open');
        });
        triggers.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-expanded', 'false');
        });
        current = null;
        nav.classList.remove('is-panel-open');
        update();
      }
      function openMenu(id) {
        closeMenus();
        var m = nav.querySelector('[data-menu="' + id + '"]');
        if (!m) return;
        nav.classList.remove('is-search-open');
        m.classList.add('is-open');
        current = id;
        nav.classList.add('is-panel-open');
        nav.classList.remove('is-hidden');
        triggers.forEach(function (t) {
          if (t.getAttribute('data-menu-target') === id) {
            t.classList.add('is-active');
            t.setAttribute('aria-expanded', 'true');
            if (mq.matches) {
              setTimeout(function () {
                var p = nav.querySelector('[data-navbar-panel]');
                var d = t.getBoundingClientRect().top - p.getBoundingClientRect().top;
                if (d < 0) p.scrollTop += d;
              }, 20);
            }
          }
        });
        update();
      }
      triggers.forEach(function (t) {
        t.addEventListener('click', function (e) {
          e.preventDefault();
          var id = t.getAttribute('data-menu-target');
          if (current === id) {
            closeMenus();
          } else {
            openMenu(id);
          }
        });
      });
      triggers.forEach(function (t) {
        t.setAttribute('role', 'button');
        t.addEventListener('keydown', function (e) {
          if (e.key === ' ') {
            e.preventDefault();
            t.click();
          }
        });
      });
      /* Keyboard: Tab goes from the open item into its panel, and out of the panel to the next item */
      nav.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab' || !current || mq.matches) return;
        var t = nav.querySelector('[data-menu-target="' + current + '"]');
        var links = nav.querySelectorAll('[data-menu="' + current + '"] a');
        var on = document.activeElement;
        if (!t || !links.length) return;
        if (on === t && !e.shiftKey) {
          e.preventDefault();
          links[0].focus();
        } else if (on === links[0] && e.shiftKey) {
          e.preventDefault();
          t.focus();
        } else if (on === links[links.length - 1] && !e.shiftKey) {
          e.preventDefault();
          var bar = [].slice.call(nav.querySelectorAll('.navbar_link, [data-search-toggle]'));
          closeMenus();
          (bar[bar.indexOf(t) + 1] || t).focus();
        }
      });
      /* A link to a section of the page already open: close the menu so the section shows */
      nav.addEventListener('click', function (e) {
        var a = e.target.closest('[data-menu] a[href*="#"]');
        if (a && a.pathname === location.pathname) {
          if (nav.classList.contains('is-menu-open')) setMobile(false);
          else closeMenus();
        }
      });
      function setMobile(open) {
        nav.classList.toggle('is-menu-open', open);
        if (burger) {
          burger.setAttribute('aria-expanded', open ? 'true' : 'false');
          burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }
        document.documentElement.style.overflow = open ? 'hidden' : '';
        if (!open) {
          closeMenus();
        }
        update();
      }
      if (burger) {
        burger.addEventListener('click', function (e) {
          e.preventDefault();
          setMobile(!nav.classList.contains('is-menu-open'));
        });
      }
      if (searchBtn) {
        searchBtn.addEventListener('click', function (e) {
          e.preventDefault();
          closeMenus();
          var o = !nav.classList.contains('is-search-open');
          nav.classList.toggle('is-search-open', o);
          searchBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
          if (o) {
            var i = nav.querySelector('[data-search-panel] input[type=search], [data-search-panel] .navbar_search-input, [data-search-panel] input');
            if (i) {
              setTimeout(function () {
                i.focus();
              }, 50);
            }
          }
          update();
        });
      }
      document.addEventListener('click', function (e) {
        if (nav.contains(e.target)) return;
        if (current && !mq.matches) {
          closeMenus();
        }
        if (nav.classList.contains('is-search-open')) {
          nav.classList.remove('is-search-open');
          if (searchBtn) {
            searchBtn.setAttribute('aria-expanded', 'false');
          }
          update();
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var from = current && nav.querySelector('[data-menu="' + current + '"]');
        if (from && from.contains(document.activeElement)) nav.querySelector('[data-menu-target="' + current + '"]').focus();
        closeMenus();
        nav.classList.remove('is-search-open');
        if (nav.classList.contains('is-menu-open')) {
          setMobile(false);
        }
      });
      var onMq = function () {
        place();
        setMobile(false);
        nav.classList.remove('is-search-open');
      };
      if (mq.addEventListener) {
        mq.addEventListener('change', onMq);
      } else {
        mq.addListener(onMq);
      }
      window.addEventListener('scroll', update, { passive: true });
      place();
      nav.setAttribute('data-ready', '');
      update();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
