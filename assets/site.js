/* mauricefrancis.com v2: shared header/footer, candle glow, starfield, Morse beacon, reveals */
{
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const C = { email: "f.maurice.md@gmail.com", wa: "https://wa.me/14734164415", waQ: "https://wa.me/14734164415?text=" + encodeURIComponent("Hi Maurice, I'd like a quote for a website for my business."), li: "https://www.linkedin.com/in/maurice-francis-522b02259/", gh: "https://github.com/Gyungeose" };
const STAR = `<svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0-10Q1.2-1.2 10 0Q1.2 1.2 0 10Q-1.2 1.2-10 0Q-1.2-1.2 0-10Z" fill="currentColor"/></svg>`;
const MORSE = { S: "...", T: "-", A: ".-", Y: "-.--" };

/* header */
const page = document.body.dataset.page;
const NAV = [["projects.html", "Projects", "projects"], ["services.html", "Services", "services"], ["about.html", "About", "about"]];
$("#hdr").outerHTML = `<header class="nav" id="nav"><div class="in">
<a class="mark" href="index.html" aria-label="Maurice Francis, home"><img src="assets/logo.png" alt="Maurice Francis" width="182" height="40"></a>
<nav class="links" id="links" aria-label="Main">${NAV.map(n => `<a href="${n[0]}"${n[2] === page ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}<a href="contact.html" class="only-m"${page === "contact" ? ' aria-current="page"' : ""}>Get in touch</a></nav>
<a class="btn brass" href="contact.html">Get in touch <span class="ar">→</span></a>
<button class="menu" id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button>
</div></header>`;
const st = document.createElement("style"); st.textContent = "@media(min-width:761px){.only-m{display:none!important}}"; document.head.append(st);
const nav = $("#nav"), links = $("#links");
$("#menuBtn").addEventListener("click", () => { const o = links.classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); });
let lastY = 0; const hero = document.getElementById("ns"); const onS = () => { const y = scrollY, inHero = hero && y < hero.offsetHeight - innerHeight * .6; nav.classList.toggle("solid", y > 30 && !inHero); nav.classList.toggle("hide", y > 500 && y > lastY && !links.classList.contains("open")); lastY = y; };
addEventListener("scroll", onS, { passive: true }); onS();

/* footer */
const cta = document.body.dataset.cta || "Have a business that needs a proper website?";
$("#ftr").outerHTML = `<footer class="foot"><div class="in">
<div class="cta"><h2 data-rv>${cta}</h2>${page === "contact" ? `<a class="btn brass" href="${C.waQ}" data-rv>WhatsApp me <span class="ar">→</span></a>` : `<a class="btn brass" href="contact.html" data-rv>Get in touch <span class="ar">→</span></a>`}</div>
<div class="grid">
<div><img src="assets/logo.png" alt="" width="164" height="36" style="height:36px;width:auto;margin-bottom:16px"><p>Websites for small businesses, built to actually work.</p></div>
<div><h4>Pages</h4><ul>${NAV.map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}<li><a href="contact.html">Contact</a></li></ul></div>
<div><h4>Talk to me</h4><ul><li><a href="mailto:${C.email}" style="overflow-wrap:anywhere">${C.email}</a></li><li><a href="${C.waQ}">WhatsApp me</a></li><li><a href="${C.li}">LinkedIn</a></li><li><a href="${C.gh}">GitHub</a></li></ul></div>
<div><h4>Here</h4><ul><li><a href="https://www.google.com/maps/@12.05,-61.75,11z">12.05° N, 61.75° W</a></li><li>Grenada, <span class="clock" id="clock"></span></li><li><button class="beacon" type="button" id="beacon" aria-label="Play STAY in Morse code"><i></i><span id="beaconT">STAY</span></button></li></ul></div>
</div>
<figure class="tonight" aria-label="The bright stars over Grenada right now, along the whole horizon"><canvas id="tonight"></canvas><figcaption><span>The sky over Grenada, right now</span><span id="tonightT"></span></figcaption></figure>
<div class="base"><span>© ${new Date().getFullYear()} Maurice Francis</span><span>Web design · Based in Grenada, working anywhere</span></div>
</div></footer><div class="toast" id="toast" role="status"></div>`;
let tt; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3000); };

/* the real sky over Grenada right now: bright stars placed by their actual altitude and bearing */
(() => {
  const cv = $("#tonight"); if (!cv) return; const g = cv.getContext("2d"), LAT = 12.05, LON = -61.75, d2r = Math.PI / 180;
  const CAT = [["Sirius",6.752,-16.72,-1.46],["Canopus",6.399,-52.70,-.74],["Arcturus",14.261,19.18,-.05],["Vega",18.616,38.78,.03],["Capella",5.278,46.00,.08],["Rigel",5.242,-8.20,.13],["Procyon",7.655,5.22,.34],["Betelgeuse",5.919,7.41,.5],["Achernar",1.629,-57.24,.46],["Altair",19.846,8.87,.76],["Aldebaran",4.599,16.51,.86],["Antares",16.490,-26.43,.96],["Spica",13.420,-11.16,.97],["Pollux",7.755,28.03,1.14],["Fomalhaut",22.961,-29.62,1.16],["Deneb",20.690,45.28,1.25],["Regulus",10.140,11.97,1.35],["Acrux",12.443,-63.10,.76],["Rigil Kentaurus",14.660,-60.83,-.27],["Hadar",14.064,-60.37,.61],["Bellatrix",5.419,6.35,1.64],["Castor",7.577,31.89,1.58],["Mintaka",5.533,-.30,2.2],["Alnilam",5.604,-1.20,1.69],["Alnitak",5.679,-1.94,1.77],["Saiph",5.796,-9.67,2.07],["Shaula",17.560,-37.10,1.62],["Dubhe",11.062,61.75,1.79],["Alkaid",13.792,49.31,1.86],["Mirfak",3.405,49.86,1.79],["Polaris",2.530,89.26,1.98]];
  let W = 0, H = 0, D = Math.min(devicePixelRatio || 1, 2), pts = [], hover = -1;
  const place = () => { const now = Date.now(), days = now / 864e5 - 10957.5, lst = ((18.697374558 + 24.06570982441908 * days + LON / 15) % 24 + 24) % 24;
    pts = CAT.map(([n, ra, de, m]) => { const ha = (lst - ra) * 15 * d2r, dec = de * d2r, la = LAT * d2r, sa = Math.sin(dec) * Math.sin(la) + Math.cos(dec) * Math.cos(la) * Math.cos(ha), alt = Math.asin(sa), az = Math.atan2(-Math.sin(ha) * Math.cos(dec), Math.cos(la) * Math.sin(dec) - Math.sin(la) * Math.cos(dec) * Math.cos(ha));
      return { n, m, alt: alt / d2r, az: ((az / d2r) + 360) % 360 }; });
    const t = $("#tonightT"); if (t) t.textContent = new Date().toLocaleTimeString("en-US", { timeZone: "America/Grenada", hour: "numeric", minute: "2-digit" }) + " · " + pts.filter(p => p.alt > 0).length + " of these bright stars are up"; };
  const X = az => ((az + 180) % 360) / 360 * W; /* north (and Polaris) in the middle, south at both ends */
  const draw = () => { const r = cv.getBoundingClientRect(); if (r.width !== W) { W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; } g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    const hy = H - 22, k = (hy - 8) / 60; /* degrees of altitude to pixels; 0–60° shown */
    g.strokeStyle = "rgba(196,154,90,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, hy + .5); g.lineTo(W, hy + .5); g.stroke();
    g.font = '500 10.5px Inter'; g.textAlign = "center"; g.fillStyle = "rgba(237,228,211,.38)";
    [["S", 0], ["W", .25], ["N", .5], ["E", .75], ["S", 1]].forEach(([l, f]) => { g.textAlign = f === 0 ? "left" : f === 1 ? "right" : "center"; g.fillText(l, f * W, hy + 16); }); g.textAlign = "center";
    for (let a = 0; a < 360; a += 15) { const x = X(a); g.fillStyle = "rgba(196,154,90,.3)"; g.fillRect(x, hy - (a % 45 ? 2 : 4), 1, a % 45 ? 2 : 4); }
    pts.forEach((p, i) => { if (p.alt < -1 || p.alt > 62) return; const x = X(p.az), y = hy - Math.max(0, p.alt) * k, rr = Math.max(.7, 2.6 - p.m * .75), pol = p.n === "Polaris";
      g.globalAlpha = p.alt < 0 ? .15 : 1; g.fillStyle = pol ? "#fff8e7" : "rgba(237,228,211,.85)"; g.beginPath(); g.arc(x, y, rr, 0, 6.283); g.fill();
      if (pol || i === hover) { g.globalAlpha = 1; g.fillStyle = pol ? "#e2c48e" : "#ede4d3"; g.textAlign = x > W - 160 ? "right" : "left"; g.font = 'italic 14px "EB Garamond"'; const lab = pol ? (W < 600 ? `Polaris ${p.alt.toFixed(0)}°` : `Polaris, ${p.alt.toFixed(0)}° up, always north`) : `${p.n}, ${p.alt.toFixed(0)}° up`; g.fillText(lab, x + (x > W - 160 ? -8 : 8), y - 6); }
      if (pol) { g.strokeStyle = "rgba(226,196,142,.5)"; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke(); } });
    g.globalAlpha = 1; };
  cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, hy = H - 22, k = (hy - 8) / 60; let b = -1, bd = 18; pts.forEach((p, i) => { if (p.alt < 0) return; const dd = Math.hypot(X(p.az) - mx, hy - p.alt * k - my); if (dd < bd) { bd = dd; b = i; } }); if (b !== hover) { hover = b; draw(); } });
  cv.addEventListener("pointerleave", () => { hover = -1; draw(); });
  place(); new ResizeObserver(draw).observe(cv); setInterval(() => { place(); draw(); }, 60000);
})();

/* the outer edges: a navigator's scale on the left that tracks your place on the page, coordinates on the right */
(() => {
  if (matchMedia("(max-width: 900px)").matches) return;
  const L = document.createElement("div"); L.className = "rail rail-l"; L.setAttribute("aria-hidden", "true"); L.innerHTML = `<i class="mk"><b></b><span>0°</span></i>`;
  const R = document.createElement("div"); R.className = "rail rail-r"; R.setAttribute("aria-hidden", "true"); R.innerHTML = `<span>12.05° N · 61.75° W · Grenada</span>`;
  document.body.append(L, R); const mk = L.querySelector(".mk"), lab = mk.querySelector("span");
  const upd = () => { const max = document.documentElement.scrollHeight - innerHeight, k = max > 0 ? Math.min(1, scrollY / max) : 0; mk.style.top = (8 + k * 84) + "%"; lab.textContent = Math.round(k * 90) + "°"; };
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
})();

/* local time in Grenada */
const tick = () => { const el = $("#clock"); if (el) el.textContent = new Date().toLocaleTimeString("en-US", { timeZone: "America/Grenada", hour: "numeric", minute: "2-digit" }) + " here"; };
tick(); setInterval(tick, 20000);

/* beacon: blinks STAY in Morse */
let playing = false;
const playMorse = async (word, light, label) => {
  if (playing) return; playing = true; const u = 140, w = ms => new Promise(r => setTimeout(r, ms));
  for (const ch of word) { if (label) label.textContent = ch; for (const s of MORSE[ch]) { light.classList.add("on"); await w(s === "." ? u : u * 3); light.classList.remove("on"); await w(u); } await w(u * 2); }
  if (label) label.textContent = word; playing = false;
};
$("#beacon").addEventListener("click", () => playMorse("STAY", $("#beacon i"), $("#beaconT")));

/* reveals + section counters */
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; el.classList.add("on"); io.unobserve(el); const b = el.matches(".sec") && $("b", el); if (b && !reduce) { const to = +b.textContent; let n = 0; const id = setInterval(() => { b.textContent = String(++n).padStart(2, "0"); if (n >= to) clearInterval(id); }, 90); b.textContent = "00"; } }), { rootMargin: "0px 0px -10% 0px" });
const watch = () => $$("[data-rv]:not(.on),.sec:not(.on),.svc .row:not(.on)").forEach(el => { if (el.dataset.d) el.style.transitionDelay = el.dataset.d + "ms"; io.observe(el); });
watch(); setTimeout(() => $$("[data-rv]").forEach(el => el.classList.add("on")), 5000);

/* words that rise in */
$$("[data-rise]").forEach(h => { if (reduce) return; let i = 0; const wrap = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(" "); else { const o = document.createElement("span"); o.className = "w"; const s = document.createElement("span"); s.textContent = t; s.style.animationDelay = (.15 + i++ * .06).toFixed(2) + "s"; o.append(s); f.append(o); } }); c.replaceWith(f); } else if (c.nodeType === 1 && !c.matches("svg")) wrap(c); }); }; wrap(h); });

/* candle glow */
if (fine && !reduce) { const g = document.createElement("div"); g.className = "glow"; g.setAttribute("aria-hidden", "true"); document.body.append(g); let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y; addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }); const loop = () => { x += (tx - x) * .12; y += (ty - y) * .12; g.style.transform = `translate(${x}px,${y}px)`; g.style.opacity = document.elementFromPoint(tx, ty)?.closest(".parch") ? 0 : 1; requestAnimationFrame(loop); }; loop(); }

/* custom cursor */
if (fine && !reduce) {
  document.documentElement.classList.add("cur-on"); const c = document.createElement("div"); c.className = "cur"; c.setAttribute("aria-hidden", "true"); c.innerHTML = "<span></span>"; document.body.append(c);
  let x = -100, y = -100, tx = x, ty = y, k = 1, tk = 1, vx = 0, vy = 0, sq = 0, ang = 0, lastSpark = 0;
  /* a few pooled specks it sheds when moving fast, and a ring on click */
  const pool = Array.from({ length: 18 }, () => { const d = document.createElement("i"); d.className = "cur-spark"; document.body.append(d); return { d, life: 0 }; });
  const spark = (px, py, dx, dy) => { const p = pool.find(q => q.life <= 0); if (!p) return; p.life = 1; p.x = px; p.y = py; p.vx = -dx * .04 + (Math.random() - .5) * 1.2; p.vy = -dy * .04 + (Math.random() - .5) * 1.2; p.s = .5 + Math.random() * .8; };
  const ring = document.createElement("i"); ring.className = "cur-ring"; document.body.append(ring);
  addEventListener("pointerdown", e => { ring.style.left = e.clientX + "px"; ring.style.top = e.clientY + "px"; ring.classList.remove("go"); void ring.offsetWidth; ring.classList.add("go"); });
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; const t = e.target, v = t.closest?.("[data-cursor]"), l = t.closest?.("a,button,label,input,textarea,[role=tab]"), txt = t.closest?.("input,textarea");
    c.classList.toggle("view", !!v); c.classList.toggle("link", !v && !!l && !txt); c.classList.toggle("text", !!txt); c.classList.toggle("on-parch", !!t.closest?.(".parch,.receipt")); $("span", c).textContent = v ? v.dataset.cursor : ""; });
  document.addEventListener("pointerleave", () => c.classList.add("hide")); document.addEventListener("pointerenter", () => c.classList.remove("hide"));
  addEventListener("pointerdown", () => { tk = .7; }); addEventListener("pointerup", () => { tk = 1; });
  /* a spring, not a lerp: it lags, overshoots a touch and settles. Speed stretches it along its path and squeezes it across. */
  const loop = now => {
    vx = (vx + (tx - x) * .24) * .58; vy = (vy + (ty - y) * .24) * .58; x += vx; y += vy;
    const sp = Math.hypot(vx, vy), txtc = c.classList.contains("text"), big = txtc || c.classList.contains("view") || c.classList.contains("link");
    sq += (Math.min(.55, sp / 60) * (txtc ? 0 : big ? .35 : 1) - sq) * .25; if (sp > .4) ang = Math.atan2(vy, vx) * 57.2958;
    k += (tk - k) * .3;
    c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${ang.toFixed(1)}deg) scale(${(k * (1 + sq)).toFixed(3)},${(k * (1 - sq * .55)).toFixed(3)}) rotate(${(-ang).toFixed(1)}deg)`;
    if (sp > 9 && !big && now - lastSpark > 22) { lastSpark = now; spark(x, y, vx, vy); }
    for (const p of pool) { if (p.life <= 0) continue; p.life -= .035; p.x += p.vx; p.y += p.vy; p.vx *= .94; p.vy *= .94; p.d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${(p.s * p.life).toFixed(2)})`; p.d.style.opacity = Math.max(0, p.life).toFixed(2); }
    requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}

/* touchscreens: the finger gets what the mouse gets. Sparks trail a moving finger, a ring answers every tap,
   and tilting the phone moves the sky and the hills at different depths. */
const tilt = { x: 0, y: 0 }; window.MF_tilt = tilt;
if (!fine && !reduce) {
  const pool = Array.from({ length: 22 }, () => { const d = document.createElement("i"); d.className = "cur-spark"; document.body.append(d); return { d, life: 0 }; });
  const ring = document.createElement("i"); ring.className = "cur-ring"; document.body.append(ring);
  let lx = 0, ly = 0, lt = 0, run = false;
  const step = () => { run = false; for (const p of pool) { if (p.life <= 0) continue; run = true; p.life -= .03; p.x += p.vx; p.y += p.vy; p.vx *= .94; p.vy *= .94; p.d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${(p.s * p.life).toFixed(2)})`; p.d.style.opacity = Math.max(0, p.life).toFixed(2); } if (run) requestAnimationFrame(step); };
  addEventListener("touchstart", e => { const t = e.touches[0]; lx = t.clientX; ly = t.clientY; lt = performance.now(); ring.style.left = lx + "px"; ring.style.top = ly + "px"; ring.classList.remove("go"); void ring.offsetWidth; ring.classList.add("go"); }, { passive: true });
  addEventListener("touchmove", e => { const t = e.touches[0], now = performance.now(), dx = t.clientX - lx, dy = t.clientY - ly; if (now - lt < 30 || Math.hypot(dx, dy) < 14) return;
    const p = pool.find(q => q.life <= 0); if (p) { p.life = 1; p.x = t.clientX; p.y = t.clientY; p.vx = -dx * .05 + (Math.random() - .5) * 1.4; p.vy = -dy * .05 + (Math.random() - .5) * 1.4; p.s = .6 + Math.random() * .9; if (!run) { run = true; requestAnimationFrame(step); } }
    lx = t.clientX; ly = t.clientY; lt = now; }, { passive: true });
  /* tilt: Android gives it freely; iPhone asks once, on the first tap */
  let base = null; const onTilt = e => { if (e.gamma == null) return; if (!base) base = { g: e.gamma, b: e.beta }; const gx = Math.max(-1, Math.min(1, (e.gamma - base.g) / 25)), gy = Math.max(-1, Math.min(1, (e.beta - base.b) / 25)); tilt.x += (gx - tilt.x) * .15; tilt.y += (gy - tilt.y) * .15; };
  const startTilt = () => addEventListener("deviceorientation", onTilt);
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") addEventListener("touchend", function ask() { removeEventListener("touchend", ask); DeviceOrientationEvent.requestPermission().then(r => { if (r === "granted") startTilt(); }).catch(() => {}); }, { passive: true });
  else startTilt();
}

/* starfield: stars join into constellations around the cursor; click to place a star */
const sky = cv => {
  const ctx = cv.getContext("2d"), host = cv.parentElement; let W, H, D = Math.min(devicePixelRatio || 1, 2), mx = -1e3, my = -1e3, on = true, S = [], shoot = null;
  const fit = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0); const n = Math.min(R ? 520 : 150, Math.round(W * H / (R ? 2400 : 9000))); while (S.length < n) S.push(mk(Math.random() * W, Math.random() * H)); };
  /* same physics as the home sky when the shared engine is loaded: magnitudes, star colours, point-spread images */
  const R = window.SKY, mk = (x, y) => { const b = R ? R.star(1) : null; return b ? { x, y, f: b.f, c: b.c, p: b.tw, v: .01 + Math.random() * .03, z: Math.random() * .6 + .2 } : { x, y, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, v: .004 + Math.random() * .01, z: Math.random() * .6 + .2 }; };
  new ResizeObserver(fit).observe(cv);
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  host.addEventListener("pointerleave", () => { mx = my = -1e3; });
  const tch = e => { const r = cv.getBoundingClientRect(), t = e.touches[0]; if (t) { mx = t.clientX - r.left; my = t.clientY - r.top; } };
  host.addEventListener("touchstart", tch, { passive: true }); host.addEventListener("touchmove", tch, { passive: true }); host.addEventListener("touchend", () => setTimeout(() => { mx = my = -1e3; }, 700), { passive: true });
  host.addEventListener("click", e => { if (e.target.closest("a,button")) return; const r = cv.getBoundingClientRect(); S.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 2.2, f: 240, c: "#ffe2b4", p: 0, v: .02, z: 1, born: 1 }); if (S.length > 600) S.splice(S.findIndex(q => !q.born && q.z !== 1), 1); });
  new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(cv);
  const draw = () => {
    if (on && W) {
      ctx.clearRect(0, 0, W, H);
      const tl = window.MF_tilt || { x: 0, y: 0 }, tx0 = tl.x * 14, ty0 = tl.y * 10;
      const px = (mx - W / 2) * .01, py = (my - H / 2) * .01, near = [];
      for (const s of S) {
        s.p += s.v; const tw = .45 + Math.sin(s.p) * .35, x = s.x - (mx > -1e3 ? px * s.z * 3 : 0) + tx0 * s.z, y = s.y - (my > -1e3 ? py * s.z * 3 : 0) + ty0 * s.z;
        if (s.born) { s.born = Math.max(0, s.born - .02); ctx.fillStyle = `rgba(226,196,142,${s.born * .5})`; ctx.beginPath(); ctx.arc(x, y, 14 * s.born, 0, 6.28); ctx.fill(); }
        if (R) R.draw(ctx, x, y, s.f, s.c, s.f > 30 ? .82 + Math.sin(s.p) * .18 : 1);
        else { ctx.fillStyle = s.z === 1 ? `rgba(226,196,142,${.6 + tw * .4})` : `rgba(237,228,211,${tw * s.z + .1})`; ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.28); ctx.fill(); }
        const d = Math.hypot(x - mx, y - my); if (d < 170 && (!R || s.f > 8)) near.push([x, y, d]);
      }
      near.sort((a, b) => a[2] - b[2]); const pts = near.slice(0, 7);
      ctx.lineWidth = .7; ctx.globalAlpha = 1;
      for (let i = 0; i < pts.length; i++) { const [x, y, d] = pts[i]; ctx.strokeStyle = `rgba(196,154,90,${(1 - d / 170) * .55})`; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(x, y); ctx.stroke(); if (i) { ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(x, y); ctx.stroke(); } }
      if (!shoot && Math.random() < .003) shoot = { x: Math.random() * W * .7 + W * .2, y: Math.random() * H * .35, l: 1 };
      /* a meteor: thin, brightening then gone, as in the home sky */
      if (shoot) { const s = shoot, k = Math.sin(Math.min(1, 1 - s.l) * Math.PI); const g = ctx.createLinearGradient(s.x, s.y, s.x + 90, s.y - 37); g.addColorStop(0, `rgba(235,255,240,${k})`); g.addColorStop(1, "rgba(235,255,240,0)"); ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 90, s.y - 37); ctx.stroke(); s.x -= 6; s.y += 2.5; s.l -= .022; if (s.l <= 0) shoot = null; }
    }
    requestAnimationFrame(draw);
  };
  if (!reduce) requestAnimationFrame(draw); else { fit(); setTimeout(() => { if (R) { S.forEach(s => R.draw(ctx, s.x, s.y, s.f, s.c, 1)); ctx.globalAlpha = 1; return; } ctx.fillStyle = "rgba(237,228,211,.5)"; S.forEach(s => { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); }); }, 100); }
  return { shower() { for (let i = 0; i < 6; i++) setTimeout(() => { shoot = { x: Math.random() * W * .6 + W * .35, y: Math.random() * H * .4, l: 1 }; }, i * 260); } };
};
const skies = $$("canvas.sky").map(sky);

/* type S-T-A-Y anywhere: a small answer */
let typed = "";
addEventListener("keydown", e => { if (e.target.closest("input,textarea")) return; typed = (typed + e.key.toUpperCase()).slice(-4); if (typed === "STAY") { skies.forEach(s => s.shower()); toast("... - .- -.--   Message received."); playMorse("STAY", $("#beacon i"), $("#beaconT")); } });

if (!fine) $$(".hint").forEach(h => h.textContent = "Tap the sky to add a star.");
window.MF = { $, $$, C, STAR, MORSE, toast, watch, playMorse, reduce };
}

/* visitor counter: also count the moments that matter, when someone taps to WhatsApp or email */
document.addEventListener("click", e => { const a = e.target.closest?.("a[href]"); if (!a || !window.goatcounter?.count) return; const h = a.getAttribute("href"), kind = /wa\.me|whatsapp/i.test(h) ? "whatsapp" : h.startsWith("mailto:") ? "email" : /^https?:/.test(h) && !h.includes("mauricefrancis.com") ? "outbound" : ""; if (!kind) return; window.goatcounter.count({ path: `click-${kind}`, title: `${kind}: ${(a.textContent || "").trim().slice(0, 40)} (${location.pathname})`, event: true }); });

/* contact header: now and then someone walks past the lit window */
(() => { const lit = document.querySelector(".sky-head .lit"); if (!lit || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const pass = () => { if (!document.hidden) { lit.style.opacity = ".45"; setTimeout(() => lit.style.opacity = "", 160); } setTimeout(pass, 9000 + Math.random() * 14000); }; setTimeout(pass, 5000); })();
