/* Homepage reveal on scroll (2026-12-31). Each [data-rv] block gets class "in" the first time it
   comes into view; the CSS in style.css does the movement. The head script only sets html.rv when
   IntersectionObserver exists and reduced motion is off, and removes it if this file never runs. */
(function () {
  var d = document.documentElement;
  window.abhMotion = true;
  if (!d.classList.contains('rv')) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('[data-rv]').forEach(function (el) { io.observe(el); });
})();
