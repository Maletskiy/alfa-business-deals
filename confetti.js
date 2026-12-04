/* Конфетти на финальном экране */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var canvas = document.getElementById('confetti');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, parts = [];
  var colors = ['#EF3124', '#6D3BEF', '#FFD166', '#FFFFFF', '#4CC38A', '#FF8C82'];
  function size() {
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
  }
  size();
  addEventListener('resize', size);
  for (var i = 0; i < 140; i++) {
    parts.push({
      x: Math.random() * W, y: -Math.random() * H * 0.6,
      w: (5 + Math.random() * 6) * dpr, h: (8 + Math.random() * 8) * dpr,
      vx: (-0.6 + Math.random() * 1.2) * dpr, vy: (1.4 + Math.random() * 2.6) * dpr,
      a: Math.random() * Math.PI, va: (-0.06 + Math.random() * 0.12),
      c: colors[(Math.random() * colors.length) | 0]
    });
  }
  var start = performance.now();
  function tick(t) {
    var el = t - start;
    ctx.clearRect(0, 0, W, H);
    var fade = el > 4200 ? Math.max(0, 1 - (el - 4200) / 1600) : 1;
    ctx.globalAlpha = fade;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.a += p.va;
      if (p.y > H + 40) { p.y = -20; p.x = Math.random() * W; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (fade > 0) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
  }
  requestAnimationFrame(tick);
})();
