(() => {
  const c = document.getElementById("starfield"),
    x = c.getContext("2d");
  let w,
    h,
    stars = [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    c.width = w * d;
    c.height = h * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from(
      { length: Math.min(170, Math.floor((w * h) / 8500)) },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        a: Math.random() * 0.6 + 0.25,
        p: Math.random() * 6,
        s: Math.random() * 0.008 + 0.002,
        dx: (Math.random() - 0.5) * 0.12,
      }),
    );
  }
  function draw(t = 0) {
    x.clearRect(0, 0, w, h);
    stars.forEach((s) => {
      s.x += reduced ? 0 : s.dx;
      if (s.x < 0) s.x = w;
      if (s.x > w) s.x = 0;
      const a = s.a * (reduced ? 1 : 0.55 + Math.sin(t * s.s + s.p) * 0.35);
      x.beginPath();
      x.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      x.fillStyle = `rgba(218,239,255,${a})`;
      x.shadowBlur = s.r > 1 ? 8 : 0;
      x.shadowColor = "#9bdcff";
      x.fill();
    });
    if (!reduced) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  draw();
})();
