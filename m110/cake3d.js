/* LVO m110 · atelier de gâteaux 3D (three.js r128). Tout est modelé par code : crème pochée, étages, bento, cupcakes, cake pops, biscuits, gâteau au miel. */
(function () {
  'use strict';
  var T = THREE, PI = Math.PI, TAU = PI * 2;
  var C = function (h) { return new T.Color(h).convertSRGBToLinear(); };
  var C0 = function (h) { return new T.Color(h); };
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var ss = function (a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  var back = function (x) { x = cl(x); var c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  var seedV = 7, rnd = function () { seedV = (seedV * 16807) % 2147483647; return (seedV & 0xfffffff) / 0x10000000; };

  /* ---------- textures ---------- */
  function cv(w, h, f) { var c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
  function tex(c, srgb, rx, ry) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }
  var TX = {};
  function initTex() {
    seedV = 11;
    TX.cream = tex(cv(512, 256, function (g, w, h) { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (var i = 0; i < 420; i++) { var y = rnd() * h, l = 60 + rnd() * 300, v = rnd() > .5 ? 255 : 0; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (.02 + rnd() * .05) + ')'; var x = rnd() * w; g.fillRect(x, y, l, 1 + rnd() * 3); g.fillRect(x - w, y, l, 1 + rnd() * 3); } }), 0, 2, 1);
    TX.crumb = tex(cv(256, 256, function (g, w, h) { g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, w, h); for (var i = 0; i < 2600; i++) { var v = rnd() * 255 | 0; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.5)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, .6 + rnd() * 2.6, 0, TAU); g.fill(); } }), 0, 5, 1);
    TX.nu = tex(cv(1024, 256, function (g, w, h) { g.clearRect(0, 0, w, h); for (var i = 0; i < 560; i++) { var y = rnd() * h, l = 80 + rnd() * 260, x = rnd() * w, a = .05 + rnd() * .3; g.fillStyle = 'rgba(255,255,255,' + a + ')'; var t = 2 + rnd() * 9; g.fillRect(x, y, l, t); g.fillRect(x - w, y, l, t); } g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, 0, w, h * .10); }), 0);
    TX.shadow = tex(cv(256, 256, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(0,0,0,.5)'); r.addColorStop(.45, 'rgba(0,0,0,.2)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }));
    TX.glow = tex(cv(128, 128, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,214,140,.85)'); r.addColorStop(.3, 'rgba(255,170,70,.28)'); r.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }), 1);
  }

  /* ---------- géométries ---------- */
  function geo(pos, idx, uv, col) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); if (col) g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); if (idx) g.setIndex(idx); g.computeVertexNormals(); return g; }
  function seam(g, rows, cols) { var n = g.attributes.normal; for (var i = 0; i < rows; i++) { var a = i * cols, b = a + cols - 1; var x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g; }
  function piped(prof, rid, dep, tw, nt, na) {
    var p = [], ix = [], i, j;
    for (i = 0; i <= nt; i++) { var t = i / nt, q = prof(t); for (j = 0; j <= na; j++) { var a = j / na * TAU, r = q[0] * (1 - dep * (.5 - .5 * Math.cos(rid * (a + tw * t)))); p.push(Math.cos(a) * r, q[1], Math.sin(a) * r); } }
    for (i = 0; i < nt; i++) for (j = 0; j < na; j++) { var A = i * (na + 1) + j, B = A + na + 1; ix.push(A, B, A + 1, B, B + 1, A + 1); }
    return seam(geo(p, ix), nt + 1, na + 1);
  }
  var G = {};
  function merge(list) {
    var pos = [], nor = [], col = [], idx = [], off = 0;
    list.forEach(function (o) {
      var g = o.g.clone(); if (o.m) g.applyMatrix4(o.m); var c = C(o.c), P = g.attributes.position, N = g.attributes.normal, V = o.vc && g.attributes.color, i;
      for (i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); if (V) col.push(V.getX(i), V.getY(i), V.getZ(i)); else col.push(c.r, c.g, c.b); }
      if (g.index) for (i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off); else for (i = 0; i < P.count; i++) idx.push(i + off);
      off += P.count;
    });
    var r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); r.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); r.setAttribute('color', new T.Float32BufferAttribute(col, 3)); r.setIndex(idx); return r;
  }
  function M(x, y, z, rx, ry, rz, s, sy, sz) { return new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0)), new T.Vector3(s || 1, sy || s || 1, sz || s || 1)); }
  function initGeo() {
    G.shell = piped(function (t) { return [.5 * Math.pow(Math.sin(PI * Math.pow(t, .52)), .75) * (1 - .3 * t) + .001, t * 1.25 - .3]; }, 7, .34, .5, 12, 28);
    G.kiss = piped(function (t) { return [t < .08 ? .5 * Math.sqrt(t / .08) : .5 * Math.pow(1 - (t - .08) / .92, .72) + .001, Math.pow(t, 1.15) * .95]; }, 7, .36, .9, 14, 35);
    G.rosette = (function () { var L = []; for (var k = 0; k < 13; k++) { var a = k * .95, r = .06 + k * .031; L.push({ g: G.shell, m: M(Math.cos(a) * r, .14 - k * .006, Math.sin(a) * r, PI / 2, 0, -a, .3), c: '#ffffff' }); } return merge(L); })();
    G.cherry = function (c) { var s = new T.SphereGeometry(.17, 22, 18), p = s.attributes.position; for (var i = 0; i < p.count; i++) { var x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = Math.hypot(x, z); if (y > 0) p.setY(i, y - .07 * Math.exp(-d * d * 260)); } s.computeVertexNormals(); var st = new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0, .1, 0), new T.Vector3(.02, .3, 0), new T.Vector3(.13, .47, .03)), 8, .011, 5); return merge([{ g: s, m: M(0, .15, 0), c: c || '#a80a1c' }, { g: st, m: M(0, .13, 0), c: '#5d6b25' }]); };
    G.berry = function () { var pr = []; for (var i = 0; i <= 14; i++) { var t = i / 14; pr.push(new T.Vector2(.001 + .165 * Math.pow(Math.sin(PI * Math.pow(t, .72)), .85), t * .36)); } var b = new T.LatheGeometry(pr, 18); var L = [{ g: b, c: '#d3182b' }]; var sd = new T.SphereGeometry(.011, 5, 4); for (var k = 0; k < 46; k++) { var t2 = .12 + .74 * k / 46, a = k * 2.4, r = .165 * Math.pow(Math.sin(PI * Math.pow(t2, .72)), .85) + .002; L.push({ g: sd, m: M(Math.cos(a) * r, t2 * .36, Math.sin(a) * r, 0, 0, 0, 1, 1.5), c: '#f3c75a' }); } return merge(L); };
    G.rasp = function () { var L = [], sp = new T.SphereGeometry(.04, 8, 6); for (var r = 0; r < 5; r++) { var n = [9, 9, 8, 6, 3][r], R = [.1, .105, .09, .062, .028][r]; for (var i = 0; i < n; i++) { var a = (i + r * .5) / n * TAU; L.push({ g: sp, m: M(Math.cos(a) * R, .04 + r * .045, Math.sin(a) * R), c: r % 2 ? '#b8173a' : '#c81f45' }); } } return merge(L); };
    G.blue = function () { return merge([{ g: new T.SphereGeometry(.09, 16, 12), m: M(0, .08, 0), c: '#2c3768' }, { g: new T.TorusGeometry(.028, .012, 6, 10), m: M(0, .165, 0, PI / 2), c: '#1d2547' }]); };
    G.petal = function (w, h, r0, fl) { var p = [], ix = [], n = 8, m = 6; for (var i = 0; i <= m; i++) for (var j = 0; j <= n; j++) { var v = i / m, u = j / n * 2 - 1, a = u * w, R = r0 + fl * v * v + .035 * v * v * u * u; p.push(Math.sin(a) * R, h * v * (1 - .3 * u * u * v), Math.cos(a) * R); } for (i = 0; i < m; i++) for (j = 0; j < n; j++) { var A = i * (n + 1) + j, B = A + n + 1; ix.push(A, B, A + 1, B, B + 1, A + 1); } return geo(p, ix); };
    G.rose = function (c, c2) { var L = [], k, i, A = C(c), B = C(c2); [[3, 1.2, .3, .035, .0], [3, 1.15, .315, .07, .025], [4, 1.0, .3, .1, .07], [5, .85, .25, .125, .14], [6, .75, .18, .14, .2]].forEach(function (q, l) { for (i = 0; i < q[0]; i++) { var g = G.petal(q[1], q[2], q[3], q[4]); var P = g.attributes.position, co = []; for (k = 0; k < P.count; k++) { var v = cl(P.getY(k) / q[2]); v = v * v * .6; co.push(A.r + (B.r - A.r) * v, A.g + (B.g - A.g) * v, A.b + (B.b - A.b) * v); } g.setAttribute('color', new T.Float32BufferAttribute(co, 3)); L.push({ g: g, m: M(0, 0, 0, 0, i / q[0] * TAU + l * .5, 0), c: c, vc: 1 }); } }); var lf = new T.SphereGeometry(.13, 10, 6); [.4, 2.6, 4.7].forEach(function (a) { L.push({ g: lf, m: M(Math.sin(a) * .36, .03, Math.cos(a) * .36, 0, a, 0, .75, .22, 1.35), c: '#7d9a5b' }); }); return merge(L); };
    G.daisy = function (c, mid) { var L = [], s = new T.SphereGeometry(.09, 12, 8); for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; L.push({ g: s, m: M(Math.cos(a) * .1, .035, Math.sin(a) * .1, 0, -a, 0, 1, .32, .72), c: c }); } L.push({ g: s, m: M(0, .055, 0, 0, 0, 0, .55, .4, .55), c: mid || '#f2b632' }); return merge(L); };
    G.brig = function (c, sp) { var L = [{ g: new T.SphereGeometry(.17, 16, 12), m: M(0, .2, 0), c: c }], b = new T.CylinderGeometry(.009, .009, .055, 5); for (var i = 0; i < 90; i++) { var y = 1 - 2 * (i + .5) / 90, r = Math.sqrt(1 - y * y), a = i * 2.4; L.push({ g: b, m: M(Math.cos(a) * r * .172, .2 + y * .172, Math.sin(a) * r * .172, rnd() * 3, rnd() * 3, rnd() * 3), c: sp[i % sp.length] }); } L.push({ g: piped(function (t) { return [.13 + .07 * t, t * .12]; }, 18, .16, 0, 2, 72), c: '#fff6ea' }); return merge(L); };
    G.pearl = new T.SphereGeometry(.5, 14, 10);
    G.candle = function (c1, c2) { var h = .62, r = .036, p = [], ix = [], co = [], A = C(c1), B = C(c2), n = 14, m = 40; for (var i = 0; i <= m; i++) for (var j = 0; j <= n; j++) { var a = j / n * TAU, y = i / m * h; p.push(Math.cos(a) * r, y, Math.sin(a) * r); var k = (Math.sin(a + y * 26) > .15) ? A : B; co.push(k.r, k.g, k.b); } for (i = 0; i < m; i++) for (j = 0; j < n; j++) { var x = i * (n + 1) + j, z = x + n + 1; ix.push(x, z, x + 1, z, z + 1, x + 1); } var g = geo(p, ix, null, co); return merge([{ g: g, c: c1, vc: 1 }, { g: new T.SphereGeometry(r, 12, 6), m: M(0, h, 0, 0, 0, 0, 1, .35), c: c2 }, { g: new T.CylinderGeometry(.007, .007, .07, 5), m: M(0, h + .035, 0), c: '#2a1c14' }]); };
  }

  /* ---------- contours : rond ou cœur ---------- */
  var OUT = {};
  function outline(kind) {
    if (OUT[kind]) return OUT[kind];
    var N = 720, pts = [], i;
    for (i = 0; i <= N; i++) { var t = i / N * TAU; if (kind === 'coeur') { var x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); pts.push([-x / 15.2, -(y + 2.2) / 14.2]); } else { pts.push([Math.sin(t + PI), Math.cos(t + PI)]); } }
    var L = [0]; for (i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var tot = L[N];
    var f = function (s) { s = ((s % 1) + 1) % 1; var d = s * tot, a = 0, b = N; while (b - a > 1) { var m = (a + b) >> 1; if (L[m] <= d) a = m; else b = m; } var k = (d - L[a]) / ((L[b] - L[a]) || 1), x = pts[a][0] + (pts[b][0] - pts[a][0]) * k, z = pts[a][1] + (pts[b][1] - pts[a][1]) * k; var tx = pts[b][0] - pts[a][0], tz = pts[b][1] - pts[a][1], l = Math.hypot(tx, tz) || 1; return { x: x, z: z, tx: tx / l, tz: tz / l }; };
    f.len = tot; OUT[kind] = f; return f;
  }
  /* corps balayé le long du contour : permet d'étaler la crème en tournant */
  function body(kind, r, prof, seg, s0, s1) {
    var o = outline(kind), p = [], uv = [], ix = [], n = prof.length, i, j, al = [0]; s0 = s0 || 0; s1 = s1 === undefined ? 1 : s1;
    for (i = 1; i < n; i++) al.push(al[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
    for (j = 0; j <= seg; j++) { var s = s0 + (s1 - s0) * j / seg, q = o(s); for (i = 0; i < n; i++) { p.push(q.x * r * prof[i][0], prof[i][1], q.z * r * prof[i][0]); uv.push(s * o.len * r / 3, al[i]); } }
    for (j = 0; j < seg; j++) for (i = 0; i < n - 1; i++) { var a = j * n + i, b = a + n; ix.push(a, b, a + 1, b, b + 1, a + 1); }
    var g = geo(p, ix, uv), N = g.attributes.normal;
    if (s1 - s0 > .999) for (i = 0; i < n; i++) { var A = i, B = seg * n + i, x = N.getX(A) + N.getX(B), y = N.getY(A) + N.getY(B), z = N.getZ(A) + N.getZ(B), l = Math.hypot(x, y, z) || 1; N.setXYZ(A, x / l, y / l, z / l); N.setXYZ(B, x / l, y / l, z / l); }
    g.userData.per = (n - 1) * 6; g.userData.seg = seg; return g;
  }
  function rprof(h, rd, y0, comb) { var p = [[.001, y0], [.97, y0], [1, y0 + .015]], i; if (comb) { var n = Math.round((h - rd) / .012); for (i = 1; i < n; i++) p.push([1 - .022 * (.5 + .5 * Math.cos(i / 6 * TAU)), y0 + .015 + (h - rd - .015) * i / n]); } else for (i = 1; i < 6; i++) p.push([1, y0 + .015 + (h - rd - .015) * i / 6]); for (i = 0; i <= 7; i++) { var a = i / 7 * PI / 2; p.push([1 - rd + rd * Math.cos(a), y0 + h - rd + rd * Math.sin(a)]); } p.push([.6, y0 + h], [.001, y0 + h]); return p; }

  /* ---------- matériaux ---------- */
  function mat(o) { var m = new T.MeshPhysicalMaterial(o); m.userData.e = o.envMapIntensity || 1; return m; }
  function cream(c, extra) { var o = { color: C(c), roughness: .58, metalness: 0, clearcoat: .18, clearcoatRoughness: .55, bumpMap: TX.cream, bumpScale: .012, envMapIntensity: .8 }; for (var k in extra || {}) o[k] = extra[k]; return mat(o); }
  function gloss(vc) { return mat({ color: 0xffffff, vertexColors: true, roughness: .26, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .9, side: T.DoubleSide }); }
  function soft(vc) { return mat({ color: 0xffffff, vertexColors: true, roughness: .6, clearcoat: .1, envMapIntensity: .8, side: T.DoubleSide }); }
  function glow(c) { var m = soft(); m.emissive = C(c).multiplyScalar(.3); m.userData.em = 1; return m; }
  function sponge(c) { return mat({ color: C(c), roughness: .95, bumpMap: TX.crumb, bumpScale: .03, envMapIntensity: .6 }); }
  function mesh(g, m) { var x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; }
  function inst(g, m, mats) { var x = new T.InstancedMesh(g, m, Math.max(1, mats.length)); mats.forEach(function (a, i) { x.setMatrixAt(i, a); }); x.instanceMatrix.needsUpdate = true; x.castShadow = x.receiveShadow = true; x.frustumCulled = false; x.count = mats.length; x.userData.n = mats.length; x.userData.mats = mats; return x; }

  function basis(px, py, pz, Y, Z, s, sx, sz) { var y = Y.clone().normalize(), z = Z.clone().addScaledVector(y, -Z.dot(y)).normalize(), x = new T.Vector3().crossVectors(y, z); var m = new T.Matrix4().makeBasis(x.multiplyScalar(sx || s), y.multiplyScalar(s), z.multiplyScalar(sz || s)); m.setPosition(px, py, pz); return m; }
  function ring(kind, r, y, size, up, gap) { var o = outline(kind), n = Math.round(o.len * r / (size * (gap || .92))), L = []; for (var i = 0; i < n; i++) { var q = o(i / n); L.push(basis(q.x * r, y, q.z * r, new T.Vector3(q.tx, up || .12, q.tz), new T.Vector3(-q.tz, .5, q.tx), size)); } return L; }
  function kisses(kind, r, y, size, gap) { var o = outline(kind), n = Math.round(o.len * r / (size * (gap || 1.05))), L = []; for (var i = 0; i < n; i++) { var q = o(i / n); L.push(M(q.x * r, y, q.z * r, 0, i, 0, size)); } return L; }
  function balls(kind, r, y, size, gap) { var o = outline(kind), n = Math.round(o.len * r / (size * (gap || 1.02))), L = []; for (var i = 0; i < n; i++) { var q = o(i / n); L.push(M(q.x * r, y, q.z * r, 0, 0, 0, size)); } return L; }
  function swags(kind, r, y, drop, k, size) { var o = outline(kind), L = [], m = Math.max(7, Math.round(o.len * r / k / (size * .62))); for (var i = 0; i < k; i++) for (var j = 0; j < m; j++) { var u = (j + .5) / m, q = o((i + u) / k), yy = y - drop * 4 * u * (1 - u), dy = -drop * 4 * (1 - 2 * u) * k / (o.len * r); L.push(basis(q.x * (r + .015), yy, q.z * (r + .015), new T.Vector3(q.tx, dy, q.tz), new T.Vector3(q.x, .3, q.z), size, size * .9, size * .75)); } return L; }

  /* ---------- message à la poche ---------- */
  function msgTex(txt, col, w, h, wrap) {
    var c = cv(w, h, function (g) {
      txt = (txt || '').trim(); var lines = [txt], f = h * .62; g.font = f + 'px Pacifico, cursive';
      if (wrap && txt.indexOf(' ') > 0) { var ws = txt.split(' '), best = [txt], bw = 1e9; for (var i = 1; i < ws.length; i++) { var a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(g.measureText(a).width, g.measureText(b).width); if (m < bw) { bw = m; best = [a, b]; } } lines = best; f = h * .3; }
      g.font = f + 'px Pacifico, cursive'; var mw = Math.max.apply(0, lines.map(function (l) { return g.measureText(l).width; })) || 1; f *= Math.min(1, w * .9 / mw); g.font = f + 'px Pacifico, cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = g.lineCap = 'round';
      lines.forEach(function (l, i) { var y = h / 2 + (i - (lines.length - 1) / 2) * f * 1.25; g.save(); g.shadowColor = 'rgba(40,10,10,.35)'; g.shadowBlur = f * .06; g.shadowOffsetY = f * .05; g.strokeStyle = g.fillStyle = col; g.lineWidth = f * .06; g.strokeText(l, w / 2, y); g.fillText(l, w / 2, y); g.restore(); g.save(); g.globalAlpha = .42; g.strokeStyle = '#fff'; g.lineWidth = f * .018; g.strokeText(l, w / 2 - f * .012, y - f * .022); g.restore(); });
    }); return tex(c, 1);
  }
  function decalMat(t) { var m = mat({ map: t, transparent: true, roughness: .35, clearcoat: .5, envMapIntensity: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); return m; }
  function sideDecal(r, h, y, txt, col) { var arc = Math.min(1.9, 1.75), g = new T.CylinderGeometry(r + .012, r + .012, h, 40, 1, true, -arc / 2, arc); var m = new T.Mesh(g, decalMat(msgTex(txt, col, 1024, Math.round(1024 * h / (arc * r))))); m.position.y = y; return m; }
  function topDecal(sz, y, txt, col, z) { var m = new T.Mesh(new T.PlaneGeometry(sz, sz), decalMat(msgTex(txt, col, 768, 768, 1))); m.rotation.x = -PI / 2; m.position.set(0, y, z || 0); return m; }

  /* ---------- garnitures ---------- */
  function toppers(k, s) {
    var A = s.c2, B = s.c1;
    switch (k) {
      case 'cerises': return { g: G.cherry(), m: gloss(), s: 1, n: 8, kiss: 1 };
      case 'fraises': return { g: G.berry(), m: gloss(), s: 1, n: 8, kiss: 1 };
      case 'framboises': return { g: G.rasp(), m: soft(), s: 1.15, n: 12 };
      case 'bleuets': return { g: G.blue(), m: soft(), s: 1.15, n: 14 };
      case 'fleurs': return { g: G.rose('#' + C0(s.c3 || '#f9c3cf').multiplyScalar(.8).getHexString(), s.c3 || '#f9c3cf'), m: glow(s.c3 || '#f9c3cf'), s: .8, n: 6 };
      case 'paquerettes': return { g: G.daisy('#ffffff'), m: soft(), s: 1.25, n: 10 };
      case 'perles': return { g: G.pearl, m: mat({ color: C('#f6efe2'), roughness: .18, clearcoat: 1, metalness: .15 }), s: .13, n: 26 };
      case 'brigadeiros': return { g: G.brig('#3a1d12', ['#4a2617', '#2c140c', '#5d3420']), m: soft(), s: .95, n: 8 };
      case 'couleurs': return { g: G.brig('#f7d9e3', ['#ef476f', '#ffd166', '#06a77d', '#3a86ff', '#ffffff']), m: soft(), s: .95, n: 8 };
    } return null;
  }

  /* ---------- constructeurs : chacun renvoie {g, set(k,p), top, anchors, pitch, h} ---------- */
  function cake(s) {
    var g = new T.Group(), kind = s.forme === 'coeur' ? 'coeur' : 'rond', bento = s.type === 'bento', n = bento ? 1 : (s.etages || 1);
    var tiers = bento ? [[.86, .56]] : kind === 'coeur' ? [[1.12, .78], [.74, .6], [.46, .5]].slice(0, n) : n === 1 ? [[1, s.haut || 1.02]] : n === 2 ? [[1.08, .78], [.7, .7]] : [[1.16, .66], [.82, .62], [.5, .58]];
    var fin = s.fini, lay = [], crm = [], pip = [], tops = [], y = 0, nu = fin === 'nu', cc = cream(s.c1), c2 = cream(s.c2, { bumpScale: 0 }), c1s = cream(s.c1, { bumpScale: 0 }), rr = tiers[0][0], hT = 0;
    tiers.forEach(function (t, ti) {
      var r = t[0], h = t[1], k = Math.max(2, Math.round(h / .27)), lh = h / k, i, sp = sponge(s.genoise || '#e6bd7d'), fl = cream(s.fourrage || '#fff4e4');
      for (i = 0; i < k; i++) { var a = mesh(body(kind, r * .965, rprof(lh * .74, .03, 0), 72), sp); a.userData.y = y + i * lh; a.userData.d = (ti * .5 + i) / (n * k); g.add(a); lay.push(a); if (i < k - 1 || nu) { var b = mesh(body(kind, r * (nu ? .985 : .95), rprof(lh * .3, .05, 0), 72), fl); b.userData.y = y + i * lh + lh * .72; b.userData.d = (ti * .5 + i + .5) / (n * k); g.add(b); lay.push(b); } }
      if (nu) { var nm = mat({ color: C(s.c1), alphaMap: null, map: TX.nu, transparent: true, roughness: .7, envMapIntensity: .8 }); var q = body(kind, r * .998, [[1, .01], [1, h * .33], [1, h * .66], [1, h]], 96); var uv = q.attributes.uv; for (i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i), cl(q.attributes.position.getY(i) / h)); var nk = mesh(q, nm); nk.position.y = y; nk.castShadow = false; g.add(nk); crm.push(nk); var tp = mesh(body(kind, r * .995, rprof(.06, .03, 0), 96), cc); tp.position.y = y + h - .015; g.add(tp); crm.push(tp); }
      else { var bd = mesh(body(kind, r, rprof(h, fin === 'vintage' ? .05 : .035, 0, fin === 'peigne'), 128), cc); bd.position.y = y; g.add(bd); crm.push(bd); }
      var ty = y + h, sz = Math.min(.3, .17 + r * .1) * (bento ? .78 : 1);
      if (fin === 'vintage') {
        pip.push(inst(G.shell, c2, ring(kind, r + .02, y + sz * .26, sz * 1.02)));
        var ks = kind === 'coeur' ? 10 : Math.round(6 + r * 4);
        if (!bento) { pip.push(inst(G.shell, c1s, swags(kind, r, ty - h * .16, h * .3, ks, sz * .5))); pip.push(inst(G.shell, c2, swags(kind, r + .02, ty - h * .1, h * .2, ks, sz * .36))); var o = outline(kind), L = []; for (i = 0; i < ks; i++) { var qq = o(i / ks); L.push(basis(qq.x * (r + .0), ty - h * .13, qq.z * (r + .0), new T.Vector3(qq.x, .1, qq.z), new T.Vector3(0, 1, 0), sz * .55)); } pip.push(inst(G.kiss, c2, L)); }
        pip.push(inst(G.shell, bento ? c2 : c1s, ring(kind, r - sz * .28, ty + sz * .12, sz)));
      } else if (fin === 'coulis') {
        var dm = mat({ color: C(s.c2), roughness: .16, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.1 }), dg = new T.Group(); seedV = 5 + ti; var nd = Math.round(r * 21); var cap = mesh(body(kind, r + .022, rprof(.075, .05, 0), 96), dm); cap.position.y = ty - .045; dg.add(cap); dg.userData.cap = cap; dg.userData.d = [];
        for (i = 0; i < nd; i++) { var L2 = h * (.18 + rnd() * .52), w = .045 + rnd() * .022, pr = [], z; for (z = 0; z <= 5; z++) pr.push(new T.Vector2(w * (1.35 - .35 * Math.min(1, z / 2)), -L2 * z / 5)); for (z = 1; z <= 6; z++) { var an = z / 6 * PI / 2; pr.push(new T.Vector2(Math.max(.001, w * 1.12 * Math.cos(an)), -L2 - w * 1.1 * Math.sin(an))); } var dr = mesh(new T.LatheGeometry(pr.reverse(), 12), dm), oq = outline(kind)((i + .25 * rnd()) / nd); dr.position.set(oq.x * (r + .004), ty - .01, oq.z * (r + .004)); dg.add(dr); dg.userData.d.push(dr); }
        g.add(dg); pip.push(dg); pip.push(inst(G.pearl, c1s, balls(kind, r + .01, y + .05, .12)));
      } else if (fin === 'rosettes') {
        var R = .36, rows = Math.max(1, Math.round(h / (R * .92))), Lr = [], oo = outline(kind), nn = Math.round(oo.len * r / (R * .95)); for (var a1 = 0; a1 < rows; a1++) for (i = 0; i < nn; i++) { var q2 = oo((i + (a1 % 2) * .5) / nn); Lr.push(basis(q2.x * (r - .03), y + (a1 + .5) * h / rows, q2.z * (r - .03), new T.Vector3(q2.x, .02, q2.z), new T.Vector3(0, 1, 0), R * 1.25)); } pip.push(inst(G.rosette, cream(s.c2, { vertexColors: true, bumpScale: 0 }), Lr));
      } else if (fin === 'peigne' || fin === 'lisse') { pip.push(inst(fin === 'lisse' ? G.pearl : G.shell, c2, fin === 'lisse' ? balls(kind, r + .02, y + .05, .11) : ring(kind, r + .01, y + sz * .22, sz * .8))); if (ti === n - 1 && fin === 'peigne' && !bento) pip.push(inst(G.kiss, c1s, kisses(kind, r - sz * .5, ty, sz * .95, 1.12))); }
      else if (nu && ti === n - 1) pip.push(inst(G.kiss, c1s, kisses(kind, r - .2, ty + .04, .2, 1.3)));
      y = ty; hT = ty; rr = r;
    });
    pip.forEach(function (p) { if (!p.parent) g.add(p); });
    /* garniture */
    var tp = toppers(s.garni, s), tg = [], tr = rr * (fin === 'vintage' ? .74 : .62), ty2 = hT + (nu ? .05 : 0), msgTop = bento || kind === 'coeur';
    if (tp) {
      var L3 = [], o3 = outline(kind), num = Math.max(5, Math.round(tp.n * (n > 1 ? .7 : 1) * (kind === 'coeur' ? 1.2 : 1)));
      if (bento) { num = Math.min(6, num); for (var b1 = 0; b1 < num; b1++) { var qb = o3(b1 / num + .08); L3.push(M(qb.x * rr * .84, hT + (fin === 'vintage' ? .1 : 0), qb.z * rr * .84, 0, b1 * 2, 0, tp.s * .6)); } }
      else if (s.garni === 'fleurs' || s.garni === 'paquerettes') { seedV = 9; tiers.forEach(function (t, ti) { var yb = 0; for (var u = 0; u < ti; u++) yb += tiers[u][1]; var top = ti === n - 1, cnt = top ? 5 : 3; for (var e = 0; e < cnt; e++) { var ang = .5 + e * .42 - (top ? .5 : 0) + ti * 1.1, rad = t[0] * (top ? .55 : 1.0), yy = yb + (top ? t[1] : t[1] * .02 + .0); if (!top) { ang = .75 + e * .34; yy = yb + t[1] - .02 + (e % 2) * .05; rad = t[0] - .1; } L3.push(M(Math.sin(ang) * rad, yy, Math.cos(ang) * rad, top ? .25 * Math.cos(ang) : .5 * Math.cos(ang), e * 1.7, top ? -.25 * Math.sin(ang) : -.5 * Math.sin(ang), tp.s * (.8 + rnd() * .5) * (s.garni === 'fleurs' ? .95 : 1.1))); } }); }
      else if (s.garni === 'perles') { for (var e2 = 0; e2 < 60; e2++) { var a2 = e2 * 2.4, r2 = Math.sqrt(e2 / 60) * rr * .62; L3.push(M(Math.cos(a2) * r2, ty2 + .02, Math.sin(a2) * r2, 0, 0, 0, .05 + (e2 % 5) * .022)); } }
      else { if (tp.kiss && fin !== 'vintage') { var KS = []; for (b1 = 0; b1 < num; b1++) { qb = o3(b1 / num + .02); KS.push(M(qb.x * tr * 1.12, ty2, qb.z * tr * 1.12, 0, b1, 0, .34)); } var ki = inst(G.kiss, c1s, KS); g.add(ki); tg.push(ki); } for (b1 = 0; b1 < num; b1++) { qb = o3(b1 / num + .02); var hi = tp.kiss ? (fin === 'vintage' ? .1 : .19) : 0, rt = (tp.kiss && fin === 'vintage') ? rr - .08 : tr * (tp.kiss ? 1.12 : 1); L3.push(M(qb.x * rt, ty2 + hi, qb.z * rt, 0, b1 * 1.3, 0, tp.s * (rr < .8 ? .82 : 1))); } }
      var ti2 = inst(tp.g, tp.m, L3); if (s.garni === 'fleurs') { ti2.receiveShadow = false; } g.add(ti2); tg.push(ti2);
    }
    var dec = null, wm = s.msg && s.msg.trim();
    if (wm) { var mc = s.encre || '#a3162e'; dec = msgTop ? topDecal(rr * (kind === 'coeur' ? 1.35 : 1.28), hT + .012, s.msg, mc, kind === 'coeur' ? -.08 : 0) : sideDecal(tiers[0][0], tiers[0][1] * (fin === 'vintage' ? .36 : .44), tiers[0][1] * (fin === 'vintage' ? .35 : .48), s.msg, mc); g.add(dec); }
    var box = null;
    if (bento) {
      var km = mat({ color: C(s.boite || '#f3efe6'), roughness: .85, envMapIntensity: .84, side: T.DoubleSide }), sq = function (h0, w0, w1) { var p = [], ix = [], pt = function (w, y1) { var c = .22, L4 = []; [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (d, i) { for (var u = 0; u <= 5; u++) { var a = PI / 2 - i * PI / 2 - u / 5 * PI / 2; L4.push([(w - c) * d[0] + c * Math.cos(a), y1, (w - c) * d[1] + c * Math.sin(a)]); } }); L4.push(L4[0]); return L4; }; var A = [pt(w0 * .02, 0), pt(w0, 0), pt(w1, h0), pt(w1 + .09, h0), pt(w1 + .09, h0 - .03)]; A.forEach(function (r) { r.forEach(function (q) { p.push(q[0], q[1], q[2]); }); }); var m = A[0].length; for (var i = 0; i < A.length - 1; i++) for (var j = 0; j < m - 1; j++) { var a = i * m + j, b = a + m; ix.push(a, a + 1, b, b, a + 1, b + 1); } var gg = geo(p, ix); return gg.toNonIndexed ? (function () { var z = gg.toNonIndexed(); z.computeVertexNormals(); return z; })() : gg; };
      box = new T.Group(); var tray = mesh(sq(.5, 1.0, 1.12), km); tray.castShadow = false; box.add(tray); var hinge = new T.Group(); hinge.position.set(0, .5, -1.2); var lid = mesh(sq(.42, 1.0, 1.12), km); lid.castShadow = lid.receiveShadow = false; lid.rotation.x = PI; lid.position.set(0, 0, 1.2); hinge.add(lid); box.add(hinge); box.position.y = -.06; box.userData.h = hinge; g.add(box);
      var pap = mesh(new T.CylinderGeometry(1.02, 1.0, .012, 4, 1), mat({ color: C(s.papier || s.c2), roughness: .8 })); pap.rotation.y = PI / 4 + .3; pap.position.y = -.03; box.add(pap);
    }
    var set = function (p) {
      var a = cl(p / .25), b = cl((p - .25) / .25), c = cl((p - .5) / .28), d = cl((p - .78) / .2);
      lay.forEach(function (m) { var q = cl((a - m.userData.d * .72) / .28), e = q * q * (3 - 2 * q); m.visible = q > 0 && (b < 1 || nu); m.position.y = m.userData.y + (1 - e) * 1.5; var sq2 = q > .75 ? 1 - .08 * Math.sin((q - .75) * 4 * PI) : 1; m.scale.set(1 + (1 - sq2) * .4, sq2, 1 + (1 - sq2) * .4); });
      crm.forEach(function (m) { m.visible = b > 0; m.geometry.setDrawRange(0, Math.floor(b * m.geometry.userData.seg) * m.geometry.userData.per); });
      var cur = null, N = pip.length; pip.forEach(function (m, i) { var q = cl(c * N - i); if (m.userData.d && !m.isInstancedMesh) { m.visible = q > 0; m.userData.cap.scale.set(.2 + .8 * ss(0, .4, q), 1, .2 + .8 * ss(0, .4, q)); m.userData.d.forEach(function (x, k) { var v = ss(.3 + (k % 5) * .06, .8 + (k % 5) * .05, q); x.visible = v > 0; x.scale.y = Math.max(.001, v); }); } else { var z = Math.floor(q * m.userData.n + .001); m.count = z; m.visible = z > 0; if (q > 0 && q < 1 && z > 0) cur = m.userData.mats[Math.min(z, m.userData.n - 1)]; } });
      tg.forEach(function (m, i) { var q = cl(d * 1.5 - i * .5), z = Math.ceil(q * m.userData.n); m.count = z; m.visible = z > 0; });
      if (dec) { var v = nu || !msgTop ? ss(.55, .8, d) : ss(.3, .8, bento ? c : d); dec.visible = v > 0; dec.material.opacity = v; }
      if (box) { box.position.y = -.06 - (1 - back(ss(0, .8, d))) * 1.5; box.visible = d > 0; box.userData.h.rotation.x = -(.2 + 1.72 * ss(.4, 1, d)); }
      return { cream: b, sweep: b > 0 && b < 1 ? b : null, tip: cur, r: tiers[0][0], h: hT };
    };
    var an = []; for (var ai = 0; ai < 3; ai++) { var aa = ai / 3 * TAU + .4; an.push([Math.sin(aa) * rr * .3, hT + (nu ? .04 : 0), Math.cos(aa) * rr * .3]); } if (n > 2) an = [[0, hT, 0]].concat([]);
    return { g: g, set: set, h: hT, r: tiers[0][0], an: an, pitch: bento ? 44 : kind === 'coeur' ? (n > 1 ? 24 : 36) : 15, stand: !bento, face: bento || kind === 'coeur', box: box };
  }

  function cupcakes(s) {
    var g = new T.Group(), cs = [], trio = [[0, .62, 1, s.c1], [-2.2, .66, .86, s.c2], [2.1, .7, .86, s.c3 || s.c1]];
    var cupG = piped(function (t) { return t < .04 ? [.001 + .4 * t / .04, 0] : [.4 + .15 * (t - .04) / .96, .62 * (t - .04) / .96]; }, 30, .075, 0, 6, 180);
    var dome = new T.SphereGeometry(.55, 26, 12, 0, TAU, 0, PI / 2); dome.scale(1, .45, 1);
    var sw = (function () { var p = [], ix = [], n = 230, m = 24, turns = 3.6; for (var i = 0; i <= n; i++) { var t = i / n, a = t * turns * TAU, k = Math.pow(1 - t, .82), R = .4 * k, tr = .2 * (.35 + .65 * k) * (t > .97 ? (1 - t) / .03 + .02 : 1) * Math.min(1, t * 26 + .2), y = .06 + Math.pow(t, .92) * .74, cx = Math.cos(a), sz = Math.sin(a); for (var j = 0; j <= m; j++) { var b = j / m * TAU, r = tr * (1 - .24 * (.5 - .5 * Math.cos(6 * (b + a * .35)))), dr = Math.cos(b) * r, dy = Math.sin(b) * r * .92; p.push(cx * (R + dr), y + dy, sz * (R + dr)); } } for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var A = i * (m + 1) + j, B = A + m + 1; ix.push(A, A + 1, B, B, A + 1, B + 1); } var q = seam(geo(p, ix), n + 1, m + 1); q.userData.per = m * 6; q.userData.seg = n; return q; })();
    var tp = toppers(s.garni, s);
    trio.forEach(function (q, i) { var u = new T.Group(), a = q[0]; u.position.set(Math.sin(a) * q[1], 0, Math.cos(a) * q[1]); u.scale.setScalar(q[2] * 1.12); u.rotation.y = i * 2; var c = mesh(cupG, mat({ color: C(s.caissette || '#ffffff'), roughness: .8, side: T.DoubleSide })), d = mesh(dome, sponge(s.genoise || '#e6bd7d')), sg = sw.clone(); sg.userData = sw.userData; var w = mesh(sg, cream(q[3], { bumpScale: 0, side: T.DoubleSide })); d.position.y = .58; w.position.y = .66; u.add(c, d, w); var t = null; if (tp) { t = mesh(tp.g, tp.m); t.receiveShadow = s.garni !== 'fleurs'; t.position.y = 1.36; t.scale.setScalar(s.garni === 'perles' ? .16 : .95); u.add(t); } g.add(u); cs.push({ u: u, c: c, d: d, w: w, t: t }); });
    /* petites perles éparpillées sur la crème */
    var set = function (p) { var tip = null; cs.forEach(function (o, i) { var dl = i * .12, a = cl((p / .25 - dl) / .7), b = cl(((p - .25) / .25 - dl) / .7), c = cl(((p - .5) / .28 - dl) / .74), d = cl(((p - .78) / .2 - dl) / .7); o.c.visible = a > 0; o.c.scale.set(back(a), Math.max(.001, back(a)), back(a)); o.d.visible = b > 0; o.d.scale.y = Math.max(.001, back(b)); o.w.visible = c > 0; o.w.geometry.setDrawRange(0, Math.floor(c * o.w.geometry.userData.seg) * o.w.geometry.userData.per); if (o.t) { o.t.visible = d > 0; o.t.position.y = 1.36 + (1 - ss(0, 1, d)) * .8; } if (c > 0 && c < 1 && !tip) { var ta = c * 3.6 * TAU, k = Math.pow(1 - c, .82) * .4, v = new T.Vector3(Math.cos(ta) * k, .72 + Math.pow(c, .92) * .74, Math.sin(ta) * k); o.u.updateMatrix(); v.applyMatrix4(o.u.matrix); tip = new T.Matrix4().setPosition(v); } }); return { tip: tip }; };
    return { g: g, set: set, h: 1.75, r: 1.3, an: [], pitch: 13, stand: true, flame: cs.map(function (o) { return [o.u.position.x, 1.42 * o.u.scale.y, o.u.position.z]; }) };
  }

  function pops(s) {
    var g = new T.Group(), L = [], base = mesh(body('rond', 1.02, rprof(.24, .05, 0), 96), cream(s.c1)); g.add(base); var bd = inst(G.pearl, cream(s.c2), balls('rond', 1.04, .05, .12)); g.add(bd);
    var P = [[0, 0, 1.18]], cols = [s.c2, s.c1, s.c3 || '#ffffff'], i; for (i = 0; i < 6; i++) P.push([Math.sin(i / 6 * TAU) * .68, Math.cos(i / 6 * TAU) * .68, .78 + (i % 2) * .14]);
    P.forEach(function (q, k) { var u = new T.Group(); u.position.set(q[0], .22, q[1]); u.rotation.set(q[1] * .16, 0, -q[0] * .16); var st = mesh(new T.CylinderGeometry(.022, .022, q[2], 10), mat({ color: 0xffffff, roughness: .5 })); st.position.y = q[2] / 2; var ba = mesh(new T.SphereGeometry(.27, 30, 22), sponge(s.genoise || '#5a3322')), co = mesh(new T.SphereGeometry(.29, 34, 26), mat({ color: C(cols[k % 3]), roughness: .22, clearcoat: .9, clearcoatRoughness: .12 })); ba.position.y = co.position.y = q[2] + .2; u.add(st, ba, co);
      var dz; if (k % 2 === 0) { var pts = [], z; for (z = 0; z <= 90; z++) { var t = z / 90, th = .12 + t * 1.25, ph = Math.sin(t * PI * 11) * 1.35; pts.push(new T.Vector3(Math.sin(ph) * Math.cos(th - .72) * .297, Math.sin(.95 - t * 1.3) * .297, Math.cos(ph) * Math.cos(th - .72) * .297).normalize().multiplyScalar(.297)); } var tg = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 260, .014, 6); tg.userData = { per: 36, seg: 260 }; dz = mesh(tg, mat({ color: C(cols[(k + 1) % 3]), roughness: .3, clearcoat: .6 })); } else { var MM = [], cap = new T.CylinderGeometry(.012, .012, .07, 6), pal = ['#ef476f', '#ffd166', '#06a77d', '#3a86ff', '#ffffff'], mm = []; for (z = 0; z < 46; z++) { var yy = 1 - .95 * z / 46, r = Math.sqrt(1 - yy * yy), a = z * 2.4; mm.push({ g: cap, m: M(Math.cos(a) * r * .295, yy * .295, Math.sin(a) * r * .295, a, z, z * 2), c: pal[z % 5] }); } dz = mesh(merge(mm), soft()); } dz.position.y = q[2] + .2; u.add(dz); g.add(u); L.push({ u: u, st: st, ba: ba, co: co, dz: dz, h: q[2] }); });
    var set = function (p) { base.visible = bd.visible = true; L.forEach(function (o, i) { var dl = i * .08, f = function (x) { return cl((x - dl) / .5); }, a = f(p / .25), b = f((p - .25) / .25), c = f((p - .5) / .28), d = f((p - .78) / .2); o.ba.visible = a > 0; o.ba.scale.setScalar(Math.max(.001, back(a))); o.ba.position.y = o.h + .2 - (1 - ss(0, 1, b)) * (o.h + .0); o.st.visible = b > 0; o.st.scale.y = Math.max(.001, ss(0, 1, b)); o.st.position.y = o.h / 2 * ss(0, 1, b); o.co.visible = c > 0; o.co.scale.setScalar(.9 + .1 * back(c)); o.co.material.transparent = c < 1; o.co.material.opacity = ss(0, .6, c); o.dz.visible = d > 0; if (o.dz.geometry.userData.per) o.dz.geometry.setDrawRange(0, Math.floor(d * 260) * 36); else o.dz.scale.setScalar(1.3 - .3 * ss(0, 1, d)); }); return {}; };
    return { g: g, set: set, h: 1.75, r: 1.1, an: [], pitch: 12, stand: true, flame: [[0, 1.94, 0]] };
  }

  function cookies(s) {
    var g = new T.Group(), base = mesh(body('rond', 1.0, rprof(.2, .05, 0), 96), cream(s.c1)); g.add(base); var bd = inst(G.shell, cream(s.c2, { bumpScale: 0 }), ring('rond', 1.02, .06, .2)); g.add(bd);
    var shp = { fleur: function (a) { return .45 + .075 * Math.abs(Math.cos(a * 5)); }, coeur: null, etoile: function (a) { return .46 + .1 * Math.cos(a * 5); }, rond: function () { return .5; } };
    function sh(k, f) { var S = new T.Shape(), n = 120, i; for (i = 0; i <= n; i++) { var a = i / n * TAU + PI / 2, x, y; if (k === 'coeur') { var t = i / n * TAU; x = 16 * Math.pow(Math.sin(t), 3) / 31 * f; y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2) / 29 * f; } else { var r = shp[k](a - PI / 2) - (.5 - .5 * f); x = Math.cos(a) * r; y = Math.sin(a) * r; } if (i) S.lineTo(x, y); else S.moveTo(x, y); } return S; }
    var ks = ['fleur', 'etoile', 'rond', 'coeur', 'coeur'], cols = [s.c2, s.c1, s.c3 || '#ffffff'], L = [], dm = sponge('#d9a25f'), N = 4;
    ks.forEach(function (k, i) { var u = new T.Group(), a = i / N * TAU, R = i < 4 ? .62 : 0; u.position.set(Math.sin(a) * R, i < 4 ? .73 : 1.42, Math.cos(a) * R); u.rotation.y = a; var inn = new T.Group(); inn.rotation.x = i < 4 ? -.12 : 0; u.add(inn); inn.scale.setScalar(i < 4 ? .95 : 1.35);
      var dg = new T.ExtrudeGeometry(sh(k, 1), { depth: .07, bevelEnabled: true, bevelSize: .02, bevelThickness: .025, bevelSegments: 3, curveSegments: 4 }), ig = new T.ExtrudeGeometry(sh(k, .86), { depth: .012, bevelEnabled: true, bevelSize: .016, bevelThickness: .018, bevelSegments: 4, curveSegments: 4 }); var D = mesh(dg, dm.clone()), I = mesh(ig, mat({ color: C(cols[i % 3]), roughness: .24, clearcoat: .8, clearcoatRoughness: .15 })); I.position.z = .1; inn.add(D, I);
      var pt = sh(k, .74).getSpacedPoints(34), ML = []; for (var j = 0; j < 34; j++) ML.push(M(pt[j].x, pt[j].y, .132, 0, 0, 0, .05)); var dots = inst(G.pearl, cream(cols[(i + 1) % 3], { bumpScale: 0 }), ML); inn.add(dots); var fl = mesh(i % 2 ? G.daisy(cols[(i + 2) % 3]) : G.rose(cols[(i + 1) % 3], '#ffffff'), glow('#f3c9cf')); fl.receiveShadow = false; fl.rotation.x = PI / 2; fl.position.z = .125; fl.scale.setScalar(i % 2 ? .95 : .5); inn.add(fl); var dec = null; if (i === 0 && s.msg) { fl.visible = false; dec = new T.Mesh(new T.PlaneGeometry(.74, .74), decalMat(msgTex(s.msg, s.encre || '#a3162e', 512, 512, 1))); dec.position.z = .136; inn.add(dec); } g.add(u); L.push({ u: u, D: D, I: I, dots: dots, fl: dec || fl, c0: C('#efd3a0'), c1: C('#d59a54') }); });
    var set = function (p) { L.forEach(function (o, i) { var dl = i * .09, f = function (x) { return cl((x - dl) / .5); }, a = f(p / .25), b = f((p - .25) / .25), c = f((p - .5) / .28), d = f((p - .78) / .2); o.u.visible = a > 0; o.u.scale.setScalar(Math.max(.001, back(a))); o.D.material.color.copy(o.c0).lerp(o.c1, b); o.D.scale.z = .75 + .25 * b; o.I.visible = c > 0; o.I.scale.set(Math.max(.01, ss(0, 1, c)), Math.max(.01, ss(0, 1, c)), 1); o.dots.count = Math.floor(d * 34); o.dots.visible = d > 0; o.fl.visible = d > .4; }); return {}; };
    return { g: g, set: set, h: 2.05, r: 1.1, an: [], flame: [[.42, 1.0, .1], [-.42, 1.0, -.1]], pitch: 12, stand: true };
  }

  /* gâteau coupé : on voit les couches (miel, layer cake) */
  function coupe(s) {
    var g = new T.Group(), miel = s.type === 'miel', n = miel ? 9 : 4, h = miel ? 1.02 : 1.08, r = 1.04, s0 = .5 + .075 + .02, s1 = s0 + 1 - .19, lay = [], lh = h / n, i;
    var bc = s.genoise || (miel ? '#c98a45' : '#e6bd7d'), fc = s.fourrage || '#fff3df', cr = miel ? mat({ color: C('#d9a663'), roughness: .95, bumpMap: TX.crumb, bumpScale: .07, envMapIntensity: .7 }) : cream(s.c1);
    function cut(y0, y1, w, c, bump) { var a0 = s0, a1 = s1, o = outline('rond'), L = []; [a0, a1].forEach(function (a, k) { var q = o(a), G2 = geo([0, y0, 0, q.x * w, y0, q.z * w, q.x * w, y1, q.z * w, 0, y1, 0], k ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2], [0, 0, 1, 0, 1, .2, 0, .2]); var m = mesh(G2, mat({ color: C(c), roughness: bump ? .95 : .55, bumpMap: bump ? TX.crumb : null, bumpScale: .03, side: T.DoubleSide, envMapIntensity: 1.15 })); L.push(m); }); return L; }
    for (i = 0; i < n; i++) { var u = new T.Group(), y = i * lh, a = lh * (miel ? .6 : .7); u.add(mesh(body('rond', r * .965, rprof(a, .015, 0), 90, s0, s1), sponge(bc))); cut(0, a, r * .965, bc, 1).forEach(function (m) { u.add(m); }); if (i < n - 1) { var f = mesh(body('rond', r * .97, rprof(lh - a, .02, a), 90, s0, s1), cream(fc)); u.add(f); cut(a, lh, r * .97, fc).forEach(function (m) { u.add(m); }); } u.userData.y = y; u.userData.d = i / n; g.add(u); lay.push(u); }
    var bd = mesh(body('rond', r, rprof(h + .05, .05, 0), 120, s0, s1), cr); g.add(bd); var tc = cut(h - lh * .3, h + .045, r * .99, miel ? '#fff1dc' : s.c1); tc.forEach(function (m) { g.add(m); });
    var pip = [], c2 = cream(s.c2, { bumpScale: 0 }), o = outline('rond'), K = [], m = 11; for (i = 0; i < m; i++) { var q = o(s0 + (s1 - s0) * (i + .5) / m); K.push(M(q.x * r * .8, h + .05, q.z * r * .8, 0, i, 0, .32)); } pip.push(inst(G.kiss, c2, K)); var B = []; for (i = 0; i < 40; i++) { q = o(s0 + (s1 - s0) * (i + .5) / 40); B.push(M(q.x * (r + .01), .05, q.z * (r + .01), 0, 0, 0, .11)); } if (!miel) pip.push(inst(G.pearl, c2, B)); pip.forEach(function (x) { g.add(x); });
    var tp = toppers(s.garni, s), ti = null; if (tp) { ti = inst(tp.g, tp.m, K.map(function (k, j) { var v = new T.Vector3().setFromMatrixPosition(k); return M(v.x, h + (tp.kiss ? .24 : .24), v.z, 0, j, 0, tp.s * (s.garni === 'perles' ? 1 : .8)); })); g.add(ti); }
    var set = function (p) { var a = cl(p / .25), b = cl((p - .25) / .25), c = cl((p - .5) / .28), d = cl((p - .78) / .2); lay.forEach(function (u) { var q = cl((a - u.userData.d * .72) / .28), e = q * q * (3 - 2 * q); u.visible = q > 0; u.position.y = u.userData.y + (1 - e) * 1.5; }); bd.visible = b > 0; bd.geometry.setDrawRange(0, Math.floor(b * bd.geometry.userData.seg) * bd.geometry.userData.per); tc.forEach(function (m) { m.visible = b >= 1; }); var cur = null; pip.forEach(function (m, i) { var q = cl(c * pip.length - i), z = Math.floor(q * m.userData.n + .001); m.count = z; m.visible = z > 0; if (q > 0 && q < 1) cur = m.userData.mats[Math.min(z, m.userData.n - 1)]; }); if (ti) { ti.count = Math.ceil(d * ti.userData.n); ti.visible = ti.count > 0; } return { sweep: b > 0 && b < 1 ? s0 + (s1 - s0) * b : null, tip: cur, r: r, h: h }; };
    return { g: g, set: set, h: h + .05, r: r, an: [[-.1, h + .05, -.25], [.22, h + .05, -.12], [-.35, h + .05, .05]], pitch: 22, stand: true };
  }

  function build(s) { return s.type === 'cupcakes' ? cupcakes(s) : s.type === 'pops' ? pops(s) : s.type === 'biscuits' ? cookies(s) : (s.type === 'miel' || s.type === 'coupe') ? coupe(s) : cake(s); }

  /* ---------- scène ---------- */
  function start(canvas, o) {
    var R; try { R = new T.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    if (!R.getContext()) return null;
    var mob = innerWidth < 800; R.setPixelRatio(Math.min(devicePixelRatio || 1, mob ? 1.6 : 1.75)); R.outputEncoding = T.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
    initTex(); initGeo();
    var S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .1, 60), D = 9;
    /* studio : deux grandes boîtes à lumière et un plafond */
    (function () { var e = new T.Scene(), bx = function (w, h, x, y, z, i, c) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c || 0xffffff).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }; var room = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: new T.Color(.44, .42, .43), side: T.BackSide })); e.add(room); bx(7, 9, -9, 5, 4, 2.3); bx(3, 10, 10, 3, 1, 1.5); bx(10, 10, 0, 12, 0, 1.05); bx(14, 5, 0, -9, 0, .35, 0xffe9dc); var pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .03).texture; pm.dispose(); })();
    var key = new T.DirectionalLight(0xfff4ea, .92); key.position.set(-3.2, 6, 4.6); key.castShadow = true; key.shadow.mapSize.set(mob ? 1024 : 2048, mob ? 1024 : 2048); var sc = key.shadow.camera; sc.left = sc.bottom = -2.6; sc.right = sc.top = 2.8; sc.near = 1; sc.far = 16; key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.radius = 4; S.add(key);
    var rim = new T.DirectionalLight(0xffffff, .28); rim.position.set(4, 3, -4); S.add(rim);
    var fire = new T.PointLight(0xffa850, 0, 9, 1.6); S.add(fire);
    var turn = new T.Group(); S.add(turn);
    var sm = mat({ color: C(o.stand || '#ffffff'), roughness: .32, clearcoat: .5, metalness: o.metal || 0, envMapIntensity: o.metal ? 1.1 : .72 }); var pl = []; [[.001, 0], [1.42, 0], [1.46, -.03], [1.45, -.07], [1.3, -.09], [.3, -.12], [.14, -.2], [.11, -.42], [.13, -.6], [.3, -.7], [.62, -.76], [.64, -.8], [.001, -.8]].forEach(function (q) { pl.push(new T.Vector2(q[0], q[1])); }); var stand = mesh(new T.LatheGeometry(pl.reverse(), 72), sm); var bead = inst(G.pearl, sm, balls('rond', 1.45, -.05, .085, 1.15)); var stG = new T.Group(); stG.add(stand, bead); turn.add(stG);
    var floor = new T.Mesh(new T.PlaneGeometry(4.7, 4.7), new T.MeshBasicMaterial({ map: TX.shadow, transparent: true, depthWrite: false })); floor.rotation.x = -PI / 2; S.add(floor);
    /* outils : spatule et douille */
    var steel = mat({ color: C('#d6d9dc'), metalness: 1, roughness: .22, envMapIntensity: 1.2 }), wood = mat({ color: C('#7a4a2b'), roughness: .5 });
    var knife = new T.Group(); var bl = mesh(new T.BoxGeometry(.03, 1.25, .2), steel), hd = mesh(new T.CylinderGeometry(.06, .07, .6, 14), wood); hd.position.y = .9; knife.add(bl, hd); turn.add(knife);
    var noz = new T.Group(); var cn = mesh(new T.CylinderGeometry(.15, .045, .36, 20, 1, true), steel); cn.position.y = .3; steel.side = T.DoubleSide; var bag = mesh(piped(function (t) { return [t > .985 ? .001 : t < .55 ? .15 + .24 * Math.sin(t / .55 * PI / 2) : .39 - .33 * Math.sin((t - .55) / .45 * PI / 2), t * 1.05]; }, 9, .1, .7, 26, 54), mat({ color: C(o.poche || '#ffffff'), roughness: .55, side: T.DoubleSide })); bag.position.y = .47; noz.add(cn, bag); noz.rotation.z = -.3; turn.add(noz);

    var cur = null, cg = null, fl = [], P = 1, night = 0, lit = 0, litT = 0, pop = 1, rot = o.rot || 0, vel = 0, follow = null, pitch = 15, W = 1, H = 1, pos = { x: 0, y: 0, s: 400 }, t0 = 0, smoke = [];
    var flG = new T.LatheGeometry([[.001, 0], [.022, .03], [.03, .065], [.022, .11], [.009, .155], [.001, .19]].map(function (q) { return new T.Vector2(q[0], q[1]); }), 10), flM = new T.MeshBasicMaterial({ color: 0xfff0b8 }), glM = new T.SpriteMaterial({ map: TX.glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    function dispose(g) { g.traverse(function (x) { if (x.geometry && x.geometry !== G.shell && x.geometry !== G.kiss && x.geometry !== G.pearl && x.geometry !== G.rosette) x.geometry.dispose(); if (x.material) { if (x.material.map && x.material.map !== TX.nu) x.material.map.dispose(); x.material.dispose(); } }); }
    var A = {
      spec: null,
      set: function (s) { if (cg) { turn.remove(cg); dispose(cg); } cur = build(s); cg = cur.g; turn.add(cg); A.spec = s; stG.visible = cur.stand; floor.position.y = cur.stand ? -.81 : -.07; fl = [];
        var cc = G.candle(s.c2, '#ffffff'), cm = soft(), CG = new T.Group(); (cur.flame || cur.an).forEach(function (a) { var u = new T.Group(); u.position.set(a[0], a[1], a[2]); var c = mesh(cc, cm); u.add(c); var f = new T.Mesh(flG, flM), gl = new T.Sprite(glM); f.position.y = .68; gl.position.y = .77; gl.scale.setScalar(1.1); u.add(f, gl); CG.add(u); fl.push({ f: f, g: gl, u: u }); }); cg.add(CG); cur.cg = CG; pop = 0; A.dirty = 1; envA(); },
      progress: function (p) { if (p !== P) { P = p; A.dirty = 1; } }, place: function (x, y, s) { pos.x = x; pos.y = y; pos.s = s; }, night: function (n) { if (n !== night) { night = n; envA(); } }, candles: function (v) { litT = v; }, kick: function (v) { if (!cur || !cur.face) vel += v; }, dirty: 1,
      size: function () { W = innerWidth; H = canvas.clientHeight || innerHeight; R.setSize(W, H, false); cam.aspect = W / H; },
      frame: function (dt, hide) {
        if (!cur) return; t0 += dt; pop = Math.min(1, pop + dt * 2.2); var info = cur.set(P);
        /* pendant l'étalage et le pochage, le plateau tourne et l'outil reste devant */
        var tgt = null; knife.visible = info.sweep !== null && info.sweep !== undefined; noz.visible = !!info.tip;
        if (knife.visible) { var q = outline('rond')(info.sweep), a = Math.atan2(q.x, q.z); knife.position.set(q.x * (info.r + .03), info.h * .5 + .1, q.z * (info.r + .03)); knife.rotation.y = a + 1.2; tgt = -a + .75; }
        if (noz.visible) { var v = new T.Vector3().setFromMatrixPosition(info.tip); noz.position.copy(v); noz.position.y += .06; var a2 = Math.atan2(v.x, v.z); noz.rotation.set(0, 0, 0); noz.rotation.order = 'YXZ'; noz.rotation.y = a2; noz.rotation.x = .55; tgt = -a2 + .6; }
        if (tgt !== null) { var d = ((tgt - rot) % TAU + TAU * 1.5) % TAU - PI; rot += d * Math.min(1, dt * 7); vel = 0; } else { if (P > .97 || P < .24) rot += (o.auto === false || cur.face ? 0 : .16) * dt; rot += vel * dt; vel *= Math.pow(.04, dt); if (A.home || (cur.face && P > .97 && !document.body.dataset.drag)) { A.homeA = cur.face && !A.home ? .2 * Math.sin(t0 * .6) : 0; var d2 = ((A.homeA - rot) % TAU + TAU * 1.5) % TAU - PI; rot += d2 * Math.min(1, dt * 3.5); } }
        if (cur.box) cur.box.visible = cur.box.visible && !A.stay; turn.rotation.y = rot; var e = 1 - Math.pow(1 - pop, 3) * Math.cos(pop * 9) * .16; cg.scale.set(2 - e > 1 ? 1 + (1 - e) * .5 : 1, e, 1 + (1 - e) * .5);
        lit += (litT - lit) * Math.min(1, dt * 7); cur.cg.visible = litT > 0 || !!A.stay; var fk = 0; fl.forEach(function (x, i) { var w = .85 + .15 * Math.sin(t0 * 13 + i * 2) + .08 * Math.sin(t0 * 31 + i); x.f.visible = x.g.visible = lit > .02; x.f.scale.set(lit, lit * w, lit); x.f.rotation.z = Math.sin(t0 * 5 + i) * .09 + (1 - lit) * 1.1; x.g.scale.setScalar(1.25 * lit * w); x.g.material.opacity = .4 + .6 * night; fk += w; }); fire.intensity = fl.length ? 2.1 * lit * night * fk / fl.length : 0; fire.position.set(0, cur.h + .85, .95);
        pitch += (cur.pitch - pitch) * Math.min(1, dt * 5); var ph = pitch * PI / 180, cy = cur.stand ? .32 : .25, un = 2 * D * Math.tan(cam.fov * PI / 360); cam.position.set(0, cy + Math.sin(ph) * D, Math.cos(ph) * D); cam.lookAt(0, cy, 0); cam.zoom = pos.s / 3 * un / H; cam.setViewOffset(W, H, W / 2 - pos.x, H / 2 - pos.y, W, H); cam.updateProjectionMatrix();
        if (!hide) R.render(S, cam);
      },
      get rot() { return rot; }, set rot(v) { rot = v; }, get lit() { return lit; }, get h() { return cur ? cur.h : 1; }, get bento() { return cur && !cur.stand; }, r: R
    };
    function envA() { var k = 1 - .8 * night; S.traverse(function (x) { if (x.material && x.material.userData.e) { x.material.envMapIntensity = x.material.userData.e * k; if (x.material.userData.em) x.material.emissiveIntensity = k; } }); key.intensity = .92 * (1 - .93 * night); rim.intensity = .28 * (1 - .6 * night); floor.material.opacity = 1 - .5 * night; }
    A.size(); return A;
  }
  window.Cake3D = { start: start };
})();
