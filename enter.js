/* Появление UI прототипа: лёгкий каскад при входе */
(function () {
  if (!document.body.classList.contains('proto-enter')) document.body.classList.add('proto-enter');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = ['.nav', '.top', '.actions', '.balance', '.forecast', '.offers', '.deals', '.feed'];
  var els = targets.map(function (s) { return document.querySelector(s); }).filter(Boolean);
  if (reduce) { els.forEach(function (e) { e.style.opacity = 1; }); return; }
  els.forEach(function (el, i) {
    el.style.opacity = 0;
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 420ms cubic-bezier(.22,.8,.24,1), transform 420ms cubic-bezier(.22,.8,.24,1)';
    el.style.transitionDelay = (i * 55) + 'ms';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.style.opacity = 1; el.style.transform = 'none'; });
    });
  });
})();
