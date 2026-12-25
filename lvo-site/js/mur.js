// LVO · le mur de sites : 16 sites en 3D qui prennent le nom du visiteur. WebGL direct, sans bibliothèque.
(() => {
  const D = [["Café Ficelle","chaleureux",0,[0.036,0.1381,0.44,0.1927],[0.036,0.0266,0.1253,0.0229]],["Salon Mésange","chic",0,[0.036,0.2636,0.86,0.1545],[0.036,0.0266,0.1524,0.0229]],["Terrains Bourgeon","audacieux",0,[0.036,0.1749,0.42,0.2006],[0.036,0.0266,0.2042,0.0229]],["Rénovation Équerre","minimaliste",0,[0.036,0.1061,0.6,0.1344],[0.036,0.0266,0.1758,0.0229]],["Boulange du Quai","audacieux",1,[0.036,0.1631,0.42,0.2006],[0.036,0.0266,0.1821,0.0229]],["Atelier Frange","minimaliste",0,[0.036,0.1061,0.6,0.1344],[0.036,0.0266,0.1234,0.0229]],["Jardins Fougère","chic",0,[0.036,0.2636,0.86,0.1545],[0.036,0.0266,0.1651,0.0229]],["Toits Cornière","audacieux",0,[0.036,0.2083,0.42,0.1338],[0.036,0.0266,0.1547,0.0229]],["Table Brume","chic",0,[0.036,0.2401,0.86,0.1545],[0.036,0.0266,0.1305,0.0229]],["Studio Pivoine","chaleureux",0,[0.036,0.1819,0.44,0.1285],[0.036,0.0266,0.1564,0.0229]],["Verger Clairière","chaleureux",1,[0.036,0.1498,0.44,0.1927],[0.036,0.0266,0.1742,0.0229]],["Maison Solive","chic",0,[0.036,0.2636,0.86,0.1545],[0.036,0.0266,0.14,0.0229]],["Comptoir Thym","minimaliste",0,[0.036,0.1061,0.6,0.1344],[0.036,0.0266,0.1401,0.0229]],["Coupe Franche","audacieux",0,[0.036,0.1414,0.42,0.2675],[0.036,0.0266,0.1561,0.0229]],["Neige et Racines","minimaliste",0,[0.036,0.1061,0.6,0.2016],[0.036,0.0266,0.1452,0.0229]],["Cuisine Noyer","chaleureux",0,[0.036,0.1819,0.44,0.1285],[0.036,0.0266,0.1532,0.0229]]];
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ez = x => x * x * (3 - 2 * x);
  const TW = 480, TH = 611, RA = TH / TW, FT = { chaleureux: ['400', 'Young,serif', 1, 1.02], chic: ['500', 'Bodo,serif', 1, .94], audacieux: ['900', 'Archivo,sans-serif', .74, .9], minimaliste: ['600', 'Hanken,sans-serif', 1, .98] };
  // écrit un nom en grand dans l'image d'un site, avec la police de ce site
  const ecrit = (x, W, d, nom, ti, lg) => { const [g, f, sx, lh] = FT[d[1]], [L, T, w, h] = d[3], n = d[1] === 'audacieux' ? nom.toUpperCase() : nom, mots = n.split(/\s+/), HM = Math.max(h, .13) * W;
    x.textBaseline = 'alphabetic'; x.fillStyle = d[1] === 'chic' ? '#fff' : d[1] === 'audacieux' ? (d[2] ? '#15161c' : '#fff') : '#15161c'; x.font = `${g} 100px ${f}`; let best = [0, [n]];
    for (let k = 1; k <= Math.min(3, mots.length); k++) { // coupe en k lignes équilibrées
      const R = []; let r = mots.slice(); for (let i = k; i > 1; i--) { const tot = x.measureText(r.join(' ')).width; let a = 1; while (a < r.length - i + 1 && x.measureText(r.slice(0, a + 1).join(' ')).width < tot / i * 1.16) a++; R.push(r.slice(0, a).join(' ')); r = r.slice(a); } R.push(r.join(' '));
      const s = Math.min(w * W / (Math.max(...R.map(q => x.measureText(q).width)) * sx) * 100, HM / (k * lh), W * .15); if (s > best[0]) best = [s, R]; }
    const [s, R] = best, y0 = d[1] === 'chic' ? (T + h) * W - R.length * s * lh : T * W + (HM - R.length * s * lh) * (d[1] === 'minimaliste' ? 0 : .5); x.font = `${g} ${s}px ${f}`; R.forEach((q, i) => { x.save(); x.translate(L * W, y0 + s * lh * i + s * .82); x.scale(sx, 1); x.fillText(q, 0, 0); x.restore(); });
    x.font = `${g} ${W * .021}px ${f}`; x.save(); x.translate(d[4][0] * W, (d[4][1] + d[4][3] * .78) * W); x.scale(sx, 1); x.fillText(n, 0, 0); x.restore(); };
  const VS = `attribute vec2 a;uniform vec3 P,T;uniform vec2 Z,F;uniform mat3 R;uniform float fl,vi,k,br,sy;uniform vec4 C;varying vec2 u;varying float d,l;varying vec2 s;
void main(){u=a;vec2 q=a-.5;float c=cos(fl),n=sin(fl);vec3 p=vec3(q.x*Z.x*c,q.y*Z.y,-q.x*Z.x*n);p+=P;p.z+=p.x*p.x*.045*br-vi*cos(p.y*.55)*.9;p=R*p+T;float w=max(-p.z,.02);vec2 e=vec2(p.x*F.x,p.y*F.y)/w;s=e;e.y+=sy;vec2 g=C.xy+q*C.zw;float W=mix(w,1.,k);d=w;l=c;gl_Position=vec4(mix(e,g,k)*W,0.,W);if(-p.z<.15&&k<.5)gl_Position=vec4(9.,9.,9.,1.);}`;
  const FS = `precision highp float;varying vec2 u,s;varying float d,l;uniform sampler2D I;uniform float al,k,cr,pr,ec;uniform vec2 px;uniform vec3 bl;
void main(){vec3 c=texture2D(I,vec2(u.x,(1.-u.y)*cr)).rgb;vec2 q=abs(u-.5)*px-px*.5+px.x*mix(.035,.014,k);float r=px.x*mix(.035,.014,k);float z=length(max(q,0.))-r;float m=1.-smoothstep(-1.2,.6,z);
float o=mix(pr>.5?smoothstep(-.06,.34,s.y):smoothstep(.02,.42,s.x+max(s.y-.25,0.)*.75),1.,smoothstep(.1,.36,k));float f=smoothstep(5.5,12.5,d)*(1.-k)*.8;c=mix(c,bl,f);c*=mix(.55+.45*l,1.,k);c+=(1.-k)*.10*smoothstep(.16,.0,abs(u.x*.8+u.y*.5-ec));float A=m*al*o;gl_FragColor=vec4(c*A,A);}`;
  self.MUR = (cv, o) => {
    const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(x); return x; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw gl.getProgramInfoLog(pg); gl.useProgram(pg);
    const U = {}; for (const n of ['P', 'T', 'Z', 'F', 'R', 'fl', 'vi', 'k', 'br', 'C', 'al', 'cr', 'pr', 'ec', 'px', 'bl', 'sy']) U[n] = gl.getUniformLocation(pg, n);
    const NY = 10, NX = 6, V = []; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) V.push((x + i) / NX, (y + j) / NY); const nb = V.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); const la = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform3f(U.bl, .122, .208, .941);
    const base = document.documentElement.dataset.base || '', X = [], tmp = document.createElement('canvas'), tx = tmp.getContext('2d');
    const tex = (t, W, H, d, im, nom) => { tmp.width = W; tmp.height = H; tx.drawImage(im, 0, 0, W, H); ecrit(tx, W, d, nom); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, tmp); };
    const cree = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
    let nom = '', W = 0, H = 0, por = false, dpr = 1, mx = 0, my = 0, cx = 0, cy = 0, vit = 0, dy = 0, t0 = 0, vivant = true, prev = 0;
    const charge = (f, fin) => { const i = new Image; i.onload = () => i.decode().catch(() => {}).then(() => fin(i)); i.src = `${base}img/mur/${f}.webp`; };
    const pol = Promise.all(['400 40px Young', '500 40px Bodo', '900 40px Archivo', '600 40px Hanken'].map(f => document.fonts.load(f).catch(() => {})));
    D.forEach((d, i) => { X[i] = { t: cree(), im: null, n: null }; pol.then(() => charge(i + 1, im => { X[i].im = im; X[i].v = performance.now(); peins(i, nom); })); });
    const G = { t: cree(), im: null, i: o.vol ?? -1, n: null }; if (G.i >= 0) pol.then(() => setTimeout(() => charge('g' + (G.i + 1), im => { G.im = im; }), 500));
    const peins = (i, n) => { const x = X[i]; if (!x.im || x.n === n) return; x.n = n; tex(x.t, TW, TH, D[i], x.im, n || D[i][0]); };
    // les tuiles : 6 colonnes de 4, l'image change d'une colonne à l'autre
    const Q = []; for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) Q.push({ c, r, i: ((c + 1) * 4 + r + (c > 3 ? 2 : 0)) % 16, f: 0, fd: -1 });
    const vol = G.i >= 0 ? Q.filter(q => q.i === G.i).sort((a, b) => Math.abs(a.c - 2.5) - Math.abs(b.c - 2.5))[0] : null;
    const taille = () => { W = innerWidth; H = innerHeight; por = W < 941; dpr = Math.min(devicePixelRatio || 1, por ? 1.75 : 1.5); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; gl.viewport(0, 0, cv.width, cv.height); }; taille(); addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 130 || !por) taille(); });
    if (o.souris) addEventListener('pointermove', e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; }, { passive: true });
    let ly = scrollY; const DX = 1.12, DY = RA * 1.09;
    const R3 = (x, y, z) => { const [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)]; return [c * e, b * d * e + a * f, -a * d * e + b * f, -c * f, -b * d * f + a * e, a * d * f + b * e, d, -b * c, a * c]; };
    const dessine = now => {
      if (!vivant) return; requestAnimationFrame(dessine); const dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now; const { k, r, vu } = o.etat(); cv.style.visibility = vu ? 'visible' : 'hidden'; if (!vu || document.hidden) { ly = scrollY; return; } if (!t0) t0 = now;
      const v = (scrollY - ly) / Math.max(dt, .008) / 1000; ly = scrollY; vit += (cl(v, -3, 3) * .16 - vit) * .12; cx += (mx - cx) * .06; cy += (my - cy) * .06; dy += dt * (.16 + Math.abs(vit) * 1.6) * (o.calme ? 0 : 1);
      gl.clear(gl.COLOR_BUFFER_BIT); const e = ez(k), as = W / H, f = por ? 2.15 : 2.35;
      gl.uniformMatrix3fv(U.R, false, por ? R3(-.34 + cy * .1, .3 + cx * .2, .2) : R3(-.2 + cy * .16, -.56 + cx * .22, -.13)); gl.uniform3f(U.T, por ? .1 : 1.55, por ? 1.5 : .05, (por ? -7.4 : -5.5) + e * (por ? 4 : 3.4)); gl.uniform2f(U.F, f / as, f); gl.uniform1f(U.vi, vit); gl.uniform1f(U.sy, o.fixe ? scrollY / H * 2 : 0); gl.uniform1f(U.pr, por ? 1 : 0); gl.uniform1f(U.br, 1); gl.uniform1f(U.ec, ((now / 1000 * .22) % 1) * 3.4 - 1);
      const lot = Q.slice().sort((a, b) => (a === vol) - (b === vol));
      for (const q of lot) { const x = X[q.i]; if (!x.im) continue; const est = q === vol; let kk = 0;
        // retournement : le nom change quand la tuile est de profil
        if (q.fd >= 0) { const p = cl((now - q.fd) / 620); if (p >= .5) q.nn !== undefined && (peins(q.i, q.nn), q.nn = undefined); q.f = p < .5 ? ez(p * 2) * Math.PI / 2 : -(1 - ez(p * 2 - 1)) * Math.PI / 2; if (p >= 1) { q.fd = -1; q.f = 0; } }
        const en = o.calme ? 1 : 1 - Math.pow(1 - cl((now - Math.max(x.v, t0) - (q.c * 90 + q.r * 60)) / 1300), 4); if (en <= 0) continue;
        const s = q.c % 2 ? -1 : 1, HT = 4 * DY; let y = q.r * DY + s * dy + q.c * .37; y = ((y % HT) + HT) % HT - HT / 2 + DY * .5; if (est) { if (k < .015) q.y0 = y; else y = q.y0 ??= y; } const px = (q.c - 2.5) * DX * (1 + e * .5);
        if (est) { kk = e; if (k > .02 && G.im && G.n !== nom) { G.n = nom; tex(G.t, 1100, 1400, D[G.i], G.im, nom || D[G.i][0]); } }
        gl.bindTexture(gl.TEXTURE_2D, est && k > .02 && G.im ? G.t : x.t); gl.uniform3f(U.P, px, y * (1 + e * .35) - (1 - en) * 2.6, (1 - en) * -2.4 + (est ? 0 : e * ((q.c * 7 + q.r * 5) % 5) * .5)); gl.uniform2f(U.Z, 1, RA); gl.uniform1f(U.fl, (q.f + (1 - en) * 1.1) * (1 - kk)); gl.uniform1f(U.k, kk);
        const rc = r || { x: 0, y: 0, w: 1, h: 1 }; gl.uniform4f(U.C, (rc.x + rc.w / 2) / W * 2 - 1 + (por ? 0 : Math.sin(Math.PI * kk) * .55), 1 - (rc.y + rc.h / 2) / H * 2, rc.w / W * 2, rc.h / H * 2); const ch = mix(1, cl(rc.h / rc.w / RA, 0, 1), kk); gl.uniform1f(U.cr, ch); gl.uniform2f(U.px, mix(300, rc.w, kk), mix(300 * RA, rc.h, kk));
        gl.uniform1f(U.al, est ? cl(en * 1.6) * (1 - cl((k - .965) / .035)) : cl(en * 1.6) * (1 - cl(e * 1.7 - .25))); gl.drawArrays(gl.TRIANGLES, 0, nb); } };
    requestAnimationFrame(dessine); cv.addEventListener('webglcontextlost', () => { vivant = false; cv.style.display = 'none'; o.perdu?.(); });
    return { // vague : toutes les tuiles se retournent en partant d'un coin
      nom: (n, vague) => { nom = n; const now = performance.now(); if (!vague || o.calme) { D.forEach((d, i) => setTimeout(() => nom === n && peins(i, n), i * 9)); Q.forEach(q => q.nn = undefined); return; } Q.forEach(q => { q.nn = n; q.fd = now + (q.c * 85 + q.r * 70); }); } };
  };
})();
