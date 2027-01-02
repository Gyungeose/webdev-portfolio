document.querySelectorAll("#yr").forEach(e => e.textContent = new Date().getFullYear());
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv,.pile").forEach(el => io.observe(el));
document.querySelectorAll("video[data-autoplay]").forEach(v => {
  const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: .25 });
  o.observe(v);
});
// footer name pile: stagger each letter's drop
document.querySelectorAll(".pile span").forEach((s, i) => s.style.transitionDelay = (i * 0.06) + "s");
