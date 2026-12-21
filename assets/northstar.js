/* North Star hero: realistic sky turning around a fixed star; hold still 3s to form a black hole */
(() => {
const root = document.getElementById("ns"); if (!root) return;
const $ = s => root.querySelector(s), cv = $("#ns-sky"), ctx = cv.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stage = $(".ns-stage"), hz = $(".horizon"), hcv = document.createElement("canvas"), hctx = hcv.getContext("2d");
hcv.className = "ns-fx ns-full"; hcv.setAttribute("aria-hidden", "true"); stage.insertBefore(hcv, hz.nextSibling); 
const GL = !matchMedia("(prefers-reduced-motion: reduce)").matches && window.NSLens ? NSLens.make(stage, hcv) : { ok: false };
/* the hills, rasterised so the lens can bend them too; redone each time a hold starts */
let land = null, landOK = false, glSlow = false, glN = 0, glT = 0, glLast = 0;
const rasterLand = () => { if (!GL.ok) return; landOK = false; const r = hz.getBoundingClientRect(), s0 = stage.getBoundingClientRect(), x = hz.cloneNode(true); x.setAttribute("width", r.width); x.setAttribute("height", r.height); x.querySelectorAll("animate,animateTransform,title").forEach(n => n.remove());
  const img = new Image(); img.onload = () => { const c = land && land.width === Math.round(W * D) ? land : document.createElement("canvas"); c.width = Math.round(W * D); c.height = Math.round(H * D); const g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); g.drawImage(img, (r.left - s0.left) * D, (r.top - s0.top) * D, r.width * D, r.height * D); land = c; landOK = true; URL.revokeObjectURL(img.src); };
  img.src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(x)], { type: "image/svg+xml" })); };
/* on phones, frame the part of the landscape with the cottage and palms, and make it taller */
const fitLand = () => { const m = innerWidth < 700; hz.setAttribute("viewBox", m ? "790 60 500 320" : "0 0 1600 380"); };
fitLand(); addEventListener("resize", fitLand);
let W = 0, H = 0, D = Math.min(devicePixelRatio || 1, 1.5), P = { x: 0, y: 0 }, S = [], neb;
const COL = ["#cad7ff", "#fff4ea", "#ffd2a1"], clients = (window.MF_DATA?.projects || []).map((p, i) => [p.name, p.place, [.26, .44, .2][i] || .3, [1.75, 2.2, 2.6][i] || 2, COL[i % 3]]);
const build = () => {
  const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0); hcv.width = W * D; hcv.height = H * D; hctx.setTransform(D, 0, 0, D, 0, 0); landOK = false;
  P = W < 700 ? { x: W * .76, y: H * .17 } : { x: W * .72, y: H * .2 };
  const R = Math.hypot(Math.max(P.x, W - P.x), H) * 1.05;
  S = Array.from({ length: Math.min(1400, Math.round(W * H / 1100)) }, () => SKY.star(R));
  neb = SKY.milky(R);
};

new ResizeObserver(build).observe(cv);
const rnd = (a, b) => a + Math.random() * (b - a);
$("#ns-glints").innerHTML = Array.from({ length: 22 }, () => `<rect x="${rnd(0, 1600).toFixed(0)}" y="${rnd(304, 372).toFixed(0)}" width="${rnd(4, 18).toFixed(0)}" height="1" opacity="0"><animate attributeName="opacity" values="0;${rnd(.05, .15).toFixed(2)};0" dur="${rnd(2, 6).toFixed(1)}s" begin="-${rnd(0, 6).toFixed(1)}s" repeatCount="indefinite"/></rect>`).join("");
$("#ns-tags").innerHTML = clients.map((c, i) => `<div class="ns-tag" id="ns-t${i}">${c[0]}<b>${c[1]}</b></div>`).join("");

let lastPar = "", buzzed = false; const par = [...document.querySelectorAll(".horizon [data-par]")], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* now and then someone walks past the lit window */
const lit = document.querySelector(".horizon .lit"), pass = () => { if (lit && !calm && !document.hidden) { lit.style.opacity = ".45"; setTimeout(() => lit.style.opacity = "", 160); if (Math.random() < .4) setTimeout(() => { lit.style.opacity = ".6"; setTimeout(() => lit.style.opacity = "", 120); }, 380); } setTimeout(pass, 9000 + Math.random() * 14000); };
setTimeout(pass, 6000);
let prog = 0, sp = 0, t0 = performance.now(), mx = -1e3, my = -1e3, meteor = null;
const onScroll = () => { const r = root.getBoundingClientRect(); prog = Math.min(1, Math.max(0, -r.top / (root.offsetHeight - innerHeight))); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
root.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
root.addEventListener("pointerleave", () => { mx = my = -1e3; });
let onScreen = true; new IntersectionObserver(es => { onScreen = es[0].isIntersecting; }).observe(cv);

/* black hole: hold still for three seconds. First the starlight starts to bend around nothing; then it collapses. */
let holdAt = 0, pre = 0, form = 0, bx = 0, by = 0, hx = 0, hy = 0, sx0 = 0, sy0 = 0;
stage.style.touchAction = "pan-y";
stage.addEventListener("pointerdown", e => { if (e.target.closest("a,button,.win")) return; const r0 = cv.getBoundingClientRect(); hx = sx0 = e.clientX - r0.left; hy = sy0 = e.clientY - r0.top; if (form < .02 && pre < .01) { bx = hx; by = hy; } holdAt = performance.now(); if (form < .02 && pre < .01) rasterLand(); });
stage.addEventListener("pointermove", e => { const r0 = cv.getBoundingClientRect(); hx = e.clientX - r0.left; hy = e.clientY - r0.top; if (holdAt && form < .05 && Math.hypot(hx - sx0, hy - sy0) > 14) holdAt = 0; });
const letGo = () => { holdAt = 0; };
["pointerup", "pointercancel", "pointerleave"].forEach(ev => stage.addEventListener(ev, letGo));
stage.addEventListener("contextmenu", e => { if (holdAt) e.preventDefault(); });

const frame = now => {
  requestAnimationFrame(frame); if (!W || document.hidden || !onScreen) return;
  const t = (now - t0) / 1000; sp += (prog - sp) * .08;
  /* scroll pans the hills; on a phone, tilting does too, near hills more than far ones, and the sky drifts the other way */
  const tl = window.MF_tilt || { x: 0, y: 0 };
  if (!calm) { const kx = Math.round(sp * 400), ttx = Math.round(tl.x * 60) * 200 / 60, tty = Math.round(tl.y * 60) * 200 / 60, key = kx + ":" + ttx + ":" + tty; if (key !== lastPar) { lastPar = key; for (const g of par) { const f = +g.dataset.par; const tw = g.closest("[filter]") ? 0 : 1; /* the rippled reflections only follow scroll: re-filtering them on every tilt would cost phones too much */ g.setAttribute("transform", `translate(${(-kx / 400 * f * 2.2 + tw * ttx / 200 * f * 1.2).toFixed(2)} ${(tw * tty / 200 * f * .4).toFixed(2)})`); } }
    if (tl.x || tl.y) cv.style.transform = `translate(${(-tl.x * 10).toFixed(1)}px,${(-tl.y * 8).toFixed(1)}px) scale(1.04)`; }
  const rot = (reduce ? 0 : t * .006) + sp * .75, trail = sp * .5;
  const held = holdAt ? (now - holdAt) / 1000 : 0, tPre = held ? Math.min(1, held / 3) : 0, tForm = held >= 3 ? 1 : 0;
  pre += (tPre - pre) * (tPre > pre ? .08 : .05); form += (tForm - form) * (tForm > form ? .035 : .025);
  if (tForm && !buzzed) { buzzed = true; try { navigator.vibrate && navigator.vibrate([18, 60, 30]); } catch (e) {} } if (!holdAt) buzzed = false;
  if (holdAt) { bx += (hx - bx) * .06; by += (hy - by) * .06; }
  const Sh0 = 34 * form, TE0 = pre * 28 + form * 56, useGL = GL.ok && GL.alive && !glSlow && landOK && TE0 > .5;
  /* if this device can't bend the light smoothly, fall back to the lighter star-only lensing */
  if (useGL) { glN++; glT += Math.min(100, now - (glLast || now)); if (glN === 40 && glT / 39 > 26) glSlow = true; } glLast = now;
  /* with WebGL the bending is done per pixel afterwards, so the sky itself is drawn unbent */
  const Sh = useGL ? 0 : Sh0, TE = useGL ? 0 : TE0;
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#03050b"); sky.addColorStop(.6, "#080d1a"); sky.addColorStop(.86, "#121626"); sky.addColorStop(1, "#1b1924"); ctx.globalAlpha = 1; ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  if (neb) { ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(rot); if (neb.photo) ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1; ctx.drawImage(neb, -neb.R, -neb.R); ctx.restore(); }
  ctx.lineCap = "round";
  for (const s of S) {
    const a = s.a + rot, x0 = P.x + Math.cos(a) * s.r, y0 = P.y + Math.sin(a) * s.r;
    if (x0 < -30 || x0 > W + 30 || y0 < -30 || y0 > H) continue;
    /* scintillation: real stars twinkle more near the horizon, where we look through more air */
    const tw = 1 + Math.sin(t * s.tr + s.tw) * .22 * (.3 + .7 * y0 / H);
    if (trail > .02 && s.f > 4 && TE < 1) { ctx.strokeStyle = s.c; ctx.globalAlpha = Math.min(.5, s.f / 60) * .9; ctx.lineWidth = Math.min(1.6, .5 + Math.log2(s.f) * .14); ctx.beginPath(); ctx.arc(P.x, P.y, s.r, a - trail, a); ctx.stroke(); }
    if (TE > .5) { for (const [x, y, mu, st, ang] of SKY.lens(bx, by, TE, Sh, x0, y0)) { if (Sh && Math.hypot(x - bx, y - by) < Sh) continue; SKY.draw(ctx, x, y, s.f * mu, s.c, tw, st, ang); } }
    else SKY.draw(ctx, x0, y0, s.f, s.c, tw);
  }
  /* client stars and the constellation */
  const cs = clients.map(([, , rr, aa]) => { const R = (W < 700 ? H * .62 : Math.min(W, H) * 1.5) * rr, a = aa + rot; const im = SKY.lens(bx, by, TE, Sh, P.x + Math.cos(a) * R, P.y + Math.sin(a) * R)[0]; return [im[0], im[1]]; });
  const lines = Math.max(0, Math.min(1, (sp - .25) / .45)), eF = Math.max(0, Math.min(1, (sp - .72) / .2));
  const [LX, LY] = SKY.lens(bx, by, TE, Sh, P.x, P.y)[0];
  const pts = [[LX, LY], ...cs]; ctx.strokeStyle = "#c49a5a"; ctx.lineWidth = .9; ctx.setLineDash([2, 6]);
  for (let i = 0; i < pts.length - 1; i++) { const k = Math.max(0, Math.min(1, lines * 3 - i)); if (!k) break; const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; ctx.globalAlpha = .45 * (1 - form); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k); ctx.stroke(); }
  ctx.setLineDash([]);
  cs.forEach(([x, y], i) => { SKY.draw(ctx, x, y, 260, clients[i][4], .9 + Math.sin(t * 1.3 + i) * .1); const near = Math.hypot(mx - x, my - y) < 50, k = Math.max(0, Math.min(1, lines * 3 - i)), tg = $("#ns-t" + i); tg.style.left = x + "px"; tg.style.top = y + "px"; const clash = x < P.x && x + tg.offsetWidth + 30 > P.x - 20 && Math.abs(y - P.y) < 40; tg.style.transform = clash ? "translate(calc(-100% - 14px),-50%)" : ""; tg.style.opacity = (near ? 1 : k * .9) * (1 - eF) * (1 - form); });
  /* the North Star: a bright point, with four diffraction spikes like a telescope sees */
  const nearP = Math.hypot(mx - LX, my - LY) < 60, sl = (nearP ? 34 : 24) * (1 + Math.sin(t * 1.1) * .06);
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 4; i++) { const ang = i * Math.PI / 2, gx = LX + Math.cos(ang) * sl, gy = LY + Math.sin(ang) * sl, gr = ctx.createLinearGradient(LX, LY, gx, gy); gr.addColorStop(0, "rgba(255,246,228,.9)"); gr.addColorStop(1, "rgba(255,246,228,0)"); ctx.strokeStyle = gr; ctx.globalAlpha = 1; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(LX, LY); ctx.lineTo(gx, gy); ctx.stroke(); }
  ctx.restore(); SKY.draw(ctx, LX, LY, 900, "#fff8e7", 1);
  const tp = $("#ns-polaris"); if (W < 700) { tp.style.left = Math.min(P.x - 60, W - 190) + "px"; tp.style.top = P.y + 46 + "px"; } else { tp.style.left = P.x + 26 + "px"; tp.style.top = P.y + "px"; } tp.style.opacity = (nearP || (sp > .15 && sp < .72) ? 1 : 0) * (1 - form);
  /* a meteor: brief, thin, brightening then gone */
  if (!reduce && !meteor && Math.random() < .0015) meteor = { x: rnd(W * .25, W * .95), y: rnd(0, H * .35), l: 0, d: rnd(.4, .8) };
  if (meteor) { const m = meteor; m.l += .016 / m.d; const k = Math.sin(Math.min(1, m.l) * Math.PI), hx2 = m.x - m.l * 220, hy2 = m.y + m.l * 90, gr = ctx.createLinearGradient(hx2, hy2, hx2 + 90, hy2 - 37); gr.addColorStop(0, `rgba(235,255,240,${k})`); gr.addColorStop(1, "rgba(235,255,240,0)"); ctx.globalAlpha = 1; ctx.strokeStyle = gr; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx2, hy2); ctx.lineTo(hx2 + 90, hy2 - 37); ctx.stroke(); if (m.l >= 1) meteor = null; }
  /* before it forms: a faint dimming where the light is starting to bend */
  const hx0 = useGL ? hctx : ctx;
  if (useGL) { GL.render(cv, land, bx, by, TE0, D); hctx.clearRect(0, 0, W, H); hcv.dirty = true; }
  else { if (GL.ok) GL.hide(); if (hcv.dirty) { hctx.clearRect(0, 0, W, H); hcv.dirty = false; } }
  if (pre > .05 && form < .5) { const g = hx0.createRadialGradient(bx, by, 0, bx, by, TE0 * 1.4); g.addColorStop(0, `rgba(0,0,0,${pre * (useGL ? .25 : .5) * (1 - form * 2)})`); g.addColorStop(1, "rgba(0,0,0,0)"); hx0.globalAlpha = 1; hx0.fillStyle = g; hx0.beginPath(); hx0.arc(bx, by, TE0 * 1.4, 0, 6.283); hx0.fill(); }
  SKY.hole(hx0, bx, by, Sh0, t, form);
  ctx.globalAlpha = 1;
  const c = $(".ns-copy"); c.style.opacity = Math.max(0, 1 - sp * 2.4); c.style.transform = `translateY(${-sp * 60}px)`; c.style.pointerEvents = sp > .3 ? "none" : "";
  $(".ns-cue").style.opacity = Math.max(0, 1 - sp * 6);
  const e = $(".ns-end"); e.style.opacity = eF; e.style.transform = `translateY(${(1 - eF) * 24}px)`;
};
requestAnimationFrame(frame);
})();
