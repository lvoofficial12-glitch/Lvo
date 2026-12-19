/* LVO m70 — gabarit toilettage : rideaux, nom sur une courbe, traces de pattes, galerie, etc. */
(function () {
  var D = document, H = D.documentElement;
  H.classList.remove('no-js');
  var mobile = matchMedia('(max-width: 760px)').matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (hasG) gsap.registerPlugin(ScrollTrigger);

  /* défilement doux */
  var lenis = null;
  if (window.Lenis && !mobile) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasG) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(); }
  }
  D.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = D.querySelector(id); if (!t) return;
      e.preventDefault(); H.classList.remove('menu-open');
      if (lenis) lenis.scrollTo(t, { offset: -70 }); else t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* préchargement */
  var pre = D.querySelector('.pre');
  function start() {
    if (pre) { pre.classList.add('out'); setTimeout(function () { pre.remove(); }, 1100); }
    heroIn();
  }
  window.addEventListener('load', function () { setTimeout(start, 900); });
  setTimeout(function () { if (pre && pre.isConnected && !pre.classList.contains('out')) start(); }, 3500);

  /* en-tête, menu, pastille */
  var hdr = D.querySelector('.hdr');
  window.addEventListener('scroll', function () { hdr.classList.toggle('solid', window.scrollY > 40); }, { passive: true });
  var burger = D.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () { H.classList.toggle('menu-open'); });
  var demo = D.querySelector('.demo');
  if (demo) {
    setTimeout(function () { demo.classList.add('mini'); }, 6500);
    demo.addEventListener('click', function (e) {
      if (e.target.tagName === 'BUTTON') { demo.classList.add('mini'); e.stopPropagation(); return; }
      demo.classList.toggle('mini');
    });
  }

  /* mode calme */
  D.querySelectorAll('.calm-t').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = H.classList.toggle('calm');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (hasG) gsap.globalTimeline.timeScale(on ? 0.55 : 1);
    });
  });

  /* héros : lignes du titre */
  var heroDone = false;
  function heroIn() {
    if (heroDone) return; heroDone = true;
    if (!hasG) return;
    gsap.from('.hero h1 .ln>span', { yPercent: 110, rotate: 3, duration: 1.2, ease: 'expo.out', stagger: 0.09 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta-row, .hero .facts', { y: 26, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.25 });
    gsap.from('.arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 30px 30px)', duration: 1.5, ease: 'expo.inOut' });
    gsap.from('.arch img', { scale: 1.35, duration: 1.8, ease: 'expo.out' });
    gsap.from('.ring', { rotate: -25, opacity: 0, duration: 1.6, ease: 'expo.out', transformOrigin: '50% 50%' });
    gsap.from('.sticker', { scale: 0, rotate: -90, duration: 1.1, ease: 'back.out(1.8)', delay: 0.7 });
  }

  /* nom qui suit la courbe de l'arche */
  var tp = D.querySelector('.ring textPath'), rpath = D.getElementById('ringPath');
  if (tp && rpath) {
    var unit = tp.getAttribute('data-unit') || '';
    var unitLen = 0, phase = 0, lastS = window.scrollY;
    function fill() {
      tp.textContent = unit;
      unitLen = tp.getComputedTextLength() || 300;
      var n = Math.ceil(rpath.getTotalLength() / unitLen) + 2;
      tp.textContent = new Array(n + 1).join(unit);
    }
    (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(fill);
    var lastT = performance.now();
    (function loop(now) {
      requestAnimationFrame(loop);
      var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
      var y = window.scrollY, dv = y - lastS; lastS = y;
      phase += dt * (H.classList.contains('calm') ? 10 : 22) + dv * 0.6;
      if (unitLen) tp.setAttribute('startOffset', (-(((phase % unitLen) + unitLen) % unitLen)).toFixed(1));
    })(lastT);
  }

  if (hasG) {
    /* parallaxe de l'arche */
    gsap.to('.arch img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.arch-w', { y: 60, rotate: -2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    /* révélations simples */
    gsap.utils.toArray('.rv').forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    /* bandeaux défilants liés au défilement */
    gsap.utils.toArray('.mq').forEach(function (m, i) {
      var inner = m.querySelector('.mq-in');
      var tw = i % 2 ? gsap.fromTo(inner, { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 28, repeat: -1 })
                     : gsap.to(inner, { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
      ScrollTrigger.create({ trigger: m, start: 'top bottom', end: 'bottom top', onUpdate: function (s) { var v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 400); gsap.to(tw, { timeScale: v, duration: 0.3, overwrite: true }); }, onLeave: function () { gsap.to(tw, { timeScale: 1, duration: 0.6 }); } });
    });

    /* manifeste : les mots s'allument */
    var big = D.querySelector('.intro p.big');
    if (big) {
      var words = big.textContent.split(/\s+/);
      big.innerHTML = words.map(function (w) { return '<span class="wd">' + w + '</span>'; }).join(' ');
      var wds = big.querySelectorAll('.wd');
      ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: function (s) { var k = Math.round(s.progress * wds.length); wds.forEach(function (w, i) { w.classList.toggle('on', i < k); }); } });
    }

    /* rituel : chaque rideau glisse par-dessus le précédent */
    var curs = gsap.utils.toArray('.cur');
    curs.forEach(function (c, i) {
      var img = c.querySelector('.cur-pic img');
      if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top top', scrub: true } });
      gsap.from(c.querySelectorAll('.cur-n, h3, p, .hand'), { y: 60, opacity: 0, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 60%', end: 'top 10%', scrub: 1 } });
      var next = curs[i + 1];
      if (!next) return;
      gsap.to(c, { scale: 0.9, borderRadius: '48px', ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
      gsap.to(c.querySelector('.cur-shade'), { opacity: 0.45, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
    });

    /* galerie en polaroïds qui glisse au défilement */
    var track = D.querySelector('.gal-track');
    if (track) gsap.fromTo(track, { x: function () { return mobile ? 40 : window.innerWidth * 0.15; } }, { x: function () { return -(track.scrollWidth - window.innerWidth) - 40; }, ease: 'none', scrollTrigger: { trigger: '.gal', start: 'top bottom', end: 'bottom top', scrub: 1, invalidateOnRefresh: true } });

    /* services */
    gsap.utils.toArray('.sc').forEach(function (c, i) {
      gsap.from(c, { y: 80, rotate: i % 2 ? 3 : -3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 92%' } });
    });

    /* réserver : le titre grossit */
    gsap.from('.book h2', { scale: 0.8, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.book', start: 'top 85%', end: 'top 30%', scrub: true } });
  } else {
    D.querySelectorAll('.rv').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; });
  }

  /* cartes de services : inclinaison + reflet */
  if (!mobile) D.querySelectorAll('.sc').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 8).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 10).toFixed(2) + 'deg)';
      c.style.setProperty('--gx', (x * 100) + '%'); c.style.setProperty('--gy', (y * 100) + '%');
    });
    c.addEventListener('pointerleave', function () { c.style.transform = ''; });
  });

  /* chiens / chats */
  D.querySelectorAll('.who-tg button').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-k');
      D.querySelectorAll('.who-tg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      D.querySelectorAll('.who-pics img').forEach(function (im) { var on = im.getAttribute('data-k') === k; im.classList.toggle('on', on); im.classList.toggle('off', !on); });
      var m = D.querySelector('.who-msg'); if (m) m.textContent = b.getAttribute('data-msg') || '';
    });
  });

  /* questions */
  D.querySelectorAll('.qa button').forEach(function (b) {
    b.addEventListener('click', function () {
      var qa = b.parentNode, open = !qa.classList.contains('open');
      D.querySelectorAll('.qa.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (open) { qa.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* traces de pattes : un chien « marche » le long de la page */
  var trail = D.querySelector('.trail');
  if (trail) {
    var N = mobile ? 12 : 16, paws = [];
    for (var i = 0; i < N; i++) {
      var p = D.createElement('i');
      p.style.top = (6 + i * (78 / N)) + '%';
      p.style.left = (i % 2 ? 26 : 2) + (mobile ? 0 : 6) + 'px';
      p.style.transform = 'rotate(' + (i % 2 ? 14 : -14) + 'deg)';
      trail.appendChild(p); paws.push(p);
    }
    var vh = window.innerHeight;
    window.addEventListener('resize', function () { vh = window.innerHeight; });
    function walk() {
      var y = window.scrollY;
      if (y < vh * 0.6) { paws.forEach(function (p) { p.classList.remove('on'); }); return; }
      var cyc = vh * 1.6, f = (y % cyc) / cyc, head = Math.floor(f * (N + 5));
      paws.forEach(function (p, i) { p.classList.toggle('on', i <= head && i > head - 5); });
    }
    window.addEventListener('scroll', walk, { passive: true }); walk();
  }

  /* curseur bulle */
  var cur = D.querySelector('.bcur');
  if (cur && matchMedia('(hover:hover)').matches) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function mv() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)'; requestAnimationFrame(mv); })();
    D.querySelectorAll('a,button').forEach(function (a) { a.addEventListener('pointerenter', function () { cur.classList.add('big'); }); a.addEventListener('pointerleave', function () { cur.classList.remove('big'); }); });
  } else if (cur) cur.remove();

  /* bouton magnétique */
  if (!mobile) D.querySelectorAll('.bigbtn').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.25) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.25) + 'px)'; });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  window.addEventListener('load', function () { if (hasG) ScrollTrigger.refresh(); });
})();
