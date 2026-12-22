/* Changing page without reloading it: the menu and the sidebar are never touched,
   only the content next to the sidebar is replaced.
   If anything goes wrong, the browser simply opens the page the usual way. */
(function () {
  'use strict';

  var main = document.getElementById('main');
  if (!main || !main.querySelector('.sidebar') || !window.fetch || !window.DOMParser || !history.pushState) return;

  var pages = {};        // pages already fetched, by address
  var latest = 0;        // number of the last navigation, so that a slow one cannot overwrite it
  var current = location.pathname;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // The four pages (and other pages of the site) have addresses ending in "/"; files such as PDFs do not.
  function isPage(url) {
    return url.origin === location.origin && /\/$/.test(url.pathname) && !url.search;
  }

  function content(root) {
    return Array.prototype.filter.call(root.children, function (el) { return !el.classList.contains('sidebar'); });
  }

  // Load the banner in advance, in the version (light or dark) on display.
  function loadBanner(root) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var img = root.querySelector('.page-banner img[src*="' + (dark ? '-dark' : '-light') + '"]');
    if (!img) return Promise.resolve();
    var copy = new Image();
    copy.src = img.getAttribute('src');
    return copy.decode ? copy.decode().catch(function () {}) : Promise.resolve();
  }

  function getPage(path) {
    if (!pages[path]) {
      pages[path] = fetch(path).then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.text();
      }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var newMain = doc.getElementById('main');
        if (!newMain || !newMain.querySelector('.sidebar')) throw new Error('different layout');
        return doc;
      });
      pages[path].catch(function () { delete pages[path]; });
    }
    return pages[path];
  }

  function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }

  function updateMenu(path) {
    document.querySelectorAll('#site-nav .masthead__menu-item:not(.masthead__menu-item--lg)').forEach(function (item) {
      var link = item.querySelector('a');
      if (link) item.classList.toggle('selected', new URL(link.href).pathname === path);
    });
    // Close the drop-down menu used on phones.
    document.querySelector('#site-nav .hidden-links').classList.add('hidden');
    document.querySelector('#site-nav .greedy-nav__toggle').classList.remove('close');
  }

  function updateHead(doc) {
    document.title = doc.title;
    ['link[rel="canonical"]', 'meta[name="description"]'].forEach(function (selector) {
      var before = document.head.querySelector(selector);
      var after = doc.head.querySelector(selector);
      if (before && after) before.replaceWith(document.importNode(after, true));
    });
  }

  function show(url, scroll, addToHistory) {
    var turn = ++latest;
    return getPage(url.pathname).then(function (doc) {
      return Promise.race([loadBanner(doc), wait(400)]).then(function () { return doc; });
    }).then(function (doc) {
      if (turn !== latest) return;
      if (addToHistory) {
        history.replaceState({ y: window.scrollY }, '');
        history.pushState({ y: 0 }, '', url.href);
      }
      current = url.pathname;
      content(main).forEach(function (el) { el.remove(); });
      var added = content(doc.getElementById('main')).map(function (el) {
        return main.appendChild(document.importNode(el, true));
      });
      updateHead(doc);
      updateMenu(url.pathname);

      var target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target && scroll === null) target.scrollIntoView();
      else window.scrollTo({ top: scroll || 0, behavior: 'instant' });

      added.forEach(function (el) {
        if (el.animate && !reducedMotion.matches) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
      });
      // Tell screen readers and the keyboard where the new content starts.
      if (added[0]) { added[0].tabIndex = -1; added[0].style.outline = 'none'; added[0].focus({ preventScroll: true }); }
      if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise(added);
    }).catch(function () {
      if (turn === latest) location.assign(url.href);
    });
  }

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    var url = new URL(link.href);
    if (!isPage(url)) return;
    if (url.pathname === current) {
      if (url.hash) return;                       // a link inside the page
      event.preventDefault();
      latest++;                                   // cancel a page still on its way
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    event.preventDefault();
    show(url, null, true);
  });

  // Back and forward buttons.
  history.scrollRestoration = 'manual';
  if (history.state && history.state.y) window.scrollTo(0, history.state.y);   // after a reload
  window.addEventListener('pagehide', function () { history.replaceState({ y: window.scrollY }, ''); });
  window.addEventListener('popstate', function (event) {
    var y = event.state ? event.state.y : null;
    if (location.pathname === current) {
      latest++;
      if (y !== null) window.scrollTo(0, y);
      return;
    }
    show(new URL(location.href), y, false);
  });

  // Once this page is ready, fetch the other pages of the menu so that they open at once.
  window.addEventListener('load', function () {
    setTimeout(function () {
      document.querySelectorAll('#site-nav a[href]').forEach(function (link) {
        var url = new URL(link.href);
        if (isPage(url)) getPage(url.pathname).then(loadBanner).catch(function () {});
      });
    }, 300);
  });
})();
