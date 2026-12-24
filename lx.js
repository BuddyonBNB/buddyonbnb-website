/* Extra languages (ES / PT) layered over each page's EN/ZH switch */
(function () {
  var LANGS = { es: { b: 'ES', h: 'es' }, pt: { b: 'PT', h: 'pt-BR' } };
  var page = (location.pathname.match(/(story|proof|block)\.html/) || [])[1];
  var cache = {}, cur = null;
  var groups = document.querySelectorAll('.lang');
  if (!groups.length) return;
  groups.forEach(function (g) {
    Object.keys(LANGS).forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('data-lang', l); b.setAttribute('aria-pressed', 'false');
      b.className = 'lx-b'; b.textContent = LANGS[l].b;
      b.addEventListener('click', function (e) { e.stopImmediatePropagation(); use(l, true); }, true);
      g.appendChild(b);
    });
  });
  // EN / ZH clicks clear our state
  document.querySelectorAll('.lang button:not(.lx-b)').forEach(function (b) {
    b.addEventListener('click', function () { cur = null; });
  });
  function load(l) {
    if (cache[l]) return Promise.resolve(cache[l]);
    return fetch('i18n/' + l + '.json?v=3').then(function (r) { return r.json(); }).then(function (j) {
      var d = {}; for (var k in j._) d[k] = j._[k];
      if (page && j[page]) for (var k2 in j[page]) d[k2] = j[page][k2];
      return (cache[l] = d);
    });
  }
  function pressed(l) {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l));
    });
  }
  function use(l, save) {
    load(l).then(function (d) {
      var prev = null; try { prev = localStorage.getItem('buddy-lang'); } catch (e) {}
      var en = document.querySelector('.lang button[data-lang="en"]');
      if (en) en.click();          // reset page to English first
      cur = l;
      document.documentElement.lang = LANGS[l].h;
      document.querySelectorAll('[data-i18n]').forEach(function (n) {
        var k = n.getAttribute('data-i18n'); if (d[k] != null) n.innerHTML = d[k];
      });
      document.querySelectorAll('[data-i18n-alt]').forEach(function (n) {
        var k = n.getAttribute('data-i18n-alt'); if (d[k] != null) n.setAttribute('alt', d[k]);
      });
      pressed(l);
      try { if (save) localStorage.setItem('buddy-lang', l); else if (prev) localStorage.setItem('buddy-lang', prev); else localStorage.removeItem('buddy-lang'); } catch (e) {}
    }).catch(function () {});
  }
  var start = null;
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var saved = localStorage.getItem('buddy-lang');
    if (LANGS[q]) start = q;
    else if (q !== 'en' && q !== 'zh') {
      if (LANGS[saved]) start = saved;
      else if (!saved) { var nl = (navigator.language || '').slice(0, 2).toLowerCase(); if (LANGS[nl]) start = nl; }
    }
  } catch (e) {}
  if (start) use(start, false);
})();
