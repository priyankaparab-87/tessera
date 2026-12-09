(function () {
  var root = document.documentElement;
  var ctls = document.querySelectorAll('[data-theme-ctl]');

  function current() {
    return { theme: root.getAttribute('data-theme'), accent: root.getAttribute('data-accent'), font: root.getAttribute('data-font') };
  }
  function broadcast() {
    var t = current();
    document.querySelectorAll('iframe').forEach(function (f) {
      try { f.contentWindow.postMessage({ tesseraTheme: t }, location.origin); } catch (e) {}
    });
  }
  function sync() {
    var t = current();
    ctls.forEach(function (s) { s.value = t[s.getAttribute('data-theme-ctl')]; });
  }
  ctls.forEach(function (s) {
    s.addEventListener('change', function () {
      var k = s.getAttribute('data-theme-ctl');
      root.setAttribute('data-' + k, s.value);
      try {
        if (k === 'theme') localStorage.setItem('tessera-docs:mode', s.value);
        else {
          var cur = JSON.parse(localStorage.getItem('tessera:theme') || '{}') || {};
          cur[k] = s.value;
          localStorage.setItem('tessera:theme', JSON.stringify(cur));
        }
      } catch (e) {}
      broadcast();
    });
  });
  // The Themes preview changes accent and typeface through Tessera.setTheme, which writes storage.
  window.addEventListener('storage', function (e) {
    if (e.key !== 'tessera:theme') return;
    try {
      var t = JSON.parse(e.newValue || '{}') || {};
      if (t.accent) root.setAttribute('data-accent', t.accent);
      if (t.font) root.setAttribute('data-font', t.font);
      sync();
      broadcast();
    } catch (x) {}
  });
  document.querySelectorAll('iframe').forEach(function (f) { f.addEventListener('load', broadcast); });
  sync();

  var btn = document.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('[data-origin]').forEach(function (el) { el.textContent = location.origin; });

  /* Sidebar search: filters component links by name, group and summary. "/" focuses, Enter opens the first match, Esc clears. */
  var q = document.getElementById('side-q');
  if (q) {
    var side = document.querySelector('.side');
    var groups = Array.prototype.slice.call(side.querySelectorAll('.side-group'));
    var status = document.getElementById('side-q-status');
    var labels = new Map();
    side.querySelectorAll('a').forEach(function (a) { labels.set(a, a.textContent); });
    function norm(s) { return s.toLowerCase().replace(/[\s_-]+/g, ''); }
    function filter() {
      var raw = q.value.trim(), term = raw.toLowerCase(), first = null, best = 9, n = 0;
      groups.forEach(function (g) {
        var any = false;
        g.querySelectorAll('a').forEach(function (a) {
          var name = labels.get(a), k = a.getAttribute('data-k');
          var hit = !term || (k ? (k.indexOf(term) >= 0 || norm(name).indexOf(norm(term)) >= 0) : name.toLowerCase().indexOf(term) >= 0);
          a.hidden = !hit;
          var i = term ? name.toLowerCase().indexOf(term) : -1;
          if (i >= 0) { a.innerHTML = ''; a.append(name.slice(0, i)); var m = document.createElement('mark'); m.textContent = name.slice(i, i + term.length); a.append(m, name.slice(i + term.length)); }
          else a.textContent = name;
          if (hit) { any = true; var sc = !term ? 3 : name.toLowerCase().indexOf(term) === 0 ? 0 : i >= 0 ? 1 : 2; if (!k) sc += 0.5; if (k) n++; if (term && (!first || sc < best)) { first = a; best = sc; } }
        });
        g.hidden = !any;
      });
      status.textContent = term ? (n ? n + (n === 1 ? ' component' : ' components') : 'No components match “' + raw + '”') : '';
      return first;
    }
    q.addEventListener('input', filter);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var f = filter(); if (f) location.href = f.href; }
      else if (e.key === 'Escape') { if (q.value) { q.value = ''; filter(); } else q.blur(); }
      else if (e.key === 'ArrowDown') { var a = side.querySelector('a:not([hidden])'); if (a) { e.preventDefault(); a.focus(); } }
    });
    document.addEventListener('keydown', function (e) {
      var t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (getComputedStyle(document.getElementById('side')).display === 'none') { var b = document.querySelector('.menu-btn'); if (b) b.click(); }
        q.focus(); q.select();
      }
    });
  }

  /* Examples: frames size to their content; Show code and Copy. */
  function fit(f) {
    try {
      var d = f.contentDocument; if (!d || !d.body) return;
      var set = function () { var r = d.getElementById('root') || d.body; f.style.height = Math.ceil(r.getBoundingClientRect().height) + 'px'; };
      set();
      if (window.ResizeObserver) new ResizeObserver(set).observe(d.body);
    } catch (e) {}
  }
  document.querySelectorAll('iframe[data-autoheight]').forEach(function (f) {
    f.addEventListener('load', function () { fit(f); });
    if (f.contentDocument && f.contentDocument.readyState === 'complete') fit(f);
  });
  document.querySelectorAll('[data-ex-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var pre = b.closest('.ex-stage').querySelector('.ex-code');
      var open = pre.hidden; pre.hidden = !open;
      b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Hide code' : 'Show code';
    });
  });
  document.querySelectorAll('[data-ex-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var code = b.closest('.ex-stage').querySelector('.ex-code code').textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(function () {
        b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      }, function () {});
    });
  });
})();

/* Highlight the section in view in the "On this page" rail */
(function () {
  var nav = document.querySelector('.with-rail > .onpage');
  if (!nav || !('IntersectionObserver' in window)) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
  function update() {
    var y = window.innerHeight * 0.3, cur = targets[0];
    targets.forEach(function (t) { if (t.getBoundingClientRect().top <= y) cur = t; });
    links.forEach(function (a) { a.classList.toggle('is-active', cur && a.getAttribute('href') === '#' + cur.id); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* Keep the sidebar where it was between pages, and keep the current page in view */
(function () {
  var side = document.querySelector('.side-wrap');
  if (!side) return;
  var KEY = 'tessera-side-scroll';
  var saved = null;
  try { saved = sessionStorage.getItem(KEY); } catch (e) {}
  if (saved != null) side.scrollTop = +saved;
  var cur = side.querySelector('a[aria-current="page"]');
  if (cur) {
    var s = side.getBoundingClientRect(), c = cur.getBoundingClientRect(), pad = 64;
    if (c.top < s.top + pad || c.bottom > s.bottom - 16) side.scrollTop += c.top - s.top - s.height / 3;
  }
  function save() { try { sessionStorage.setItem(KEY, String(side.scrollTop)); } catch (e) {} }
  side.addEventListener('scroll', save, { passive: true });
  window.addEventListener('pagehide', save);
})();
