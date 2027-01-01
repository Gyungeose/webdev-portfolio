document.querySelectorAll("#yr").forEach(e => e.textContent = new Date().getFullYear());
const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach(el => rvIO.observe(el));
document.querySelectorAll("video[data-autoplay]").forEach(v => new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe(v));
