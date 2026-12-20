/* North Star hero: the sky turns around a fixed star as you scroll; client projects form a constellation */
(() => {
const root = document.getElementById("ns"); if (!root) return;
const $ = s => root.querySelector(s), cv = $("#ns-sky"), ctx = cv.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0, H = 0, D = Math.min(devicePixelRatio || 1, 2), P = { x: 0, y: 0 }, S = [], neb;
const clients = (window.MF_DATA?.projects || []).map((p, i) => [p.name, p.place, [.26, .44, .2][i] || .3, [1.75, 2.2, 2.6][i] || 2]);
const rnd = (a, b) => a + Math.random() * (b - a);
const build = () => {
  const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0);
  P = W < 700 ? { x: W * .76, y: H * .17 } : { x: W * .72, y: H * .2 };
  const R = Math.hypot(Math.max(P.x, W - P.x), H) * 1.05, n = Math.min(900, Math.round(W * H / 1700));
  S = Array.from({ length: n }, () => { const t = Math.random(); return { r: Math.sqrt(Math.random()) * R, a: rnd(0, 6.283), s: t > .985 ? rnd(1.4, 2.1) : t > .9 ? rnd(.9, 1.4) : rnd(.3, .9), b: rnd(.25, 1), tw: rnd(0, 6.28), c: t > .96 ? "#f3dcac" : t > .93 ? "#e8d2c8" : "#ede4d3" }; });
  neb = document.createElement("canvas"); neb.width = neb.height = R * 2; const n2 = neb.getContext("2d"); n2.translate(R, R); n2.rotate(-.6);
  for (let i = 0; i < 240; i++) { const x = rnd(-R, R), y = rnd(-1, 1) * rnd(0, R * .16), rr = rnd(30, 140), g = n2.createRadialGradient(x, y, 0, x, y, rr), hue = Math.random() < .5 ? "196,154,90" : "150,110,100"; g.addColorStop(0, `rgba(${hue},.035)`); g.addColorStop(1, `rgba(${hue},0)`); n2.fillStyle = g; n2.beginPath(); n2.arc(x, y, rr, 0, 6.283); n2.fill(); }
  for (let i = 0; i < 700; i++) { n2.fillStyle = `rgba(237,228,211,${rnd(.08, .32)})`; n2.fillRect(rnd(-R, R), (Math.random() - .5) * rnd(0, R * .22), .8, .8); }
  neb.R = R;
};
new ResizeObserver(build).observe(cv);
$("#ns-glints").innerHTML = Array.from({ length: 40 }, () => `<rect x="${rnd(0, 1600).toFixed(0)}" y="${rnd(304, 372).toFixed(0)}" width="${rnd(4, 18).toFixed(0)}" height="1" opacity="0"><animate attributeName="opacity" values="0;${rnd(.1, .3).toFixed(2)};0" dur="${rnd(2, 6).toFixed(1)}s" begin="-${rnd(0, 6).toFixed(1)}s" repeatCount="indefinite"/></rect>`).join("");
$("#ns-tags").innerHTML = clients.map((c, i) => `<div class="ns-tag" id="ns-t${i}">${c[0]}<b>${c[1]}</b></div>`).join("");
let prog = 0, sp = 0, t0 = performance.now(), mx = -1e3, my = -1e3, shoot = null;
const onScroll = () => { const r = root.getBoundingClientRect(); prog = Math.min(1, Math.max(0, -r.top / (root.offsetHeight - innerHeight))); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
root.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
root.addEventListener("pointerleave", () => { mx = my = -1e3; });
const star4 = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x + s * .12, y - s * .12, x + s, y); ctx.quadraticCurveTo(x + s * .12, y + s * .12, x, y + s); ctx.quadraticCurveTo(x - s * .12, y + s * .12, x - s, y); ctx.quadraticCurveTo(x - s * .12, y - s * .12, x, y - s); ctx.fill(); };
const copy = $(".ns-copy"), end = $(".ns-end"), cue = $(".ns-cue"), tp = $("#ns-polaris");
let on = true; new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(cv);
const frame = now => {
  requestAnimationFrame(frame); if (!W || !on) return;
  const t = (now - t0) / 1000; sp += (prog - sp) * .08;
  const rot = (reduce ? 0 : t * .006) + sp * .75, trail = sp * .5;
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#0d0a09"); sky.addColorStop(.55, "#171210"); sky.addColorStop(.85, "#221a16"); sky.addColorStop(1, "#2c221c"); ctx.fillStyle = sky; ctx.globalAlpha = 1; ctx.fillRect(0, 0, W, H);
  if (neb) { ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(rot); ctx.drawImage(neb, -neb.R, -neb.R); ctx.restore(); }
  ctx.lineCap = "round"; const near = [];
  for (const s of S) {
    const a = s.a + rot, x = P.x + Math.cos(a) * s.r, y = P.y + Math.sin(a) * s.r;
    if (x < -20 || x > W + 20 || y < -20 || y > H) continue;
    const al = s.b * (trail > .02 ? .75 : .6 + Math.sin(t * 1.3 + s.tw) * .4);
    if (trail > .02) { ctx.strokeStyle = s.c; ctx.globalAlpha = al * .45; ctx.lineWidth = s.s * 1.1; ctx.beginPath(); ctx.arc(P.x, P.y, s.r, a - trail, a); ctx.stroke(); }
    ctx.globalAlpha = al; ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(x, y, s.s, 0, 6.283); ctx.fill();
    if (s.s > .8) { const d = Math.hypot(x - mx, y - my); if (d < 150) near.push([x, y, d]); }
  }
  /* the old constellation-to-cursor, now a faint trace around the pointer */
  near.sort((a, b) => a[2] - b[2]); const nb = near.slice(0, 5); ctx.lineWidth = .6;
  nb.forEach(([x, y, d], i) => { ctx.strokeStyle = "#c49a5a"; ctx.globalAlpha = (1 - d / 150) * .45; ctx.beginPath(); ctx.moveTo(i ? nb[i - 1][0] : mx, i ? nb[i - 1][1] : my); ctx.lineTo(x, y); ctx.stroke(); });
  const eF = Math.max(0, Math.min(1, (sp - .72) / .2));
  const cs = clients.map(([, , rr, aa]) => { const R = (W < 700 ? H * .62 : Math.min(W, H) * 1.5) * rr, a = aa + rot; return [P.x + Math.cos(a) * R, P.y + Math.sin(a) * R]; });
  const lines = Math.max(0, Math.min(1, (sp - .25) / .45)), pts = [[P.x, P.y], ...cs];
  ctx.strokeStyle = "#c49a5a"; ctx.lineWidth = 1; ctx.setLineDash([2, 5]);
  for (let i = 0; i < pts.length - 1; i++) { const k = Math.max(0, Math.min(1, lines * 3 - i)); if (!k) break; const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k); ctx.stroke(); }
  ctx.setLineDash([]);
  cs.forEach(([x, y], i) => { const nr = Math.hypot(mx - x, my - y) < 60, k = Math.max(0, Math.min(1, lines * 3 - i)), g = ctx.createRadialGradient(x, y, 0, x, y, 18); g.addColorStop(0, "rgba(255,236,205,.9)"); g.addColorStop(1, "rgba(255,236,205,0)"); ctx.globalAlpha = .55 + .45 * Math.sin(t * 1.7 + i); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 18, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = "#fff1dc"; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.283); ctx.fill();
    const tg = $("#ns-t" + i); tg.style.left = x + "px"; tg.style.top = y + "px"; tg.style.opacity = (nr ? 1 : k * .9) * (1 - eF); const clash = x < P.x && x + tg.offsetWidth + 30 > P.x - 20 && Math.abs(y - P.y) < 40; tg.style.transform = clash ? "translate(calc(-100% - 14px),-50%)" : ""; });
  const nearP = Math.hypot(mx - P.x, my - P.y) < 70, pulse = 1 + Math.sin(t * 1.4) * .08, pg = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 70);
  pg.addColorStop(0, "rgba(226,196,142,.45)"); pg.addColorStop(1, "rgba(226,196,142,0)"); ctx.globalAlpha = 1; ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(P.x, P.y, 70 * pulse, 0, 6.283); ctx.fill();
  ctx.fillStyle = "#f3dcac"; star4(P.x, P.y, (nearP ? 17 : 13) * pulse); ctx.fillStyle = "#fff"; star4(P.x, P.y, 5);
  if (W < 700) { tp.style.left = Math.min(P.x - 60, W - 190) + "px"; tp.style.top = P.y + 46 + "px"; } else { tp.style.left = P.x + 20 + "px"; tp.style.top = P.y + "px"; }
  tp.style.opacity = nearP || (sp > .15 && sp < .72) ? 1 : 0;
  if (!reduce && !shoot && Math.random() < .002) shoot = { x: rnd(W * .2, W * .9), y: rnd(0, H * .4), l: 1 };
  if (shoot) { const s = shoot, gr = ctx.createLinearGradient(s.x, s.y, s.x + 140, s.y - 60); gr.addColorStop(0, `rgba(237,228,211,${s.l})`); gr.addColorStop(1, "rgba(237,228,211,0)"); ctx.strokeStyle = gr; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 140, s.y - 60); ctx.stroke(); s.x -= 10; s.y += 4.2; s.l -= .018; if (s.l <= 0) shoot = null; }
  ctx.globalAlpha = 1;
  copy.style.opacity = Math.max(0, 1 - sp * 2.4); copy.style.transform = `translateY(${-sp * 60}px)`; copy.style.pointerEvents = sp > .3 ? "none" : "";
  cue.style.opacity = Math.max(0, 1 - sp * 6);
  const e = Math.max(0, Math.min(1, (sp - .72) / .2)); end.style.opacity = e; end.style.transform = `translateY(${(1 - e) * 24}px)`;
};
requestAnimationFrame(frame);
})();
