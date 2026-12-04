// Minimal behaviour for the exemplars. Rewrite inside the chosen framework.
(function () {
  var ruler = document.querySelector('.progress-ruler');
  var value = document.querySelector('.progress-ruler__value');
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
    ruler.style.setProperty('--progress', p);
    ruler.setAttribute('aria-valuenow', p);
    value.textContent = (p < 10 ? '0' : '') + p + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('.mobile-menu');
  toggle.addEventListener('click', function () {
    var open = toggle.classList.toggle('is-open');
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.mobile-menu__row[aria-expanded]').forEach(function (row) {
    row.addEventListener('click', function () {
      var open = row.classList.toggle('mobile-menu__row--expanded');
      row.setAttribute('aria-expanded', open);
    });
  });
})();
