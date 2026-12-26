import json,re
p='/home/claude/lvo/lvo-site/js/mur.js';s=open(p).read();J=json.load(open('/home/claude/work/mur4.json'))
nom={'braise':'Braise','couronne':'Couronne','lueur':'Lueur','cime':'Cime','nordet':'Nordet','museau':'Museau','cardinal':'Cardinal'}
al=dict(enumerate(['Braise','Couronne','Lueur','Cime','Nordet','Museau','Solstice','Frimousse','Bohème','Tablée','Cardinal','Écume','Orée','Faîtage','Patte douce','Dernier service']))
D=J['D']
for i,d in enumerate(D): d['nom']=al[i];d.pop('s',None)
a='  const D = '+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n  const GR = '+json.dumps(J['G'],ensure_ascii=False,separators=(',',':'))+';\n'
if 'const GR =' in s:
    i=s.index('  const D = ');j=s.index('  const cl = ');s=s[:i]+a+s[j:]
else:
    i=s.index('  const D = ');j=s.index('  const cl = ');s=s[:i]+a+s[j:]
    i=s.index('  const TW = 480');j=s.index('  const VS = ')
    s=s[:i]+r'''  const TW = 480, TH = 611, RA = TH / TW;
  // écrit un nom en géant dans l'image d'un site : même police, même place et même taille que dans le vrai site
  const ecrit = (x, W, d, nom) => { const [L, bas, w, hm] = d.b, up = d.u ? s => s.toUpperCase() : s => s, M = nom.split(/\s+/).filter(Boolean), fo = q => `${d.g} ${q}px ${d.f},sans-serif`, le = q => { try { x.letterSpacing = q * d.ls + 'px'; } catch {} };
    x.textBaseline = 'alphabetic'; x.fillStyle = d.k; x.font = fo(100); le(100); let best = [0, [nom]]; const l = q => x.measureText(up(q)).width;
    for (let k = 1; k <= Math.min(3, M.length); k++) { const R = [], r = M.slice(); for (let i = k; i > 1; i--) { const tot = l(r.join(' ')); let a = 1; while (a < r.length - i + 1 && l(r.slice(0, a + 1).join(' ')) < tot / i * 1.15) a++; R.push(r.splice(0, a).join(' ')); } R.push(r.join(' ')); const s = Math.min(w * W / Math.max(...R.map(l)) * 98.5, hm * W / (k * d.lh)); if (s > best[0] * 1.04) best = [s, R]; }
    const [s, R] = best; x.font = fo(s); le(s); x.textAlign = d.a ? 'center' : 'left'; const m = x.measureText('H'), A = m.fontBoundingBoxAscent ?? s * .8, De = m.fontBoundingBoxDescent ?? s * .2, base = (d.lh * s - A - De) / 2 + A;
    R.forEach((q, i) => x.fillText(up(q), (d.a ? L + w / 2 : L) * W, bas * W - (R.length - i) * d.lh * s + base));
    x.textAlign = 'left'; const n = d.n[2] * W; x.fillStyle = d.nk; x.font = `${d.g} ${n}px ${d.f},sans-serif`; le(n); x.fillText(up(nom), d.n[0] * W, d.n[1] * W, W * .46); le(0); };
'''+s[j:]
    s=s.replace('uniform float al,k,cr,pr,ec;','uniform float al,k,cr,cx,pr,ec;').replace('vec2(u.x,(1.-u.y)*cr)','vec2(.5+(u.x-.5)*cx,(1.-u.y)*cr)').replace("'al', 'cr',","'al', 'cr', 'cx',")
    s=s.replace('${base}img/mur/${f}.webp','${base}img/v4/${f}.webp').replace("['400 40px Young', '500 40px Bodo', '900 40px Archivo', '600 40px Hanken']","['900 40px Ember', '400 40px Anton', '300 40px Kal', '900 40px Epi', '300 40px Jo', '400 40px Bag', '800 40px Brico']")
    s=s.replace("charge(i + 1, im =>","charge('t' + (i + 1), im =>").replace('nom || D[i][0]','nom || D[i].nom').replace('n || D[i][0]','n || D[i].nom')
    s=s.replace("const G = { t: cree(), im: null, i: o.vol ?? -1, n: null }; if (G.i >= 0) pol.then(() => setTimeout(() => charge('g' + (G.i + 1), im => { G.im = im; }), 500));","const G = { t: cree(), im: null, i: o.vol ?? -1, n: null }; if (G.i >= 0) { const ph = innerWidth < 761; G.d = GR[o.site][ph ? 1 : 0]; pol.then(() => setTimeout(() => charge(o.site + (ph ? '-p' : '-g'), im => { G.im = im; G.ta = im.height / im.width; }), 500)); }")
    s=s.replace("if (k > .02 && G.im && G.n !== nom) { G.n = nom; tex(G.t, 1100, 1400, D[G.i], G.im, nom || D[G.i][0]); }","if (k > .02 && G.im && G.n !== nom) { G.n = nom; tex(G.t, G.im.width, G.im.height, G.d, G.im, nom || D[G.i].nom); }")
    s=s.replace("gl.bindTexture(gl.TEXTURE_2D, est && k > .02 && G.im ? G.t : x.t);","gl.bindTexture(gl.TEXTURE_2D, x.t);")
    s=s.replace("const ch = mix(1, cl(rc.h / rc.w / RA, 0, 1), kk); gl.uniform1f(U.cr, ch);","const rr = mix(RA, rc.h / rc.w, kk); gl.uniform1f(U.cr, cl(rr / RA)); gl.uniform1f(U.cx, cl(RA / rr));")
    a="gl.uniform1f(U.al, est ? cl(en * 1.6) * (1 - cl((k - .965) / .035)) : cl(en * 1.6) * (1 - cl(e * 1.7 - .25))); gl.drawArrays(gl.TRIANGLES, 0, nb);"
    assert a in s
    s=s.replace(a,"const sort = 1 - cl((k - .93) / .06), mel = est && G.im && G.n !== null ? cl((k - .1) / .3) : 0; gl.uniform1f(U.al, est ? (mel >= 1 ? 0 : cl(en * 1.6)) : cl(en * 1.6) * (1 - cl(e * 1.7 - .25))); gl.drawArrays(gl.TRIANGLES, 0, nb); if (mel > 0) { gl.bindTexture(gl.TEXTURE_2D, G.t); gl.uniform1f(U.cr, cl(rr / G.ta)); gl.uniform1f(U.cx, cl(G.ta / rr)); gl.uniform1f(U.al, mel * sort); gl.drawArrays(gl.TRIANGLES, 0, nb); }")
    s=s.replace("gl.uniform3f(U.bl,","gl.uniform1f(U.cx, 1); gl.uniform3f(U.bl,")
open(p,'w').write(s)
