/* LVO m70 — bulles de savon 3D irisées (three.js r128).
   Chaque élément [data-bubbles] reçoit une scène : bulles qui flottent, suivent la souris,
   montent plus vite avec la vitesse du défilement et éclatent au clic (gouttelettes). */
(function () {
  if (!window.THREE) return;
  var T = THREE;
  var mobile = matchMedia('(max-width: 760px)').matches;
  var scrollV = 0, lastY = window.scrollY;
  window.addEventListener('scroll', function () { var y = window.scrollY; scrollV += (y - lastY); lastY = y; }, { passive: true });

  function hexToVec(h) { var c = new T.Color(h).convertSRGBToLinear(); return new T.Vector3(c.r, c.g, c.b); }

  var VS = [
    'attribute float aSeed;',
    'varying vec3 vN; varying vec3 vV; varying float vSeed; varying vec3 vW;',
    'void main(){',
    '  vec4 wp = modelMatrix * instanceMatrix * vec4(position,1.0);',
    '  vW = wp.xyz;',
    '  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);',
    '  vV = normalize(cameraPosition - wp.xyz);',
    '  vSeed = aSeed;',
    '  gl_Position = projectionMatrix * viewMatrix * wp;',
    '}'].join('\n');
  var FS = [
    'uniform float uTime; uniform vec3 uTint; uniform float uCalm;',
    'varying vec3 vN; varying vec3 vV; varying float vSeed; varying vec3 vW;',
    'vec3 hue(float h){ return clamp(abs(mod(h*6.0+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }',
    'void main(){',
    '  vec3 n = normalize(vN); vec3 v = normalize(vV);',
    '  float f = 1.0 - max(dot(n, v), 0.0);',
    '  float fr = pow(f, 2.2);',
    '  float swirl = sin(vW.y*2.3 + uTime*0.6 + vSeed*6.0) * 0.18 + sin(vW.x*3.1 - uTime*0.4)*0.12;',
    '  float h = fract(f*1.35 + swirl + vSeed*0.37 + uTime*0.03);',
    '  vec3 film = mix(vec3(1.0), hue(h), 0.62);',
    '  film = mix(film, uTint, 0.28);',
    '  vec3 L = normalize(vec3(-0.5, 0.8, 0.6));',
    '  vec3 r = reflect(-v, n);',
    '  float spec = pow(max(dot(r, L), 0.0), 60.0);',
    '  float win = smoothstep(0.92, 0.985, dot(r, normalize(vec3(0.55,0.45,0.7))));',
    '  float a = fr * 0.85 + 0.035 + spec * 0.9 + win * 0.55;',
    '  vec3 col = film * (0.75 + fr*0.4) + vec3(spec + win*0.8);',
    '  gl_FragColor = vec4(col, clamp(a, 0.0, 0.95) * mix(1.0, 0.75, uCalm));',
    '}'].join('\n');

  var DVS = 'attribute float aLife; attribute float aSize; varying float vL; void main(){ vL=aLife; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*(300.0/-mv.z)*aLife; gl_Position=projectionMatrix*mv; }';
  var DFS = 'uniform vec3 uTint; varying float vL; void main(){ vec2 c=gl_PointCoord-0.5; float d=length(c); if(d>0.5) discard; float a=smoothstep(0.5,0.15,d)*vL; vec3 col=mix(vec3(1.0),uTint,0.5)+vec3(smoothstep(0.25,0.0,length(c-vec2(-0.12,-0.12)))*0.6); gl_FragColor=vec4(col,a*0.9); }';

  function Scene(el) {
    var tint = hexToVec(el.getAttribute('data-tint') || '#9fd3e0');
    var count = parseInt(el.getAttribute('data-count') || (mobile ? '9' : '16'), 10);
    var renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(35, 1, 0.1, 100);
    cam.position.set(0, 0, 12);

    var geo = new T.SphereGeometry(1, mobile ? 32 : 48, mobile ? 24 : 32);
    var seeds = new Float32Array(count);
    for (var s = 0; s < count; s++) seeds[s] = Math.random();
    geo.setAttribute('aSeed', new T.InstancedBufferAttribute(seeds, 1));
    var uni = { uTime: { value: 0 }, uTint: { value: tint }, uCalm: { value: 0 } };
    var mat = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: uni, transparent: true, depthWrite: false, side: T.FrontSide });
    var mesh = new T.InstancedMesh(geo, mat, count);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);

    var MAXD = 360;
    var dPos = new Float32Array(MAXD * 3), dLife = new Float32Array(MAXD), dSize = new Float32Array(MAXD), dVel = [];
    for (var di = 0; di < MAXD; di++) { dVel.push(new T.Vector3()); dSize[di] = 0.1; }
    var dGeo = new T.BufferGeometry();
    dGeo.setAttribute('position', new T.BufferAttribute(dPos, 3).setUsage(T.DynamicDrawUsage));
    dGeo.setAttribute('aLife', new T.BufferAttribute(dLife, 1).setUsage(T.DynamicDrawUsage));
    dGeo.setAttribute('aSize', new T.BufferAttribute(dSize, 1));
    var dMat = new T.ShaderMaterial({ vertexShader: DVS, fragmentShader: DFS, uniforms: { uTint: { value: tint } }, transparent: true, depthWrite: false });
    var drops = new T.Points(dGeo, dMat); drops.frustumCulled = false; scene.add(drops);
    var dNext = 0;

    var W = 1, H = 1, halfW = 5, halfH = 3;
    var B = [];
    function spawn(b, fromBottom) {
      b.r = (mobile ? 0.35 : 0.3) + Math.pow(Math.random(), 1.6) * (mobile ? 0.85 : 1.15);
      b.x = (Math.random() * 2 - 1) * halfW * 0.95;
      b.y = fromBottom ? -halfH - b.r - Math.random() * 2 : (Math.random() * 2 - 1) * halfH;
      b.z = (Math.random() * 2 - 1) * 2.2;
      b.vy = 0.18 + Math.random() * 0.25;
      b.ph = Math.random() * 6.28; b.wob = 0.4 + Math.random() * 0.6;
      b.s = fromBottom ? 0 : 1; b.pop = 0; b.dead = false;
    }
    for (var i = 0; i < count; i++) { var b = {}; spawn(b, false); B.push(b); }

    function resize() {
      var r = el.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
      renderer.setSize(W, H, false); renderer.domElement.style.width = W + 'px'; renderer.domElement.style.height = H + 'px';
      cam.aspect = W / H; cam.updateProjectionMatrix();
      halfH = Math.tan(T.MathUtils.degToRad(cam.fov / 2)) * cam.position.z; halfW = halfH * cam.aspect;
    }
    resize();
    window.addEventListener('resize', resize);

    var mouse = new T.Vector2(9, 9), mWorld = new T.Vector3(99, 99, 0);
    var ray = new T.Raycaster();
    function toNDC(e) { var r = el.getBoundingClientRect(); return new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); }
    window.addEventListener('pointermove', function (e) { mouse.copy(toNDC(e)); mWorld.set(mouse.x * halfW, mouse.y * halfH, 0); }, { passive: true });

    function burst(b) {
      var n = 22;
      for (var k = 0; k < n; k++) {
        var j = dNext; dNext = (dNext + 1) % MAXD;
        var th = Math.random() * 6.283, ph = Math.acos(Math.random() * 2 - 1);
        var dir = new T.Vector3(Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph));
        dPos[j * 3] = b.x + dir.x * b.r; dPos[j * 3 + 1] = b.y + dir.y * b.r; dPos[j * 3 + 2] = b.z + dir.z * b.r;
        dVel[j].copy(dir).multiplyScalar(2.2 + Math.random() * 2.5);
        dLife[j] = 1; dSize[j] = 0.06 + Math.random() * 0.1;
      }
      dGeo.attributes.aSize.needsUpdate = true;
    }
    function pop(b) { if (b.pop || b.dead) return; b.pop = 0.0001; }
    el._popAt = function (e) {
      ray.setFromCamera(toNDC(e), cam);
      var hit = ray.intersectObject(mesh);
      if (hit.length) { pop(B[hit[0].instanceId]); return true; }
      return false;
    };
    window.addEventListener('pointerdown', function (e) {
      var r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      if (e.target.closest && e.target.closest('a,button,input,textarea,select,label')) return;
      el._popAt(e);
    });

    var m4 = new T.Matrix4(), q = new T.Quaternion(), sc = new T.Vector3(), ps = new T.Vector3(), AZ = new T.Vector3(0, 0, 1);
    var visible = true, t0 = performance.now(), last = t0, popTimer = 2.5;
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) last = performance.now(); }, { rootMargin: '120px' }).observe(el);

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = (now - t0) / 1000;
      uni.uTime.value = t;
      uni.uCalm.value += ((document.documentElement.classList.contains('calm') ? 1 : 0) - uni.uCalm.value) * 0.05;
      var calm = 1 - uni.uCalm.value * 0.6;
      var sv = scrollV; scrollV *= 0.85;
      var lift = Math.max(-2, Math.min(6, sv * 0.03));
      popTimer -= dt;
      if (popTimer <= 0) { popTimer = 3 + Math.random() * 4; var cand = B[(Math.random() * count) | 0]; if (cand.s > 0.95 && Math.abs(cand.y) < halfH * 0.7) pop(cand); }
      for (var i = 0; i < count; i++) {
        var b = B[i];
        if (b.dead) { b.dead -= dt; if (b.dead <= 0) spawn(b, true); m4.makeScale(0.0001, 0.0001, 0.0001); mesh.setMatrixAt(i, m4); continue; }
        b.y += (b.vy + lift * 0.35) * dt * calm;
        b.x += Math.sin(t * b.wob + b.ph) * 0.12 * dt * calm;
        var dx = b.x - mWorld.x, dy = b.y - mWorld.y, d2 = dx * dx + dy * dy, rr = (b.r + 0.9) * (b.r + 0.9);
        if (d2 < rr) { var dd = Math.sqrt(d2) || 1; var push = (1 - dd / (b.r + 0.9)) * 2.4 * dt; b.x += dx / dd * push; b.y += dy / dd * push; }
        if (sv > 60 && Math.random() < 0.004) pop(b);
        if (b.s < 1) b.s = Math.min(1, b.s + dt * 0.8);
        var s = b.r * (b.s < 1 ? (1 - Math.pow(1 - b.s, 3)) : 1);
        var wob = 1 + Math.sin(t * 2.2 + b.ph) * 0.025;
        if (b.pop) {
          b.pop += dt * 5;
          s *= 1 + b.pop * 0.25;
          if (b.pop >= 1) { burst(b); b.pop = 0; b.dead = 1.2 + Math.random() * 1.5; continue; }
        }
        if (b.y - b.r > halfH + 0.5) { spawn(b, true); continue; }
        ps.set(b.x, b.y, b.z); sc.set(s * wob, s / wob, s); q.setFromAxisAngle(AZ, Math.sin(t * 0.7 + b.ph) * 0.2);
        m4.compose(ps, q, sc); mesh.setMatrixAt(i, m4);
      }
      mesh.instanceMatrix.needsUpdate = true;
      for (var j = 0; j < MAXD; j++) {
        if (dLife[j] <= 0) continue;
        dVel[j].y -= 6 * dt; dVel[j].multiplyScalar(0.97);
        dPos[j * 3] += dVel[j].x * dt; dPos[j * 3 + 1] += dVel[j].y * dt; dPos[j * 3 + 2] += dVel[j].z * dt;
        dLife[j] = Math.max(0, dLife[j] - dt * 1.4);
      }
      dGeo.attributes.position.needsUpdate = true; dGeo.attributes.aLife.needsUpdate = true;
      renderer.render(scene, cam);
    }
    requestAnimationFrame(frame);
  }
  function init() { document.querySelectorAll('[data-bubbles]').forEach(function (el) { try { Scene(el); } catch (e) { console.warn('bulles', e); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
