/* Barkan · motion layer: word reveals, depth gauge, strata, 3D auger (three.js) */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* split headings into words for the reveal */
  $$('.sw').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'); w.className = 'w';
          const c = document.createElement('span'); c.className = 'c'; c.style.setProperty('--i', i++); c.textContent = t;
          w.appendChild(c); f.appendChild(w);
        });
        n.replaceWith(f);
      }
    });
    walk(el);
  });
  $$('.card,.values>div,.pj figure,.photo,.facts li,.form').forEach(e => e.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.sw,.rv').forEach(e => io.observe(e));
  requestAnimationFrame(() => $('.hero .sw') && $('.hero .sw').classList.add('in'));

  /* header, gauge, hero parallax */
  const top = $('.top'), gauge = $('.gauge'), fill = $('.g-fill'), dep = $('#depth'), lay = $('#layer'), heroImg = $('.hero-bg img');
  const secs = $$('[data-layer]');
  const MAXD = 30; // gauge metres over the whole page (visual metaphor)
  let sy = scrollY;
  function onScroll() {
    sy = scrollY;
    const H = document.documentElement.scrollHeight - innerHeight, p = H > 0 ? Math.min(1, sy / H) : 0;
    top.classList.toggle('solid', sy > 40);
    gauge.classList.toggle('on', sy > innerHeight * .5);
    fill.style.height = (p * 100).toFixed(1) + '%';
    dep.textContent = (p * MAXD).toFixed(1);
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .5) cur = s;
    if (lay.textContent !== cur.dataset.layer) lay.textContent = cur.dataset.layer;
    gauge.classList.toggle('dark', cur.matches('.projects,.clients'));
    if (heroImg && !RM && sy < innerHeight * 1.2) heroImg.style.transform = `scale(1.08) translate3d(0,${(sy * .18).toFixed(1)}px,0)`;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* form: front-end only in this prototype */
  const form = $('#form'), msg = $('#fmsg');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.name.value.trim() && /^0\d{8,9}$/.test(form.phone.value.replace(/\D/g, ''));
    msg.textContent = ok ? 'תודה, נחזור אליכם בהקדם.' : 'נא למלא שם ומספר טלפון תקין.';
  });

  /* ---------------- 3D auger ---------------- */
  const cv = $('#auger');
  if (!cv || !window.THREE || innerWidth <= 1000) return;
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return; }
  const T = THREE;
  R.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  R.outputEncoding = T.sRGBEncoding;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100);
  cam.position.set(0, 0, 18);

  // lights: warm key, cool fill, orange rim
  scene.add(new T.HemisphereLight(0xfff1e0, 0x2a1e16, .9));
  const key = new T.DirectionalLight(0xffffff, 1.6); key.position.set(6, 8, 10); scene.add(key);
  const rim = new T.DirectionalLight(0xf26a1b, 1.4); rim.position.set(-8, -2, -6); scene.add(rim);
  const fillL = new T.DirectionalLight(0x9fb3ff, .5); fillL.position.set(-6, 4, 8); scene.add(fillL);

  const auger = new T.Group(); scene.add(auger);
  const steel = new T.MeshStandardMaterial({ color: 0xb9bdc2, metalness: .55, roughness: .38, side: T.DoubleSide });
  const dark = new T.MeshStandardMaterial({ color: 0x4a4f57, metalness: .5, roughness: .5 });
  const rust = new T.MeshStandardMaterial({ color: 0xd2621f, metalness: .35, roughness: .55 });

  // helical flight: ribbon between inner and outer radius
  const L = 26, turns = 11, r0 = .42, r1 = 1.55, seg = turns * 64;
  const pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = t * turns * Math.PI * 2, y = L / 2 - t * L;
    const c = Math.cos(a), s = Math.sin(a);
    pos.push(r0 * c, y, r0 * s, r1 * c, y - .12, r1 * s);
    if (i < seg) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const fg = new T.BufferGeometry();
  fg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); fg.setIndex(idx); fg.computeVertexNormals();
  auger.add(new T.Mesh(fg, steel));
  // flight edge (thick lip)
  const edgePts = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg, a = t * turns * Math.PI * 2; edgePts.push(new T.Vector3(r1 * Math.cos(a), L / 2 - t * L - .12, r1 * Math.sin(a))); }
  auger.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(edgePts), seg, .07, 6, false), steel));
  // shaft
  auger.add(new T.Mesh(new T.CylinderGeometry(r0, r0, L + 2, 32), dark));
  // drill head with teeth at the bottom
  const head = new T.Mesh(new T.ConeGeometry(r1 * .9, 1.6, 32), rust); head.position.y = -L / 2 - .9; head.rotation.x = Math.PI; auger.add(head);
  for (let k = 0; k < 6; k++) {
    const tooth = new T.Mesh(new T.ConeGeometry(.16, .6, 8), dark);
    const a = k / 6 * Math.PI * 2; tooth.position.set(Math.cos(a) * r1 * .7, -L / 2 - .3, Math.sin(a) * r1 * .7); tooth.rotation.x = Math.PI; auger.add(tooth);
  }
  auger.rotation.z = .06;

  // soil crumbs riding the flights
  const N = 260, cg = new T.BufferGeometry(), cp = new Float32Array(N * 3), cd = [];
  for (let i = 0; i < N; i++) cd.push({ a: Math.random() * Math.PI * 2, y: Math.random() * L - L / 2, r: r1 * (1 + Math.random() * .5), s: .3 + Math.random() * .7 });
  cg.setAttribute('position', new T.BufferAttribute(cp, 3));
  const crumbs = new T.Points(cg, new T.PointsMaterial({ color: 0x8a5a36, size: .09, transparent: true, opacity: .85 }));
  scene.add(crumbs);

  function size() { const w = cv.clientWidth, h = cv.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();

  let last = performance.now(), spin = 0, prevY = sy, vel = 0, mx = 0, tmx = 0;
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; }, { passive: true });
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const dy = sy - prevY; prevY = sy; vel += (dy - vel) * .15;
    spin += dt * (RM ? 0 : .6) + vel * .004;
    auger.rotation.y = spin;
    const show = sy > innerHeight * .55; cv.classList.toggle('on', show);
    // drill down: the auger sinks slightly as you scroll, camera follows
    const H = document.documentElement.scrollHeight - innerHeight, p = H > 0 ? sy / H : 0;
    auger.position.y = 4 - p * 8;
    mx += (tmx - mx) * .05; cam.position.x = mx * 2; cam.lookAt(0, auger.position.y - 2, 0);
    for (let i = 0; i < N; i++) {
      const c = cd[i]; c.a += dt * c.s * 2 + vel * .002; c.y += dt * c.s * .8 + Math.abs(vel) * .004;
      if (c.y > L / 2) c.y = -L / 2;
      cp[i * 3] = Math.cos(c.a + spin) * c.r; cp[i * 3 + 1] = c.y + auger.position.y; cp[i * 3 + 2] = Math.sin(c.a + spin) * c.r;
    }
    cg.attributes.position.needsUpdate = true;
    if (show) R.render(scene, cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
