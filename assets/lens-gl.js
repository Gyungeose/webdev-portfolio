/* Gravitational lensing of everything behind the black hole (Milky Way, stars, hills), per pixel, with WebGL.
   Point-mass lens: a ray seen at offset θ from the hole came from β = θ − θE²/θ. Only a disc around the hole is redrawn. */
window.NSLens = (() => {
  const make = (stage, before) => {
    const c = document.createElement("canvas"); c.className = "ns-fx"; c.setAttribute("aria-hidden", "true"); c.style.display = "none";
    stage.insertBefore(c, before);
    const gl = c.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) { c.remove(); return { ok: false }; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0,1);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D T;uniform float te,rp;
      void main(){vec2 th=(v-.5)*2.*rp;float r=max(length(th),.5);
        float k=1.-smoothstep(.62*rp,.92*rp,r);
        vec2 b=th-th/r*(te*te/r)*k;vec2 uv=b/(2.*rp)+.5;
        vec3 col=(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)?vec3(.01,.012,.02):texture2D(T,uv).rgb;
        float a=1.-smoothstep(.86*rp,rp,r);gl_FragColor=vec4(col*a,a);}`));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.remove(); return { ok: false }; }
    gl.useProgram(pr);
    const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const al = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([p, val]) => gl.texParameteri(gl.TEXTURE_2D, p, val));
    const uTe = gl.getUniformLocation(pr, "te"), uRp = gl.getUniformLocation(pr, "rp");
    const pc = document.createElement("canvas"), pg = pc.getContext("2d");
    let lost = false; c.addEventListener("webglcontextlost", e => { e.preventDefault(); lost = true; c.style.display = "none"; });
    return {
      ok: true, get alive() { return !lost; },
      /* sky: the 2D sky canvas (device px, scale D); land: the hills rasterised at the same scale. bx,by,te in CSS px. */
      render(sky, land, bx, by, te, D) {
        if (lost) return;
        const rp = Math.round(Math.min(420, Math.max(120, te * 5.2))), q = 1, n = Math.ceil(rp * 2 * q);
        if (pc.width !== n) { pc.width = pc.height = n; c.width = c.height = n; }
        pg.setTransform(1, 0, 0, 1, 0, 0); pg.fillStyle = "#04060c"; pg.fillRect(0, 0, n, n);
        const sx = (bx - rp) * D, sy = (by - rp) * D, sw = rp * 2 * D;
        pg.drawImage(sky, sx, sy, sw, sw, 0, 0, n, n);
        if (land) pg.drawImage(land, sx, sy, sw, sw, 0, 0, n, n);
        gl.viewport(0, 0, n, n); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pc);
        gl.uniform1f(uTe, te); gl.uniform1f(uRp, rp); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        const s = c.style; s.display = "block"; s.left = bx - rp + "px"; s.top = by - rp + "px"; s.width = s.height = rp * 2 + "px";
      },
      hide() { c.style.display = "none"; }
    };
  };
  return { make };
})();
