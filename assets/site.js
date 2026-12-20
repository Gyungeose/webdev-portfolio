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
<div class="base"><span>© ${new Date().getFullYear()} Maurice Francis</span><span>Web design · Based in Grenada, working anywhere</span></div>
</div></footer><div class="toast" id="toast" role="status"></div>`;
let tt; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3000); };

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
  const c = document.createElement("div"); c.className = "cur"; c.setAttribute("aria-hidden", "true"); c.innerHTML = "<span></span>"; document.body.append(c);
  let x = -100, y = -100, tx = x, ty = y, k = 1, tk = 1;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; const t = e.target, v = t.closest?.("[data-cursor]"), l = t.closest?.("a,button,label,input,textarea,[role=tab]"), txt = t.closest?.("input,textarea");
    c.classList.toggle("view", !!v); c.classList.toggle("link", !v && !!l && !txt); c.classList.toggle("hide", !!txt); c.classList.toggle("on-parch", !!t.closest?.(".parch,.receipt")); $("span", c).textContent = v ? v.dataset.cursor : ""; });
  document.addEventListener("pointerleave", () => c.classList.add("hide")); document.addEventListener("pointerenter", () => c.classList.remove("hide"));
  addEventListener("pointerdown", () => { tk = .7; }); addEventListener("pointerup", () => { tk = 1; });
  const loop = () => { x += (tx - x) * .2; y += (ty - y) * .2; k += (tk - k) * .3; c.style.transform = `translate(${x}px,${y}px) scale(${k.toFixed(3)})`; requestAnimationFrame(loop); }; loop();
}

/* starfield: stars join into constellations around the cursor; click to place a star */
const sky = cv => {
  const ctx = cv.getContext("2d"), host = cv.parentElement; let W, H, D = Math.min(devicePixelRatio || 1, 2), mx = -1e3, my = -1e3, on = true, S = [], shoot = null;
  const fit = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0); const n = Math.min(150, Math.round(W * H / 9000)); while (S.length < n) S.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, v: .004 + Math.random() * .01, z: Math.random() * .6 + .2 }); };
  new ResizeObserver(fit).observe(cv);
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  host.addEventListener("pointerleave", () => { mx = my = -1e3; });
  host.addEventListener("click", e => { if (e.target.closest("a,button")) return; const r = cv.getBoundingClientRect(); S.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 2.2, p: 0, v: .02, z: 1, born: 1 }); if (S.length > 220) S.shift(); });
  new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(cv);
  const draw = () => {
    if (on && W) {
      ctx.clearRect(0, 0, W, H);
      const px = (mx - W / 2) * .01, py = (my - H / 2) * .01, near = [];
      for (const s of S) {
        s.p += s.v; const tw = .45 + Math.sin(s.p) * .35, x = s.x - (mx > -1e3 ? px * s.z * 3 : 0), y = s.y - (my > -1e3 ? py * s.z * 3 : 0);
        if (s.born) { s.born = Math.max(0, s.born - .02); ctx.fillStyle = `rgba(226,196,142,${s.born * .5})`; ctx.beginPath(); ctx.arc(x, y, 14 * s.born, 0, 6.28); ctx.fill(); }
        ctx.fillStyle = s.z === 1 ? `rgba(226,196,142,${.6 + tw * .4})` : `rgba(237,228,211,${tw * s.z + .1})`; ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.28); ctx.fill();
        const d = Math.hypot(x - mx, y - my); if (d < 170) near.push([x, y, d]);
      }
      near.sort((a, b) => a[2] - b[2]); const pts = near.slice(0, 7);
      ctx.lineWidth = .7;
      for (let i = 0; i < pts.length; i++) { const [x, y, d] = pts[i]; ctx.strokeStyle = `rgba(196,154,90,${(1 - d / 170) * .55})`; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(x, y); ctx.stroke(); if (i) { ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(x, y); ctx.stroke(); } }
      if (!shoot && Math.random() < .003) shoot = { x: Math.random() * W * .7 + W * .2, y: Math.random() * H * .35, l: 1 };
      if (shoot) { const s = shoot; const g = ctx.createLinearGradient(s.x, s.y, s.x + 120, s.y - 50); g.addColorStop(0, `rgba(237,228,211,${s.l})`); g.addColorStop(1, "rgba(237,228,211,0)"); ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 120, s.y - 50); ctx.stroke(); s.x -= 9; s.y += 3.8; s.l -= .02; if (s.l <= 0) shoot = null; }
    }
    requestAnimationFrame(draw);
  };
  if (!reduce) requestAnimationFrame(draw); else { fit(); setTimeout(() => { ctx.fillStyle = "rgba(237,228,211,.5)"; S.forEach(s => { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); }); }, 100); }
  return { shower() { for (let i = 0; i < 6; i++) setTimeout(() => { shoot = { x: Math.random() * W * .6 + W * .35, y: Math.random() * H * .4, l: 1 }; }, i * 260); } };
};
const skies = $$("canvas.sky").map(sky);

/* type S-T-A-Y anywhere: a small answer */
let typed = "";
addEventListener("keydown", e => { if (e.target.closest("input,textarea")) return; typed = (typed + e.key.toUpperCase()).slice(-4); if (typed === "STAY") { skies.forEach(s => s.shower()); toast("... - .- -.--   Message received."); playMorse("STAY", $("#beacon i"), $("#beaconT")); } });

if (!fine) $$(".hint").forEach(h => h.textContent = "Tap the sky to add a star.");
window.MF = { $, $$, C, STAR, MORSE, toast, watch, playMorse, reduce };
}
