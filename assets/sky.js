/* Shared sky engine: physically-inspired stars, gravitational lensing and a thin-disk black hole */
window.SKY = (() => {
const TYPES = [["#9bb0ff", .05], ["#aabfff", .08], ["#cad7ff", .14], ["#f8f7ff", .2], ["#fff4ea", .22], ["#ffd2a1", .19], ["#ffb56c", .12]];
const pick = () => { let r = Math.random(), a = 0; for (const [c, w] of TYPES) { a += w; if (r < a) return c; } return "#fff4ea"; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgba = (h, a) => `rgba(${rgb(h).join(",")},${a})`;
const sprites = {};
/* a star's image is a point spread: a hot core and a soft halo, no hard edge */
const sprite = c => { if (sprites[c]) return sprites[c]; const s = document.createElement("canvas"); s.width = s.height = 64; const g = s.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "#ffffff"); gr.addColorStop(.05, rgba(c, 1)); gr.addColorStop(.12, rgba(c, .45)); gr.addColorStop(.3, rgba(c, .08)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return sprites[c] = s; };
/* magnitudes: many faint stars, few bright ones; flux from magnitude */
const star = R => { const m = 6.5 * Math.pow(Math.random(), .26), f = Math.pow(10, -.4 * (m - 6.5)); return { r: Math.sqrt(Math.random()) * R, a: Math.random() * 6.283, f, c: pick(), tw: Math.random() * 6.283, tr: 2 + Math.random() * 4 }; };
const draw = (ctx, x, y, f, c, al, sx = 1, ang = 0) => {
  if (al <= 0) return;
  if (f < 4 && sx < 1.3) { ctx.globalAlpha = Math.min(1, f / 4) * .9 * al; ctx.fillStyle = c; ctx.fillRect(x - .55, y - .55, 1.1, 1.1); return; }
  const z = 3 + Math.log2(Math.max(1, f)) * 2.1; ctx.globalAlpha = Math.min(1, al * (.55 + Math.log2(Math.max(1, f)) * .06));
  if (sx === 1) { ctx.drawImage(sprite(c), x - z / 2, y - z / 2, z, z); return; }
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sx, 1 / Math.sqrt(sx)); ctx.drawImage(sprite(c), -z / 2, -z / 2, z, z); ctx.restore();
};
/* point-mass lens: every star has two images, one outside the Einstein ring and one inside, magnified and stretched along the ring */
const lens = (bx, by, TE, Sh, x, y) => {
  if (TE < .5) return [[x, y, 1, 1, 0]];
  const dx = x - bx, dy = y - by, b = Math.hypot(dx, dy) || .01;
  if (b > TE * 14) return [[x, y, 1, 1, 0]];
  const u = b / TE, s = Math.sqrt(u * u + 4), tp = TE * (u + s) / 2, tm = TE * (s - u) / 2, mp = (u * u + 2) / (2 * u * s) + .5, mm = mp - 1, ux = dx / b, uy = dy / b, tang = Math.atan2(dy, dx) + Math.PI / 2;
  const out = [[bx + ux * tp, by + uy * tp, Math.min(mp, 12), Math.min(tp / Math.max(b, 1), 8), tang]];
  if (tm > Sh * 1.04 && mm > .02) out.push([bx - ux * tm, by - uy * tm, Math.min(mm, 10), Math.min(tm / Math.max(b, 1) * 2, 8), tang]);
  return out;
};
/* accretion disk particles, in units of the shadow radius: inner edge near the innermost stable orbit */
const mix = (a, b, k) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
/* Doppler: the side moving toward us is brighter and bluer, the receding side dimmer and redder; inner gas is also redshifted by gravity */
const shade = (r, cosp) => { const beta = Math.min(.6, .62 / Math.sqrt(r)), g = 1 / Math.sqrt(1 - beta * beta), d = 1 / (g * (1 - beta * -cosp)), grav = Math.sqrt(Math.max(.05, 1 - 1.05 / r)), I = Math.pow(d, 3) * grav * Math.pow(1.25 / r, 1.3); const k = Math.max(0, Math.min(1, (d * grav - .55) / .9)); return [I, k < .5 ? mix("#c8501e", "#ffe2b4", k * 2) : mix("#ffe2b4", "#e6eeff", (k - .5) * 2)]; };
let hc = null, hcF = 0;
/* the hole is drawn into its own small canvas, refreshed every other frame, then stamped onto the sky */
const hole = (ctx, x, y, S, t, k) => {
  if (k < .01 || S < 1) return;
  const pad = Math.ceil(S * 4.6), sz = pad * 2, dpr = Math.min(devicePixelRatio || 1, 1.5);
  if (!hc || hc.sz !== sz) { hc = document.createElement("canvas"); hc.width = hc.height = Math.ceil(sz * dpr); hc.sz = sz; hc.g = hc.getContext("2d"); hc.g.setTransform(dpr, 0, 0, dpr, 0, 0); hcF = 0; }
  if (hcF++ % 2 === 0 || Math.abs((hc.k || 0) - k) > .02) { hc.g.clearRect(0, 0, sz, sz); holeDraw(hc.g, pad, pad, S, t, k); hc.k = k; }
  ctx.globalAlpha = 1; ctx.drawImage(hc, x - pad, y - pad, sz, sz);
};
const holeDraw = (ctx, x, y, S, t, k) => {
  if (k < .01 || S < 1) return; const ci = .11, N = 72, RINGS = 18;
  const rings = Array.from({ length: RINGS }, (_, i) => 1.16 + Math.pow(i / (RINGS - 1), 1.5) * 3.1);
  /* each ring is drawn as short segments; brightness comes from Doppler beaming, gravitational redshift and a slowly orbiting texture */
  const seg = (pass) => { for (const r of rings) { const w = .9 * Math.pow(r, -1.5), fade = Math.min(1, (4.26 - r) / .9); for (let j = 0; j < N; j++) {
    const p0 = j / N * 6.283, p1 = (j + 1.02) / N * 6.283, pm = (p0 + p1) / 2, s0 = Math.sin(pm); if ((pass === "near") !== (s0 >= 0) && pass !== "arch") continue; if (pass === "arch" && s0 >= 0) continue;
    const [I0, col] = shade(r, Math.cos(pm)), tex = .7 + .3 * Math.sin(pm * 7 - t * w * 7 + r * 5) * Math.sin(pm * 3 + t * w * 2.3 + r * 9), I = I0 * tex * fade;
    let ax, ay, bx2, by2, lw;
    if (pass === "arch") { ctx.lineCap = "butt"; const rr = S * (1.05 + (r - 1.16) * .42); ctx.globalAlpha = Math.min(1, I * .6 * k); ctx.strokeStyle = col; ctx.lineWidth = S * .06; ctx.beginPath(); ctx.arc(x, y, rr, p0, p1); ctx.stroke();
      if (r < 2.1) { ctx.globalAlpha = Math.min(1, I * .16 * k); ctx.lineWidth = S * .035; ctx.beginPath(); ctx.arc(x, y, rr * .97, -p1, -p0); ctx.stroke(); } continue; }
    if (pass === "far" && Math.abs(Math.cos(pm) * r) < 1) continue;
    ctx.lineCap = "butt"; ctx.globalAlpha = Math.min(1, I * .65 * k); ctx.strokeStyle = col; ctx.lineWidth = S * .13; ctx.beginPath(); ctx.ellipse(x, y, r * S, r * S * ci, 0, p0, p1); ctx.stroke(); } } };
  ctx.save(); ctx.lineCap = "round"; ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(x, y, S, x, y, S * 5); glow.addColorStop(0, `rgba(255,190,130,${.1 * k})`); glow.addColorStop(1, "rgba(255,190,130,0)"); ctx.globalAlpha = 1; ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, S * 5, 0, 6.283); ctx.fill();
  seg("far"); seg("arch");
  ctx.restore();
  /* the shadow: no light escapes from inside the photon sphere */
  ctx.globalAlpha = 1; ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(x, y, S, 0, 6.283); ctx.fill();
  ctx.save(); ctx.lineCap = "round"; ctx.globalCompositeOperation = "lighter";
  /* photon ring: light that orbited the hole before escaping */
  ctx.strokeStyle = `rgba(255,236,210,${.85 * k})`; ctx.lineWidth = Math.max(.8, S * .03); ctx.beginPath(); ctx.arc(x, y, S * 1.012, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = `rgba(255,214,170,${.18 * k})`; ctx.lineWidth = S * .07; ctx.beginPath(); ctx.arc(x, y, S * 1.035, 0, 6.283); ctx.stroke();
  seg("near");
  ctx.restore(); ctx.globalAlpha = 1;
};
/* a generated Milky Way: a soft band with a brighter core, fine fractal structure and thin dark dust filaments, kept quiet */
const hash = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; };
const milky = (R, peak = .13) => {
  const SW = Math.min(1100, Math.round(R * .75)), SH = Math.round(SW * .24), strip = document.createElement("canvas"); strip.width = SW; strip.height = SH;
  const sg = strip.getContext("2d"), img = sg.createImageData(SW, SH), d = img.data, seed = Math.random() * 100;
  for (let j = 0; j < SH; j++) for (let i = 0; i < SW; i++) {
    const u = i / SW, v = (j / SH) * 2 - 1;
    const bulge = Math.exp(-(((u - .56) / .11) ** 2)), sig = .3 + .16 * bulge + .05 * Math.sin(u * 9 + seed);
    const edge = Math.min(1, Math.min(u, 1 - u) / .14);
    let B = Math.exp(-((v / sig) ** 2)) * edge * edge;
    if (B < .01) continue;
    const n = fbm(u * 7 + seed, v * 2.2 + seed), fine = fbm(u * 40 + 40, v * 14 + seed, 3), grain = hash(i, j * 7 + 3);
    B *= (.4 + .6 * n) * (.55 + .9 * fine * fine) * (.75 + .5 * grain) * (1 + 1.5 * bulge * Math.exp(-((v / .5) ** 2)));
    const w = fbm(u * 3 + 9, v * 3 + seed, 3) * 1.6, rid = 1 - Math.abs(fbm(u * 10 + w, v * 6 + seed + 7, 4) * 2 - 1), dust = Math.max(0, Math.min(1, (rid - .78) / .12)) * Math.exp(-((v / .38) ** 2));
    B *= 1 - .8 * dust;
    const warm = Math.min(1, bulge * 1.3 + .25) * (1 - Math.abs(v) * .6), a = Math.min(1, B * peak * 1.6);
    const k = (j * SW + i) * 4; d[k] = 190 + 60 * warm - 25 * dust; d[k + 1] = 200 + 28 * warm - 35 * dust; d[k + 2] = 232 - 30 * warm - 40 * dust; d[k + 3] = a * 255;
  }
  sg.putImageData(img, 0, 0);
  for (let q = 0; q < SW * 6; q++) { const i = Math.random() * SW, v = (Math.random() * 2 - 1) * Math.random(), j = (v + 1) / 2 * SH, u = i / SW, dens = Math.exp(-((v / .35) ** 2)) * Math.min(1, Math.min(u, 1 - u) / .14); if (Math.random() > dens) continue; sg.fillStyle = `rgba(240,236,228,${(.15 + Math.random() * .35) * peak * 4})`; sg.fillRect(i, j, .6, .6); }
  const c = document.createElement("canvas"); c.width = c.height = R * 2; const g = c.getContext("2d"); g.translate(R, R); g.rotate(-.6); g.imageSmoothingQuality = "high";
  const w = R * 2.3, h = w * SH / SW; g.drawImage(strip, -w / 2, -h / 2 + R * .2, w, h); c.R = R; c.photo = true; return c;
};
/* the real Milky Way (ESO/S. Brunier, CC BY 4.0), laid diagonally across a square the sky can turn */
const photo = (img, R) => { const c = document.createElement("canvas"); c.width = c.height = R * 2; const g = c.getContext("2d"); g.translate(R, R); g.rotate(-.6); const w = R * 2.3, h = w * img.height / img.width; g.globalAlpha = .5; g.drawImage(img, -w / 2, -h / 2 + R * .2, w, h); c.R = R; c.photo = true; return c; };
return { star, draw, lens, hole, milky, photo, sprite, rgba };
})();
