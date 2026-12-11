import * as THREE from 'three';

/* Each station = a real project: a branded gate over the track, a big screen with the real product,
   and the real character as a cut-out standee. Everything starts as white paper and gets painted on arrival. */
const ST = [
 { k: 'toro', role: 'Brand, mascot, product UX UI, design system and React code', no: '01', kind: 'Product · SaaS', title: 'TORO', by: 'booking without phone calls', text: 'Booking for small businesses that never answer the phone. I built the brand, the mascot, the product UX, the design system and the code', tags: ['Product design', 'Mascot', 'Design system', 'React'], href: '/work/toro/', img: '/w/toro_ui.webp', ch: '/park/i/toro.webp', c: '#13B5CA', t: '#ffffff', c2: '#0B0E14', shot: 'front' },
 { k: 'chaeki', role: 'Name, identity, packaging and the website', no: '02', kind: 'Brand identity', title: 'CHA·EKI', by: 'a tea brand on rails', text: 'A Japanese tea brand built as a railway: six tea regions, six flavors, and packs that work like train tickets', tags: ['Naming', 'Identity', 'Packaging', 'Web'], href: '/work/chaeki/', img: '/ch/kv_hero.webp', c: '#2F7A5B', t: '#F1EADB', c2: '#D9432B', shot: 'low' },
 { k: 'lega6', role: 'Founder. Identity, mascot, 3D website and development', no: '03', kind: 'My studio', title: 'LEGA6', by: 'software that survives', text: 'My digital product studio. Identity, the dinosaur mascot and a 3D jungle website where the mascot steps out of the logo', tags: ['Founder', 'Identity', '3D web', 'Development'], href: '/work/lega6/', img: '/n/lg7_products.webp', ch: '/park/i/six.webp', c: '#123B33', t: '#E9F2EE', c2: '#0B7F8A', shot: 'orbit' },
 { k: 'richard', role: 'Product, conversation UX, UI, brand and development', no: '04', kind: 'Product · Fintech', title: 'Richard', by: 'the budget butler in WhatsApp', text: 'Type "80 pizza" and the butler logs it. The whole family sees what is left this month. Product, brand, app and site, end to end', tags: ['Product', 'Conversation UX', 'Branding', 'Code'], href: '/work/richard/', img: '/n/x_ri_bill.webp', ch: '/park/i/butler.webp', c: '#C9F23B', t: '#121212', c2: '#121212', shot: 'high' },
 { k: 'bernie', role: 'Product, UX UI, character and conversation design', no: '05', kind: 'Product · Health AI', title: 'Bernie', by: 'a calorie coach with a flame', text: 'Snap your plate in WhatsApp and Bernie counts it. Character, conversation design, the app and a track that connects users to their dietitian', tags: ['Character', 'AI product', 'UX UI'], href: '/work/bernie/', img: '/b/overview.webp', ch: '/park/i/bernie.webp', c: '#F45A21', t: '#ffffff', c2: '#ffffff', shot: 'front' },
 { k: 'modi', role: 'Logo, UX UI, design and development of the live site', no: '06', kind: 'Logo & website', title: 'MODI-IN', by: 'business intelligence, made visible', text: 'An OSINT and business-intelligence firm. I did everything: the logo, the UX, the design and the code of the live site', tags: ['Logo', 'UX UI', 'Website', 'Code'], href: '/work/modi-in/', img: '/n/mo_desk.webp', c: '#111111', t: '#F4F2EC', c2: '#C9F23B', shot: 'low' },
 { k: 'elal', role: 'Screen UI and wayfinding for public spaces', no: '07', kind: 'UI systems', title: 'El Al', by: 'read in one glance', text: 'Queue screens at the El Al counters in Ben Gurion Airport, and a queue kiosk for Yochananof supermarkets', tags: ['Screen UI', 'Wayfinding', 'Public space'], href: '/work/in-the-field/', img: '/n/x_elal_sign.webp', c: '#1F2F86', t: '#ffffff', c2: '#ffffff', shot: 'orbit' },
 { k: 'ai', role: 'AI images, video, characters and AI-assisted code', no: '08', kind: 'AI lab', title: 'AI Lab', by: 'ask the host', text: 'AI is in every step of how I work: images, video, code and copy. My intro film, characters and this whole park were made that way. Drop a coin', tags: ['AI images', 'AI video', 'Prompting', 'Code'], href: '/work/ai/', img: '/work/film_poster.jpg', ch: '/park/i/me.webp', c: '#1D2A5C', t: '#F2B705', c2: '#F2B705', shot: 'high', coin: true },
];
const FORTUNES = ['You will hire a designer who also ships the code. It will feel like cheating', 'Your next product gets a character people remember', 'A brand, a design system and a React app walk into a bar. One person built all three', 'Your roadmap moves faster this quarter. The reason has a CRT for a head'];

const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:760px)').matches, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rnd = (a, b) => a + Math.random() * (b - a);

function flat(reason) {
 console.warn('YUVALAND flat mode:', reason);
 document.body.classList.add('flat');
 const s = $('stations'); s.hidden = false;
 s.innerHTML = ST.map(st => `<article><img src="${st.img}" alt="${st.title}" loading="lazy"><div><span class="no">${st.no}</span><h2 style="font:400 clamp(34px,5vw,64px)/.95 var(--sign);color:var(--navy);margin-top:12px">${st.title}</h2><div class="by">${st.by}</div><p style="margin-top:12px;font-size:17px;line-height:1.5">${st.text}</p><a class="ticket" style="margin-top:16px" href="${st.href}">🎟 Case study</a></div></article>`).join('');
 $('load').classList.add('done');
}

let renderer;
try {
 renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance' });
 if (!renderer.getContext()) throw new Error('no gl');
} catch (e) { flat(e.message); }
if (renderer) main().catch(e => flat(e && e.message));

async function main() {
 renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75)); renderer.setSize(innerWidth, innerHeight);
 renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
 renderer.shadowMap.enabled = !mobile; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 const BG = new THREE.Color('#e7d8bf'); renderer.setClearColor(BG);
 const scene = new THREE.Scene(); scene.background = BG; scene.fog = new THREE.Fog(BG, 28, 75);
 const FOV = mobile ? 60 : 42;
 const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, .05, 200); scene.add(camera);
 scene.add(new THREE.HemisphereLight(0xfff4e2, 0x8a6a48, 1.9));
 const sun = new THREE.DirectionalLight(0xffe7c4, 2.3); sun.position.set(-8, 16, 10); sun.castShadow = !mobile;
 sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
 scene.add(sun, sun.target);
 try { await Promise.race([Promise.all([document.fonts.load('600 40px Caveat'), document.fonts.load('40px Bungee')]), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }

 /* ---------- loading the real project images ---------- */
 const manager = new THREE.LoadingManager();
 manager.onProgress = (u, a, b) => { const p = Math.round(a / b * 100); $('loadTxt').textContent = `Cutting paper… ${p}%`; $('loadBar').style.width = p + '%'; };
 const TL = new THREE.TextureLoader(manager);
 const loadTex = url => new Promise(res => TL.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => res(null)));
 const texs = await Promise.all(ST.map(s => loadTex(s.img)));
 const chs = await Promise.all(ST.map(s => s.ch ? loadTex(s.ch) : null));

 const GAP = mobile ? 12 : 13, X0 = 6;
 ST.forEach((s, i) => { s.side = i % 2 ? -1 : 1; s.pos = new THREE.Vector3(X0 + i * GAP, 0, s.side * 4.2); });
 const XEND = X0 + (ST.length - 1) * GAP;

 /* ---------- desk ---------- */
 const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
 const wood = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#b98a5a'; g.fillRect(0, 0, w, h);
  for (let p = 0; p < 6; p++) { const y = p * h / 6; g.fillStyle = `hsl(${28 + Math.random() * 6},${40 + Math.random() * 10}%,${46 + Math.random() * 8}%)`; g.fillRect(0, y, w, h / 6 - 3); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(0, y + h / 6 - 3, w, 3); }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${90 + Math.random() * 40},${50 + Math.random() * 20},20,${.05 + Math.random() * .12})`; g.lineWidth = .5 + Math.random() * 1.5; const y = Math.random() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 90 + y) * 3); g.stroke(); }
 }, [10, 3]);
 const table = new THREE.Mesh(new THREE.PlaneGeometry(240, 70), new THREE.MeshStandardMaterial({ map: wood, roughness: .62 }));
 table.rotation.x = -Math.PI / 2; table.position.set(XEND / 2, -.02, 0); table.receiveShadow = true; scene.add(table);
 const MATW = XEND + 24, MATD = 17;
 const matTop = new THREE.MeshStandardMaterial({ roughness: .9, map: tex(2048, 300, (g, w, h) => {
  g.fillStyle = '#1f6b55'; g.fillRect(0, 0, w, h); const s = w / MATW;
  g.strokeStyle = 'rgba(220,255,235,.2)'; g.lineWidth = 1;
  for (let x = 0; x < w; x += s * .5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += s * .5) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(240,255,245,.45)'; g.lineWidth = 1.6; for (let x = 0; x < w; x += s * 2.5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
 }) });
 const mat = new THREE.Mesh(new THREE.BoxGeometry(MATW, .04, MATD), [0, 0, matTop, 0, 0, 0].map(m => m || new THREE.MeshStandardMaterial({ color: '#174f40' })));
 mat.position.set(XEND / 2, 0, 0); mat.receiveShadow = true; scene.add(mat);
 // props: pencils, sketches of each project, swatches
 const pencil = (x, z, ry, col) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 2.6, 6), new THREE.MeshStandardMaterial({ color: col, roughness: .5 })); b.rotation.z = Math.PI / 2; const t = new THREE.Mesh(new THREE.ConeGeometry(.09, .32, 6), new THREE.MeshStandardMaterial({ color: '#e6c79c' })); t.rotation.z = -Math.PI / 2; t.position.x = 1.46; g.add(b, t); g.position.set(x, .1, z); g.rotation.y = ry; g.traverse(m => m.castShadow = true); scene.add(g); };
 for (let i = 0; i < ST.length + 2; i++) pencil(X0 - 4 + i * GAP * .9 + rnd(-2, 2), (i % 2 ? 1 : -1) * rnd(6.2, 7.6), rnd(0, 6.28), ['#F2B705', '#E8402E', '#1D2A5C', '#1BA39C'][i % 4]);
 ST.forEach((st, i) => {
  const sk = tex(600, 840, (g, w, h) => { g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(70,110,170,.18)'; for (let y = 60; y < h; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
   g.strokeStyle = '#3c3c46'; g.lineWidth = 2.2; g.strokeRect(70, 220, 460, 300); g.strokeRect(100, 250, 180, 110); for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(310, 270 + r * 40); g.lineTo(500, 270 + r * 40); g.stroke(); }
   g.fillStyle = '#2b2b33'; g.font = '600 60px Caveat'; g.fillText(st.title, 60, 120); g.font = '600 34px Caveat'; g.fillStyle = '#c0392b'; g.fillText('v' + (2 + i % 4) + ' · ' + st.kind, 60, 168);
   [st.c, st.c2, st.t].forEach((c, j) => { g.fillStyle = c; g.beginPath(); g.arc(90 + j * 70, 700, 26, 0, 7); g.fill(); g.strokeStyle = '#999'; g.lineWidth = 1; g.stroke(); }); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.36), new THREE.MeshStandardMaterial({ map: sk, roughness: .95 }));
  sh.rotation.x = -Math.PI / 2; sh.rotation.z = rnd(-.5, .5); sh.position.set(st.pos.x + rnd(-3, 3), .03 + i * .001, -st.side * 6.6); sh.receiveShadow = true; scene.add(sh);
 });

 /* ---------- track ---------- */
 const pts = [new THREE.Vector3(X0 - 12, .5, 0), new THREE.Vector3(X0 - 8, 2.2, -.4)];
 ST.forEach((st, i) => { const x = st.pos.x;
  pts.push(new THREE.Vector3(x - GAP * .34, i % 2 ? 2.8 : 1, st.side * .6));
  pts.push(new THREE.Vector3(x, 1.2, -st.side * .5));
  pts.push(new THREE.Vector3(x + GAP * .34, i % 2 ? .9 : 2.9, -st.side * .2)); });
 pts.push(new THREE.Vector3(XEND + 8, 1.2, 0), new THREE.Vector3(XEND + 12, .5, 0));
 const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', .5);
 const N = 1600, UP = new THREE.Vector3(0, 1, 0), frames = [];
 for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPointAt(t), T = curve.getTangentAt(t); const S = new THREE.Vector3().crossVectors(T, UP).normalize(); const U = new THREE.Vector3().crossVectors(S, T).normalize(); frames.push({ p, T, S, U }); }
 const fAt = t => frames[Math.round(clamp(t) * N)];
 const progU = { value: 0 };
 const railMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .35, transparent: true });
 railMat.onBeforeCompile = sh => { sh.uniforms.uProg = progU; sh.vertexShader = 'attribute float aU;varying float vU;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU;'); sh.fragmentShader = 'uniform float uProg;varying float vU;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix(vec3(.95,.94,.91), vec3(.91,.25,.18), step(vU, uProg));'); };
 [-1, 1].forEach(sd => { const rc = new THREE.CatmullRomCurve3(frames.map(f => f.p.clone().addScaledVector(f.S, sd * .2))); const TS = 1200, RS = 6;
  const geo = new THREE.TubeGeometry(rc, TS, .045, RS, false); const n = geo.attributes.position.count, au = new Float32Array(n);
  for (let v = 0; v < n; v++) au[v] = Math.floor(v / (RS + 1)) / TS; geo.setAttribute('aU', new THREE.BufferAttribute(au, 1));
  const m = new THREE.Mesh(geo, railMat); m.castShadow = true; scene.add(m); });
 const tieN = Math.floor(curve.getLength() / .28), Mx = new THREE.Matrix4();
 const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(.56, .045, .1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .6, transparent: true }), tieN);
 const paperCol = new THREE.Color('#efebe2'), tieCol = new THREE.Color('#F2B705');
 for (let i = 0; i < tieN; i++) { const f = fAt(i / tieN); Mx.makeBasis(f.S, f.U, f.T).setPosition(f.p.clone().addScaledVector(f.U, -.04)); ties.setMatrixAt(i, Mx); ties.setColorAt(i, paperCol); }
 ties.castShadow = true; scene.add(ties);
 const supN = Math.floor(curve.getLength() / 1.4); const sup = new THREE.InstancedMesh(new THREE.CylinderGeometry(.035, .05, 1, 6), new THREE.MeshStandardMaterial({ color: '#f1ede4', roughness: .8, transparent: true }), supN * 2);
 let si = 0; for (let i = 0; i < supN; i++) { const f = fAt(i / supN); if (f.p.y < .25) continue; [-1, 1].forEach(sd => { const q = f.p.clone().addScaledVector(f.S, sd * .2); Mx.makeScale(1, q.y, 1).setPosition(q.x, q.y / 2, q.z); sup.setMatrixAt(si++, Mx); }); }
 sup.count = si; sup.castShadow = true; scene.add(sup);
 let tiesPainted = 0;

 /* ---------- stations ---------- */
 const PAPER = new THREE.Color('#f3efe6');
 const bulbGeo = new THREE.SphereGeometry(.07, 8, 6);
 const paintShader = (mt, st) => { mt.onBeforeCompile = sh => {
  sh.uniforms.uBuilt = st.uB;
  sh.fragmentShader = 'uniform float uBuilt;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
   float g = dot(diffuseColor.rgb, vec3(.3,.59,.11));
   vec3 sketch = vec3(.96,.95,.92) * (.55 + .5*smoothstep(.15,.75,g));
   float wipe = smoothstep(uBuilt*1.2-.1, uBuilt*1.2-.16, vMapUv.y*.35 + (1.-vMapUv.x)*.0 + vMapUv.x*.65);
   float band = smoothstep(.05,0.,abs((vMapUv.y*.35+vMapUv.x*.65)-(uBuilt*1.2-.13))) * step(uBuilt,.995)*step(.005,uBuilt);
   diffuseColor.rgb = mix(sketch, diffuseColor.rgb, wipe) + vec3(1.,.72,.25)*band*.9;`); };
  mt.customProgramCacheKey = () => 'paint2'; };
 ST.forEach((st, i) => {
  st.uB = { value: 0 }; st.built = 0;
  const f = fAt(0); // placeholder, set after
  // station param on track (closest point)
  let best = 1e9, bu = 0; for (let j = 0; j <= N; j++) { const d = frames[j].p.distanceToSquared(new THREE.Vector3(st.pos.x, frames[j].p.y, st.pos.z)); if (d < best) { best = d; bu = j / N; } }
  st.tu = bu; const ft = fAt(bu);
  st.toward = new THREE.Vector3(ft.p.x - st.pos.x, 0, ft.p.z - st.pos.z).normalize();
  const g = new THREE.Group(); g.position.copy(st.pos); g.rotation.y = Math.atan2(st.toward.x, st.toward.z); scene.add(g); st.g = g;
  // the screen with the real product
  const tx = texs[i], ar = tx ? tx.image.width / tx.image.height : 16 / 9;
  let W = 6.2, H = W / ar; if (H > 4.4) { H = 4.4; W = H * ar; }
  const y0 = 1.1;
  st.screen = { W, H, cy: y0 + H / 2 };
  const frameM = new THREE.MeshStandardMaterial({ color: PAPER.clone(), roughness: .5 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(W + .5, H + .5, .22), frameM); frame.position.set(0, y0 + H / 2, -.14); frame.castShadow = true; g.add(frame);
  const legs = [-1, 1].map(sx => { const l = new THREE.Mesh(new THREE.BoxGeometry(.22, y0, .22), frameM); l.position.set(sx * W * .32, y0 / 2, -.14); l.castShadow = true; g.add(l); return l; });
  const scrM = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, color: tx ? '#ffffff' : st.c }); if (tx) paintShader(scrM, st);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(W, H), scrM); scr.position.set(0, y0 + H / 2, -.02); g.add(scr);
  // marquee sign on top with the project name
  const signTex = tex(1024, 220, (c, w, h) => { c.fillStyle = st.c; c.fillRect(0, 0, w, h); c.fillStyle = st.t; c.font = '400 120px Bungee'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st.title, w / 2, h / 2 + 8); c.fillStyle = st.t; for (let x = 24; x < w; x += 48) { c.beginPath(); c.arc(x, 16, 7, 0, 7); c.fill(); c.beginPath(); c.arc(x, h - 16, 7, 0, 7); c.fill(); } });
  const signM = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false, transparent: true });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(W, 5), Math.min(W, 5) * 220 / 1024), signM); sign.position.set(0, y0 + H + .25 + Math.min(W, 5) * 110 / 1024, -.02); g.add(sign);
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(Math.min(W, 5) + .2, Math.min(W, 5) * 220 / 1024 + .2, .16), frameM); signBack.position.copy(sign.position).setZ(-.12); g.add(signBack);
  st.signM = signM;
  // bulbs around the screen
  const per = []; const bw = W / 2 + .25, bh = H / 2 + .25; const nb = 34;
  for (let j = 0; j < nb; j++) { const t = j / nb, P = 2 * (bw + bh), d = t * 2 * P / 2; let x, y; const L = d * 2;
   if (L < 2 * bw) { x = -bw + L; y = bh; } else if (L < 2 * bw + 2 * bh) { x = bw; y = bh - (L - 2 * bw); } else if (L < 4 * bw + 2 * bh) { x = bw - (L - 2 * bw - 2 * bh); y = -bh; } else { x = -bw; y = -bh + (L - 4 * bw - 2 * bh); }
   per.push([x, y]); }
  const bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }), per.length);
  per.forEach(([x, y], j) => { Mx.makeTranslation(x, y0 + H / 2 + y, .0); bulbs.setMatrixAt(j, Mx); bulbs.setColorAt(j, new THREE.Color('#cfc8b8')); }); g.add(bulbs); st.bulbs = bulbs;
  // character standee
  if (chs[i]) { const ct = chs[i], car = ct.image.width / ct.image.height, ch = st.k === 'bernie' ? 2.4 : st.k === 'toro' ? 3.4 : 3.6, cw = ch * car;
   const cm = new THREE.MeshBasicMaterial({ map: ct, transparent: true, alphaTest: .4, toneMapped: false, side: THREE.DoubleSide }); paintShader(cm, st);
   const stand = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), cm); stand.geometry.translate(0, ch / 2, 0);
   const holder = new THREE.Group(); holder.position.set((W / 2 + cw / 2 + .5) * (i % 2 ? -1 : 1), 0, 1.2); holder.add(stand); g.add(holder);
   const base = new THREE.Mesh(new THREE.CylinderGeometry(cw * .35, cw * .4, .08, 24), frameM); base.position.y = .04; holder.add(base);
   const shadowStand = stand.clone(); shadowStand.material = new THREE.MeshBasicMaterial({ visible: false }); stand.castShadow = true;
   st.stand = holder; st.standMesh = stand; }
  // gate over the track
  const fg = fAt(bu - .02), gate = new THREE.Group(); gate.position.set(fg.p.x, 0, fg.p.z); gate.rotation.y = Math.atan2(fg.T.x, fg.T.z) + Math.PI / 2;
  const gateM = new THREE.MeshStandardMaterial({ color: PAPER.clone(), roughness: .45 }); st.gateM = gateM; st.frameM = frameM;
  const top = fg.p.y + 1.9;
  [-1, 1].forEach(sx => { const p = new THREE.Mesh(new THREE.BoxGeometry(.3, top, .3), gateM); p.position.set(sx * 1.25, top / 2, 0); p.castShadow = true; gate.add(p);
   const ball = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), gateM); ball.position.set(sx * 1.25, top + .2, 0); gate.add(ball); });
  const beamTex = tex(1024, 180, (c, w, h) => { c.fillStyle = st.c; c.fillRect(0, 0, w, h); c.fillStyle = st.t; c.font = '400 92px Bungee'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st.no + ' · ' + st.title, w / 2, h / 2 + 6); });
  const beamM = new THREE.MeshBasicMaterial({ map: beamTex, toneMapped: false }); st.beamM = beamM;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.1, .62, .18), [gateM, gateM, gateM, gateM, beamM, beamM]); beam.position.set(0, top - .05, 0); beam.castShadow = true; gate.add(beam);
  scene.add(gate); st.gate = gate;
 });
 const glow = new THREE.PointLight(0xffc27a, 0, 10, 1.6); scene.add(glow);

 /* ---------- car ---------- */
 const car = new THREE.Group(); const cmM = new THREE.MeshStandardMaterial({ color: '#E8402E', roughness: .35 });
 const body = new THREE.Mesh(new THREE.BoxGeometry(.9, .26, .5), cmM); body.position.z = -.05;
 const nose = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .9, 20, 1, false, 0, Math.PI), cmM); nose.rotation.z = Math.PI / 2; nose.rotation.y = Math.PI; nose.position.z = -.3;
 const stripe = new THREE.Mesh(new THREE.BoxGeometry(.92, .06, .52), new THREE.MeshStandardMaterial({ color: '#F2B705' })); stripe.position.set(0, .06, -.05);
 car.add(body, nose, stripe); car.position.set(0, -.66, -1.55); car.rotation.x = .1; car.scale.setScalar(.75); camera.add(car);

 /* ---------- dust ---------- */
 let dust; if (!rm) { const dn = mobile ? 120 : 240, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[i * 3] = rnd(-12, 12); dp[i * 3 + 1] = rnd(0, 7); dp[i * 3 + 2] = rnd(-8, 8); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const sprite = tex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,245,220,1)'); gr.addColorStop(1, 'rgba(255,245,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .07, map: sprite, transparent: true, opacity: .5, depthWrite: false })); scene.add(dust); }

 /* ---------- timeline ---------- */
 const SEG = []; let U = 0; const INTRO = 1.3, TRAV = 1.0, DWELL = 1.6, OUT = 1.2;
 SEG.push({ type: 'intro', a: U, b: U += INTRO });
 ST.forEach((st, i) => { SEG.push({ type: 'travel', i, a: U, b: U += TRAV }); SEG.push({ type: 'dwell', i, a: U, b: U += DWELL }); });
 SEG.push({ type: 'outro', a: U, b: U += OUT });
 const trackEl = $('track'); const sizeTrack = () => trackEl.style.height = (U * 100 + 100) + 'svh'; sizeTrack();
 const scrollMax = () => trackEl.offsetHeight - innerHeight;
 const DU = .012, uIn = i => ST[i].tu - DU, uOut = i => ST[i].tu + DU, U0 = .03, UEND = .985;
 const OV = { pos: new THREE.Vector3(XEND * .5, mobile ? 32 : 22, mobile ? 36 : 27), look: new THREE.Vector3(XEND * .5, 0, 0) };
 const OVEND = { pos: new THREE.Vector3(XEND * .5, mobile ? 36 : 26, mobile ? 40 : 31), look: new THREE.Vector3(XEND * .5, 0, -1) };
 function trackCam(u, P, L) { const f = fAt(u), fa = fAt(Math.min(u + .016, 1)); P.copy(f.p).addScaledVector(f.U, .62); L.copy(fa.p).addScaledVector(fa.U, .5); }
 function shotCam(st, l, P, L) {
  const n = st.toward, r = new THREE.Vector3(-n.z, 0, n.x), C = st.pos.clone().setY(st.screen.cy), D = (mobile ? 1.9 : 1.45) * Math.max(6.2, st.screen.W * 1.15);
  switch (st.shot) {
   case 'front': P.copy(C).addScaledVector(n, D - l * 1.2).addScaledVector(r, 1.2 - l * 2.4).setY(C.y + .2); break;
   case 'low': P.copy(C).addScaledVector(n, D * .95).addScaledVector(r, -2.2 + l * 3).setY(.7); break;
   case 'high': P.copy(C).addScaledVector(n, D * .9 - l).addScaledVector(r, -.8 + l * 1.6).setY(C.y + 3.4 - l * 1.4); break;
   case 'orbit': { const v = n.clone().applyAxisAngle(UP, -.55 + l * 1.1); P.copy(C).addScaledVector(v, D).setY(C.y + .6); break; }
  }
  L.copy(C).setY(C.y + .35);
  if (st.stand) { const sp = new THREE.Vector3(); st.stand.getWorldPosition(sp); L.lerp(sp.setY(C.y * .8), .18); }
 }

 /* ---------- HUD ---------- */
 const intro = $('intro'), card = $('card'), next = $('next'), prog = $('prog'), outro = $('outro');
 intro.querySelector('.t1').innerHTML = [...'YUVALAND'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
 prog.innerHTML = ST.map((s, i) => `<li><button type="button" data-i="${i}" aria-label="${s.title}">${i + 1}</button></li>`).join('');
 const segScroll = (type, i, f = .55) => { const s = SEG.find(x => x.type === type && x.i === i); return (s.a + (s.b - s.a) * f) / U * scrollMax(); };
 prog.addEventListener('click', e => { const b = e.target.closest('button'); if (b) scrollTo({ top: segScroll('dwell', +b.dataset.i), behavior: 'smooth' }); });
 document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: segScroll('dwell', 0, .2), behavior: 'smooth' }); }));
 let shown = -1, fi = 0;
 function fillCard(i) { const s = ST[i]; $('cNo').textContent = s.no; $('cKind').textContent = s.kind; $('cTitle').textContent = s.title; $('cBy').textContent = s.by; $('cBy').style.color = s.k === 'richard' ? '#5a7d00' : s.c; $('cText').textContent = s.text;
  $('cRole').textContent = s.role; $('cTags').innerHTML = s.tags.map(t => `<span>${t}</span>`).join(''); const a = $('cLink'); a.href = s.href; a.textContent = s.coin ? '🎟 How I use AI' : '🎟 Case study';
  $('coin').hidden = !s.coin; $('fortune').hidden = true; card.classList.toggle('right', s.side < 0 && !mobile); }
 $('coin').addEventListener('click', () => { const f = $('fortune'); f.hidden = false; f.textContent = '“' + FORTUNES[fi++ % FORTUNES.length] + '”'; });

 /* ---------- loop ---------- */
 let cur = 0, last = performance.now(), first = true;
 const camP = new THREE.Vector3(), camL = new THREE.Vector3(), aP = new THREE.Vector3(), aL = new THREE.Vector3(), bP = new THREE.Vector3(), bL = new THREE.Vector3(), tmp = new THREE.Color();
 function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, .05); last = now; const t = now / 1000;
  const target = clamp(scrollY / Math.max(1, scrollMax())) * U;
  cur += (target - cur) * (first ? 1 : 1 - Math.pow(.0008, dt)); first = false;
  const seg = SEG.find(s => cur >= s.a && cur <= s.b) || SEG[SEG.length - 1], k = clamp((cur - seg.a) / (seg.b - seg.a));
  let u = U0, w = 0, si = -1, carVis = 1;
  if (seg.type === 'intro') { const e = ease(sm(.1, 1, k)); trackCam(U0, bP, bL); camP.lerpVectors(OV.pos, bP, e); camL.lerpVectors(OV.look, bL, e); carVis = e > .85 ? 1 : 0; intro.style.opacity = 1 - sm(0, .35, k); intro.style.transform = `translateY(calc(-50% - ${k * 60}px))`; } else intro.style.opacity = 0;
  if (seg.type === 'travel') { const ua = seg.i ? uOut(seg.i - 1) : U0; u = ua + (uIn(seg.i) - ua) * ease(k); trackCam(u, camP, camL); }
  if (seg.type === 'dwell') { si = seg.i; u = uIn(si) + (uOut(si) - uIn(si)) * k; trackCam(u, aP, aL); w = ease(sm(0, .2, k)) * (1 - ease(sm(.84, 1, k))); shotCam(ST[si], k, bP, bL); camP.lerpVectors(aP, bP, w); camL.lerpVectors(aL, bL, w); carVis = w < .25 ? 1 : 0; ST[si].built = Math.max(ST[si].built, sm(.14, .55, k)); }
  if (seg.type === 'outro') { const e = ease(sm(0, .8, k)); u = uOut(ST.length - 1) + (UEND - uOut(ST.length - 1)) * Math.min(1, k * 2); trackCam(u, aP, aL); camP.lerpVectors(aP, OVEND.pos, e); camL.lerpVectors(aL, OVEND.look, e); carVis = e < .3 ? 1 : 0; ST.forEach(s => s.built = Math.max(s.built, e)); }
  outro.classList.toggle('on', seg.type === 'outro' && k > .55);
  camera.position.copy(camP); camera.lookAt(camL);
  if (carVis && !rm) { const f = fAt(u), fa = fAt(Math.min(u + .01, 1)); camera.rotateZ(clamp(new THREE.Vector3().crossVectors(f.T, fa.T).y * 18, -.22, .22)); camera.position.y += Math.sin(now / 70) * .004; }
  car.visible = carVis > 0;
  // frame the subject in the free half of the screen
  const ox = si >= 0 && !mobile ? (ST[si].side < 0 ? 1 : -1) * .16 * innerWidth * w : 0, oy = si >= 0 && mobile ? .2 * innerHeight * w : 0;
  if (Math.abs(ox) < .5 && Math.abs(oy) < .5) { if (camera.view && camera.view.enabled) camera.clearViewOffset(); } else camera.setViewOffset(innerWidth, innerHeight, ox, oy, innerWidth, innerHeight);
  const tf = 1 - w * .88; railMat.opacity = ties.material.opacity = sup.material.opacity = tf; railMat.depthWrite = ties.material.depthWrite = sup.material.depthWrite = tf > .6;
  progU.value = u;
  const pi = Math.floor(u * tieN);
  if (pi > tiesPainted) { for (let i = tiesPainted; i < pi && i < tieN; i++) ties.setColorAt(i, tieCol); tiesPainted = pi; ties.instanceColor.needsUpdate = true; }
  else if (pi < tiesPainted - 1) { for (let i = pi; i < tiesPainted; i++) ties.setColorAt(i, paperCol); tiesPainted = pi; ties.instanceColor.needsUpdate = true; }
  sun.position.set(camL.x - 8, 16, camL.z + 10); sun.target.position.copy(camL);
  let near = null, nd = 1e9;
  ST.forEach((st, i) => {
   // the train passing the gate also paints the station a little
   if (u > st.tu - .03) st.built = Math.max(st.built, sm(st.tu - .03, st.tu, u) * .15);
   const b = st.built; st.uB.value = b;
   const gb = sm(0, .5, b);
   st.gateM.color.copy(PAPER).lerp(tmp.set(st.c2 === '#ffffff' || st.c2 === '#F2B705' ? st.c : st.c2), gb);
   st.frameM.color.copy(PAPER).lerp(tmp.set(st.c), sm(.3, .9, b));
   st.beamM.color.setScalar(.25 + .75 * gb); st.signM.color.setScalar(.25 + .75 * sm(.3, .9, b)); st.signM.opacity = .35 + .65 * sm(.2, .8, b);
   if (b > .02) { const n = st.bulbs.count; for (let j = 0; j < n; j++) { const on = (Math.floor(t * 4) + j) % 3 ? 1 : .3; st.bulbs.setColorAt(j, b > .95 ? tmp.setHSL(.1, 1, .5 + .3 * on) : tmp.set('#cfc8b8').lerp(new THREE.Color('#ffcf7a'), b)); } st.bulbs.instanceColor.needsUpdate = true; }
   if (st.stand) { const sp = st.stand.getWorldPosition(new THREE.Vector3()); st.standMesh.rotation.y = Math.atan2(camera.position.x - sp.x, camera.position.z - sp.z) - st.g.rotation.y; if (b > .98 && !rm) { st.standMesh.position.y = Math.abs(Math.sin(t * 2.4 + i)) * .12; st.standMesh.rotation.z = Math.sin(t * 2.4 + i) * .04; } }
   st.gate.visible = !(si === i && w > .3);
   const dd = st.pos.distanceToSquared(camera.position); if (dd < nd) { nd = dd; near = st; }
  });
  if (near) { glow.position.copy(near.pos).addScaledVector(near.toward, 2).setY(near.screen.cy); glow.intensity = near.built * 4; }
  if (dust) { dust.position.set(camera.position.x, 0, camera.position.z); dust.rotation.y = t * .02; }
  prog.classList.toggle('on', seg.type !== 'intro' || k > .6);
  const ci = seg.type === 'dwell' || seg.type === 'travel' ? seg.i : -1;
  prog.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('done', ST[i].built > .98); b.classList.toggle('cur', i === ci); });
  const showCard = seg.type === 'dwell' && w > .45;
  if (showCard && shown !== seg.i) { fillCard(seg.i); shown = seg.i; }
  card.classList.toggle('on', showCard);
  if (showCard) $('cMeter').style.width = Math.round(ST[seg.i].built * 100) + '%';
  next.classList.toggle('on', seg.type === 'travel' && k > .1 && k < .9);
  if (seg.type === 'travel') $('nextName').textContent = ST[seg.i].title;
  renderer.render(scene, camera);
 }
 addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); sizeTrack(); });
 requestAnimationFrame(frame);
 setTimeout(() => $('load').classList.add('done'), 250);
 window.__park = { ST, SEG, U };
}
