document.querySelectorAll("#yr").forEach(e => e.textContent = new Date().getFullYear());
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));
document.querySelectorAll("video[data-autoplay]").forEach(v => {
  const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: .25 });
  o.observe(v);
});

// footer: the letters of my name fall under gravity into a pile (Matter.js). Click or tap to toss them.
(() => {
  const pile = document.querySelector(".pile");
  if (!pile || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const load = () => new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let stop = null;
  const run = () => {
    if (stop) stop();
    const { Engine, Bodies, Composite, Body, Sleeping } = Matter;
    const W = pile.clientWidth, T = 200, gh = pile.querySelector("span").offsetHeight, H = pile.clientHeight - gh * 0.2;
    const engine = Engine.create({ enableSleeping: true }); engine.gravity.y = 1.15;
    Composite.add(engine.world, [
      Bodies.rectangle(W / 2, H + T / 2, W * 3, T, { isStatic: true, friction: 0.8 }),
      Bodies.rectangle(-T / 2, -H, T, H * 5, { isStatic: true }),
      Bodies.rectangle(W + T / 2, -H, T, H * 5, { isStatic: true })]);
    pile.classList.add("phys");
    const spans = [...pile.querySelectorAll("span")];
    const order = spans.map((_, i) => i).sort(() => Math.random() - 0.5);
    const bodies = spans.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight, k = order[i];
      const b = Bodies.rectangle(W * (0.08 + 0.84 * ((k * 5) % spans.length) / (spans.length - 1)) + (Math.random() - 0.5) * 30, -h * (0.8 + k * 0.7), w * 0.64, h * 0.64,
        { restitution: 0.18, friction: 0.45, frictionAir: 0.012, angle: (Math.random() - 0.5) * 2.4, chamfer: { radius: Math.min(w, h) * 0.08 } });
      b.el = el; b.w = w; b.h = h; return b;
    });
    Composite.add(engine.world, bodies);
    let last = performance.now(), raf = 0, alive = true;
    const draw = () => { for (const b of bodies) b.el.style.transform = `translate(${b.position.x - b.w / 2}px,${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`; };
    const STEP = 1000 / 60; let acc = 0;
    const tick = t => { acc += Math.max(0, Math.min(t - last, 100)); last = t; while (acc >= STEP) { Engine.update(engine, STEP); acc -= STEP; } draw(); if (bodies.every(b => b.isSleeping)) { alive = false; return; } raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const toss = () => { for (const b of bodies) { Sleeping.set(b, false); Body.setVelocity(b, { x: (Math.random() - 0.5) * 14, y: -10 - Math.random() * 10 }); Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.4); } if (!alive) { alive = true; last = performance.now(); raf = requestAnimationFrame(tick); } };
    pile.addEventListener("click", toss);
    stop = () => { cancelAnimationFrame(raf); pile.removeEventListener("click", toss); Engine.clear(engine); };
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); load().then(() => { run(); let w0 = pile.clientWidth, t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (Math.abs(pile.clientWidth - w0) > 80) { w0 = pile.clientWidth; run(); } }, 300); }); }).catch(() => {}); } }, { rootMargin: "150px" }).observe(pile);
})();
