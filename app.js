/* الساعة 13 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
    });
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.done) return;
        img.dataset.done = '1';
        img.src = img.dataset.fallback;
      });
    });
    var bar = document.getElementById('filters');
    if (bar) {
      var cards = document.querySelectorAll('#episodes .work-card');
      var empty = document.getElementById('empty');
      bar.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          var cat = b.dataset.cat, shown = 0;
          bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          cards.forEach(function (c) {
            var ok = cat === 'all' || c.dataset.cat === cat;
            c.style.display = ok ? '' : 'none';
            if (ok) shown++;
          });
          if (empty) empty.style.display = shown ? 'none' : 'block';
        });
      });
    }
  });
})();
