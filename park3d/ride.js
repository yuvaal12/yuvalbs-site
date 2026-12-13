import * as THREE from 'three';

/* Each station = a real project: a branded gate over the track, a big screen with the real product,
   and the real character as a cut-out standee. Everything starts as white paper and gets painted on arrival. */
const ST = [
 { k: 'toro', vid: '/work/chars/toro.mp4', role: 'Brand, mascot, product UX UI, design system and React code', no: '01', kind: 'Product · SaaS', title: 'TORO', by: 'booking without phone calls', text: 'Booking for small businesses that never answer the phone. I built the brand, the mascot, the product UX, the design system and the code', tags: ['Product design', 'Mascot', 'Design system', 'React'], href: '/work/toro/', img: '/w/toro_ui.webp', ch: '/park/i/toro.webp', c: '#13B5CA', t: '#ffffff', c2: '#0B0E14', shot: 'front' },
 { k: 'chaeki', role: 'Name, identity, packaging and the website', no: '02', kind: 'Brand identity', title: 'CHA·EKI', by: 'a tea brand on rails', text: 'A Japanese tea brand built as a railway: six tea regions, six flavors, and packs that work like train tickets', tags: ['Naming', 'Identity', 'Packaging', 'Web'], href: '/work/chaeki/', img: '/ch/kv_hero.webp', c: '#2F7A5B', t: '#F1EADB', c2: '#D9432B', shot: 'low' },
 { k: 'lega6', vid: '/park3d/c/six.mp4', role: 'Founder. Identity, mascot, 3D website and development', no: '03', kind: 'My studio', title: 'LEGA6', by: 'software that survives', text: 'My digital product studio. Identity, the dinosaur mascot and a 3D jungle website where the mascot steps out of the logo', tags: ['Founder', 'Identity', '3D web', 'Development'], href: '/work/lega6/', img: '/n/lg7_products.webp', ch: '/park/i/six.webp', c: '#123B33', t: '#E9F2EE', c2: '#0B7F8A', shot: 'orbit' },
 { k: 'richard', vid: '/work/chars/butler.mp4', role: 'Product, conversation UX, UI, brand and development', no: '04', kind: 'Product · Fintech', title: 'Richard', by: 'the budget butler in WhatsApp', text: 'Type "80 pizza" and the butler logs it. The whole family sees what is left this month. Product, brand, app and site, end to end', tags: ['Product', 'Conversation UX', 'Branding', 'Code'], href: '/work/richard/', img: '/n/x_ri_bill.webp', ch: '/park/i/butler.webp', c: '#C9F23B', t: '#121212', c2: '#121212', shot: 'high' },
 { k: 'bernie', vid: '/work/chars/bernie.mp4', role: 'Product, UX UI, character and conversation design', no: '05', kind: 'Product · Health AI', title: 'Bernie', by: 'a calorie coach with a flame', text: 'Snap your plate in WhatsApp and Bernie counts it. Character, conversation design, the app and a track that connects users to their dietitian', tags: ['Character', 'AI product', 'UX UI'], href: '/work/bernie/', img: '/b/overview.webp', ch: '/park/i/bernie.webp', c: '#F45A21', t: '#ffffff', c2: '#ffffff', shot: 'front' },
 { k: 'modi', role: 'Logo, UX UI, design and development of the live site', no: '06', kind: 'Logo & website', title: 'MODI-IN', by: 'business intelligence, made visible', text: 'An OSINT and business-intelligence firm. I did everything: the logo, the UX, the design and the code of the live site', tags: ['Logo', 'UX UI', 'Website', 'Code'], href: '/work/modi-in/', img: '/n/mo_desk.webp', c: '#111111', t: '#F4F2EC', c2: '#C9F23B', shot: 'low' },
 { k: 'elal', role: 'Screen UI and wayfinding for public spaces', no: '07', kind: 'UI systems', title: 'El Al', by: 'read in one glance', text: 'Queue screens at the El Al counters in Ben Gurion Airport, and a queue kiosk for Yochananof supermarkets', tags: ['Screen UI', 'Wayfinding', 'Public space'], href: '/work/in-the-field/', img: '/n/x_elal_sign.webp', c: '#1F2F86', t: '#ffffff', c2: '#ffffff', shot: 'orbit' },
 { k: 'ai', vid: '/work/chars/yuval.mp4', role: 'AI images, video, characters and AI-assisted code', no: '08', kind: 'AI lab', title: 'AI Lab', by: 'ask the host', text: 'AI is in every step of how I work: images, video, code and copy. My intro film, characters and this whole park were made that way. Drop a coin', tags: ['AI images', 'AI video', 'Prompting', 'Code'], href: '/work/ai/', img: '/work/film_poster_he.jpg', ch: '/park/i/me.webp', c: '#1D2A5C', t: '#F2B705', c2: '#F2B705', shot: 'high', coin: true },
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
 try { await Promise.race([Promise.all([document.fonts.load('600 40px Caveat'), document.fonts.load('40px "Instrument Serif"'), document.fonts.load('italic 40px "Instrument Serif"')]), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }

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
 const pts = [new THREE.Vector3(X0 - 16, .5, 0), new THREE.Vector3(X0 - 12, 2.6, 0), new THREE.Vector3(X0 - 8.5, 5.6, 0), new THREE.Vector3(X0 - 6.6, 5.9, 0), new THREE.Vector3(X0 - 4.6, 2.2, -.3)];
 ST.forEach((st, i) => { const x = st.pos.x;
  pts.push(new THREE.Vector3(x - GAP * .3, .7, st.side * .5));
  pts.push(new THREE.Vector3(x, 1.1, -st.side * .5));
  pts.push(new THREE.Vector3(x + GAP * .27, i % 2 ? 2.6 : 4.4, -st.side * .3)); });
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
  const signTex = tex(1024, 220, (c, w, h) => { c.fillStyle = st.c; c.fillRect(0, 0, w, h); c.fillStyle = st.t; c.font = 'italic 400 150px "Instrument Serif"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st.title, w / 2, h / 2 + 8); c.fillStyle = st.t; for (let x = 24; x < w; x += 48) { c.beginPath(); c.arc(x, 16, 7, 0, 7); c.fill(); c.beginPath(); c.arc(x, h - 16, 7, 0, 7); c.fill(); } });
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
  if (chs[i]) { let ct = chs[i], car = ct.image.width / ct.image.height; const ch = st.k === 'bernie' ? 2.6 : st.k === 'toro' ? 3.4 : 3.6;
   let packed = false;
   if (st.vid) { const v = document.createElement('video'); v.src = st.vid; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.crossOrigin = 'anonymous'; v.preload = 'auto';
    const vt = new THREE.VideoTexture(v); vt.colorSpace = THREE.SRGBColorSpace; vt.minFilter = THREE.LinearFilter; st.video = v; st.vtex = vt; st.ctImg = ct; packed = true;
    const VS = { toro: [920, 580], butler: [736, 680], bernie: [1120, 680], yuval: [1008, 1000], six: [2160, 1080] }[st.vid.split('/').pop().replace('.mp4', '')] || [1000, 1000];
    car = VS[0] / 2 / VS[1]; ct = vt; }
   const cw = ch * car;
   const cm = new THREE.MeshBasicMaterial({ map: ct, transparent: true, toneMapped: false, side: THREE.DoubleSide, depthWrite: false });
   if (packed) { cm.onBeforeCompile = sh => { sh.uniforms.uBuilt = st.uB; sh.fragmentShader = 'uniform float uBuilt;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
     vec4 cc = texture2D(map, vec2(vMapUv.x*.5, vMapUv.y)); float al = texture2D(map, vec2(.5+vMapUv.x*.5, vMapUv.y)).r;
     float g = dot(cc.rgb, vec3(.3,.59,.11)); vec3 sketch = vec3(.96,.95,.92)*(.55+.5*smoothstep(.15,.75,g));
     float wipe = smoothstep(uBuilt*1.25-.05, uBuilt*1.25-.12, 1.-vMapUv.y);
     diffuseColor.rgb = mix(sketch, cc.rgb, wipe); diffuseColor.a *= smoothstep(.35,.6,al); if (diffuseColor.a < .02) discard;`); }; cm.customProgramCacheKey = () => 'packed'; }
   else { cm.alphaTest = .4; paintShader(cm, st); }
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
  const beamTex = tex(1024, 180, (c, w, h) => { c.fillStyle = st.c; c.fillRect(0, 0, w, h); c.fillStyle = st.t; c.font = '400 104px "Instrument Serif"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st.title, w / 2, h / 2 + 8); c.font = '500 30px "JetBrains Mono"'; c.textAlign = 'left'; c.fillText(st.no, 28, 44); });
  const beamM = new THREE.MeshBasicMaterial({ map: beamTex, toneMapped: false }); st.beamM = beamM;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.1, .62, .18), [gateM, gateM, gateM, gateM, beamM, beamM]); beam.position.set(0, top - .05, 0); beam.castShadow = true; gate.add(beam);
  scene.add(gate); st.gate = gate;
 });

 /* ---------- a moving ride for every project, in its own colors ---------- */
 const M = (c, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: PAPER.clone(), roughness: .45, ...o }); m.userData.c = new THREE.Color(c); return m; };
 const mk = (geo, m, par, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; par.add(o); return o; };
 ST.forEach((st, i) => {
  const R = new THREE.Group(); const side = i % 2 ? 1 : -1; R.position.set(side * (st.screen.W / 2 + 2.1), 0, 2.2); st.g.add(R); st.ride = R; st.mats = [];
  const m = (c, o) => { const x = M(c, o); st.mats.push(x); return x; };
  const base = mk(new THREE.CylinderGeometry(1.7, 1.8, .16, 40), m(st.c2 === '#ffffff' ? '#e9e4da' : st.c2), R, 0, .08, 0); base.receiveShadow = true;
  st.anim = () => { };
  if (st.k === 'toro') { const loop = mk(new THREE.TorusGeometry(1.25, .06, 10, 60), m(st.c), R, 0, 1.55, 0);
   [-1, 1].forEach(sx => mk(new THREE.BoxGeometry(.12, 1.5, .12), m(st.c), R, sx * .9, .8, 0));
   const cart = new THREE.Group(); mk(new THREE.BoxGeometry(.36, .2, .26), m('#E5484D'), cart, 0, 0, 0); R.add(cart);
   st.anim = (t, v) => { const a = t * 2.4 * v; cart.position.set(Math.sin(a) * 1.25, 1.55 - Math.cos(a) * 1.25, 0); cart.rotation.z = -a; }; }
  if (st.k === 'chaeki') { mk(new THREE.TorusGeometry(1.35, .04, 8, 60), m('#6b5a45'), R, 0, .22, 0).rotation.x = Math.PI / 2;
   const cars = ['#2F7A5B', '#D9432B', '#E2AE1C', '#D9788A', '#5E7D32'].map((c, j) => mk(new THREE.CylinderGeometry(.16, .16, .34, 16), m(c), R, 0, .38, 0));
   [0, 1, 2].forEach(j => { const h = mk(new THREE.BoxGeometry(.4, .4, .4), m(['#2F7A5B', '#D9432B', '#D9788A'][j]), R, Math.cos(j * 2.1) * .5, .36, Math.sin(j * 2.1) * .5); mk(new THREE.ConeGeometry(.34, .3, 4), m('#8A4B2A'), R, h.position.x, .7, h.position.z).rotation.y = Math.PI / 4; });
   st.anim = (t, v) => cars.forEach((c, j) => { const a = t * 1.1 * v - j * .42; c.position.set(Math.cos(a) * 1.35, .38, Math.sin(a) * 1.35); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.y = 0; c.lookAt(R.localToWorld(new THREE.Vector3(Math.cos(a + .1) * 1.35, .38, Math.sin(a + .1) * 1.35))); c.rotateX(Math.PI / 2); }); }
  if (st.k === 'lega6') { mk(new THREE.CylinderGeometry(.22, .3, 4.6, 16), m('#3f5148'), R, 0, 2.3, 0); mk(new THREE.ConeGeometry(.5, .6, 16), m('#0B7F8A'), R, 0, 4.9, 0);
   const ring = mk(new THREE.TorusGeometry(.55, .13, 10, 24), m('#E8402E'), R, 0, .6, 0); ring.rotation.x = Math.PI / 2;
   [0, 1, 2, 3, 4].forEach(j => { const l = mk(new THREE.ConeGeometry(.5, 1.2, 4), m('#2f7a4b'), R, Math.cos(j * 1.25) * 1.2, .7, Math.sin(j * 1.25) * 1.2); l.rotation.z = Math.cos(j) * .4; });
   st.anim = (t, v) => { const c = (t * .35 * v) % 1; const y = c < .7 ? .6 + c / .7 * 3.6 : c < .78 ? 4.2 : 4.2 - Math.pow((c - .78) / .22, 2) * 3.6; ring.position.y = y; }; }
  if (st.k === 'richard') { mk(new THREE.CylinderGeometry(.09, .09, 2.6, 10), m('#121212'), R, 0, 1.3, 0); const can = mk(new THREE.ConeGeometry(1.7, .8, 24), m('#C9F23B'), R, 0, 2.85, 0);
   mk(new THREE.CylinderGeometry(1.72, 1.72, .14, 32), m('#121212'), R, 0, 2.4, 0);
   const spin = new THREE.Group(); R.add(spin); const coins = [];
   for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2; mk(new THREE.CylinderGeometry(.025, .025, 2.2, 6), m('#d9b44a'), spin, Math.cos(a) * 1.3, 1.3, Math.sin(a) * 1.3); const c = mk(new THREE.CylinderGeometry(.32, .32, .08, 24), m('#E2B33C', { metalness: .5, roughness: .3 }), spin, Math.cos(a) * 1.3, 1, Math.sin(a) * 1.3); c.rotation.x = Math.PI / 2; c.rotation.z = a; coins.push(c); }
   st.anim = (t, v) => { spin.rotation.y = t * .8 * v; can.rotation.y = spin.rotation.y; coins.forEach((c, j) => c.position.y = 1 + Math.sin(t * 2.2 + j) * .22 * v); }; }
  if (st.k === 'bernie') { mk(new THREE.CylinderGeometry(.12, .14, 3.2, 12), m('#ffffff'), R, 0, 1.6, 0); const top = new THREE.Group(); top.position.y = 3.2; R.add(top);
   mk(new THREE.CylinderGeometry(1.5, 1.5, .14, 32), m('#F45A21'), top, 0, 0, 0); mk(new THREE.ConeGeometry(.5, .9, 16), m('#F45A21'), top, 0, .5, 0); mk(new THREE.SphereGeometry(.26, 16, 12), m('#FFD43B'), top, 0, .35, 0);
   const arms = [];
   for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2, arm = new THREE.Group(); arm.position.set(Math.cos(a) * 1.35, -.05, Math.sin(a) * 1.35); arm.rotation.y = -a; top.add(arm);
    mk(new THREE.CylinderGeometry(.012, .012, 1.4, 4), m('#bbbbbb'), arm, 0, -.7, 0); mk(new THREE.BoxGeometry(.24, .08, .24), m(j % 2 ? '#ffffff' : '#F45A21'), arm, 0, -1.42, 0); arms.push(arm); }
   st.anim = (t, v) => { top.rotation.y = t * 1.4 * v; arms.forEach(a => a.rotation.z = .55 * v + Math.sin(t * 3) * .03); }; }
  if (st.k === 'modi') { [-1, 1].forEach(sx => { const l = mk(new THREE.BoxGeometry(.1, 2.6, .1), m('#111111'), R, sx * .5, 1.3, 0); l.rotation.z = sx * .18; });
   const wheel = new THREE.Group(); wheel.position.y = 2.5; R.add(wheel); mk(new THREE.TorusGeometry(1.4, .05, 8, 48), m('#111111'), wheel, 0, 0, 0);
   const cabs = [];
   for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2; const sp = mk(new THREE.BoxGeometry(.04, 1.4, .04), m('#111111'), wheel, Math.cos(a) * .7, Math.sin(a) * .7, 0); sp.rotation.z = a + Math.PI / 2; const c = mk(new THREE.BoxGeometry(.28, .26, .26), m(j === 0 ? '#C9F23B' : '#F4F2EC'), R, 0, 0, 0); cabs.push([c, a]); }
   st.anim = (t, v) => { wheel.rotation.z = t * .4 * v; cabs.forEach(([c, a]) => { const b = a + wheel.rotation.z; c.position.set(Math.cos(b) * 1.4, 2.5 + Math.sin(b) * 1.4 - .2, 0); }); }; }
  if (st.k === 'elal') { mk(new THREE.CylinderGeometry(.22, .3, 3, 16), m('#1F2F86'), R, 0, 1.5, 0); mk(new THREE.CylinderGeometry(.42, .3, .4, 16), m('#ffffff'), R, 0, 3.1, 0);
   const hub = new THREE.Group(); hub.position.y = 2.6; R.add(hub); const planes = [];
   for (let j = 0; j < 4; j++) { const a = j / 4 * Math.PI * 2, arm = new THREE.Group(); arm.rotation.y = a; hub.add(arm); mk(new THREE.BoxGeometry(1.4, .04, .04), m('#1F2F86'), arm, .7, 0, 0);
    const pl = new THREE.Group(); pl.position.set(1.45, -.1, 0); arm.add(pl); const fu = mk(new THREE.CapsuleGeometry(.09, .42, 4, 10), m('#ffffff'), pl, 0, 0, 0); fu.rotation.x = Math.PI / 2; mk(new THREE.BoxGeometry(.6, .03, .14), m('#ffffff'), pl, 0, 0, 0); mk(new THREE.BoxGeometry(.03, .14, .1), m('#1F2F86'), pl, 0, .1, -.2); planes.push(pl); }
   st.anim = (t, v) => { hub.rotation.y = -t * 1.1 * v; hub.position.y = 2.2 + (Math.sin(t * .8) * .5 + .5) * .8 * v; planes.forEach((p, j) => p.rotation.z = -.25 * v); }; }
  if (st.k === 'ai') { const plat = new THREE.Group(); plat.position.y = .2; R.add(plat); mk(new THREE.CylinderGeometry(1.5, 1.5, .1, 40), m('#1D2A5C'), plat, 0, 0, 0); const cups = [];
   for (let j = 0; j < 4; j++) { const a = j / 4 * Math.PI * 2, cg = new THREE.Group(); cg.position.set(Math.cos(a) * .9, .05, Math.sin(a) * .9); plat.add(cg); mk(new THREE.CylinderGeometry(.36, .26, .4, 20, 1, true), m(j % 2 ? '#F2B705' : '#8A4B2A', { side: THREE.DoubleSide }), cg, 0, .25, 0); cups.push(cg); }
   const orb = mk(new THREE.SphereGeometry(.32, 24, 16), new THREE.MeshBasicMaterial({ color: '#9ad8ff', toneMapped: false }), plat, 0, .6, 0); st.orb = orb;
   st.anim = (t, v) => { plat.rotation.y = t * .7 * v; cups.forEach((c, j) => c.rotation.y = t * 2.5 * v * (j % 2 ? 1 : -1)); orb.scale.setScalar(1 + Math.sin(t * 3) * .08 * v); }; }
 });

 /* ---------- visitors walking around the park ---------- */
 const PEOPLE = mobile ? 90 : 170, pcol = ['#E8402E', '#1D2A5C', '#F2B705', '#1BA39C', '#ffffff', '#8A4B2A', '#D9788A', '#2F7A5B', '#C9F23B', '#5a5a66'];
 const bodyI = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.075, .2, 3, 8), new THREE.MeshStandardMaterial({ roughness: .7 }), PEOPLE);
 const headI = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshStandardMaterial({ color: '#e7b991', roughness: .7 }), PEOPLE);
 const people = [];
 for (let i = 0; i < PEOPLE; i++) { const st = ST[i % ST.length]; const kind = Math.random();
  const p = { cx: st.pos.x + rnd(-2, 2), cz: st.pos.z + st.toward.z * 3.2 + rnd(-1, 1), r: rnd(1.6, 4.2), a: rnd(0, 6.28), sp: (Math.random() < .5 ? 1 : -1) * rnd(.08, .22), ph: rnd(0, 6.28), s: rnd(.85, 1.15), walk: kind > .18 };
  if (kind > .7) { p.cx = rnd(X0 - 6, XEND + 6); p.cz = rnd(-7, 7); p.lin = true; p.dir = Math.random() < .5 ? 1 : -1; p.sp = rnd(.5, 1.1); }
  people.push(p); bodyI.setColorAt(i, new THREE.Color(pcol[i % pcol.length])); }
 bodyI.castShadow = headI.castShadow = true; scene.add(bodyI, headI);
 const Pm = new THREE.Matrix4(), Pq = new THREE.Quaternion(), Ps = new THREE.Vector3(), Pv = new THREE.Vector3();
 function movePeople(t, dt) {
  for (let i = 0; i < PEOPLE; i++) { const p = people[i]; let x, z, yaw;
   if (p.lin) { p.cx += p.dir * p.sp * dt; if (p.cx > XEND + 10) p.cx = X0 - 10; if (p.cx < X0 - 10) p.cx = XEND + 10; x = p.cx; z = p.cz + Math.sin(t * .3 + p.ph) * .6; yaw = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
   else { if (p.walk) p.a += p.sp * dt; x = p.cx + Math.cos(p.a) * p.r; z = p.cz + Math.sin(p.a) * p.r * .6; yaw = -p.a + (p.sp > 0 ? 0 : Math.PI); }
   const bob = p.walk ? Math.abs(Math.sin(t * 7 + p.ph)) * .04 : Math.sin(t * 2 + p.ph) * .005;
   Pq.setFromAxisAngle(UP, yaw); Ps.setScalar(p.s);
   Pm.compose(Pv.set(x, .2 * p.s + bob + .02, z), Pq, Ps); bodyI.setMatrixAt(i, Pm);
   Pm.compose(Pv.set(x, .42 * p.s + bob + .02, z), Pq, Ps); headI.setMatrixAt(i, Pm); }
  bodyI.instanceMatrix.needsUpdate = headI.instanceMatrix.needsUpdate = true;
 }
 const glow = new THREE.PointLight(0xffc27a, 0, 10, 1.6); scene.add(glow);

 /* ---------- car ---------- */
 const car = new THREE.Group(); const cmM = new THREE.MeshStandardMaterial({ color: '#E8402E', roughness: .35 });
 const body = new THREE.Mesh(new THREE.BoxGeometry(.9, .26, .5), cmM); body.position.z = -.05;
 const nose = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .9, 20, 1, false, 0, Math.PI), cmM); nose.rotation.z = Math.PI / 2; nose.rotation.y = Math.PI; nose.position.z = -.3;
 const stripe = new THREE.Mesh(new THREE.BoxGeometry(.92, .06, .52), new THREE.MeshStandardMaterial({ color: '#F2B705' })); stripe.position.set(0, .06, -.05);
 const seat = new THREE.Mesh(new THREE.BoxGeometry(.86, .34, .08), new THREE.MeshStandardMaterial({ color: '#1D2A5C', roughness: .6 })); seat.position.set(0, .12, .24);
 const barM = new THREE.MeshStandardMaterial({ color: '#16130f', roughness: .3, metalness: .4 });
 const bar = new THREE.Mesh(new THREE.TorusGeometry(.32, .028, 8, 28, Math.PI), barM); bar.position.set(0, .16, .02); bar.rotation.x = -.5;
 const hl = [-.3, .3].map(x => { const h = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false })); h.position.set(x, .02, -.56); return h; });
 const wheelM = new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: .5 });
 [-.4, .4].forEach(x => [-.3, .2].forEach(z => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .06, 14), wheelM); wh.rotation.z = Math.PI / 2; wh.position.set(x, -.16, z); car.add(wh); }));
 car.add(body, nose, stripe, seat, bar, ...hl); car.position.set(0, -.62, -1.6); car.rotation.x = .04; car.scale.setScalar(.66); camera.add(car);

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
 const OV = { pos: new THREE.Vector3(XEND * .5, mobile ? 34 : 24, mobile ? 38 : 29), look: new THREE.Vector3(XEND * .5, 0, 0) };
 const OVEND = { pos: new THREE.Vector3(XEND * .5, mobile ? 36 : 26, mobile ? 40 : 31), look: new THREE.Vector3(XEND * .5, 0, -1) };
 function trackCam(u, P, L) { const f = fAt(u), fa = fAt(Math.min(u + .02, 1)); P.copy(f.p).addScaledVector(f.U, .58); L.copy(fa.p).addScaledVector(fa.U, .42); }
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
 let cur = 0, last = performance.now(), first = true, lastU = .03, speed = 0;
 const streak = $('streak');
 const audio = makeAudio();
 const camP = new THREE.Vector3(), camL = new THREE.Vector3(), aP = new THREE.Vector3(), aL = new THREE.Vector3(), bP = new THREE.Vector3(), bL = new THREE.Vector3(), tmp = new THREE.Color();
 function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, .05); last = now; const t = now / 1000;
  const target = clamp(scrollY / Math.max(1, scrollMax())) * U;
  cur += (target - cur) * (first ? 1 : 1 - Math.pow(.0008, dt)); first = false;
  const seg = SEG.find(s => cur >= s.a && cur <= s.b) || SEG[SEG.length - 1], k = clamp((cur - seg.a) / (seg.b - seg.a));
  const prevU = lastU;
  let u = U0, w = 0, si = -1, carVis = 1;
  if (seg.type === 'intro') { const e = ease(sm(.1, 1, k)); trackCam(U0, bP, bL); camP.lerpVectors(OV.pos, bP, e); camL.lerpVectors(OV.look, bL, e); carVis = e > .85 ? 1 : 0; intro.style.opacity = 1 - sm(0, .35, k); intro.style.transform = `translateY(calc(-50% - ${k * 60}px))`; } else intro.style.opacity = 0;
  if (seg.type === 'travel') { const ua = seg.i ? uOut(seg.i - 1) : U0; u = ua + (uIn(seg.i) - ua) * ease(k); trackCam(u, camP, camL); }
  if (seg.type === 'dwell') { si = seg.i; u = uIn(si) + (uOut(si) - uIn(si)) * k; trackCam(u, aP, aL); w = ease(sm(0, .2, k)) * (1 - ease(sm(.84, 1, k))); shotCam(ST[si], k, bP, bL); camP.lerpVectors(aP, bP, w); camL.lerpVectors(aL, bL, w); carVis = w < .25 ? 1 : 0; ST[si].built = Math.max(ST[si].built, sm(.14, .55, k)); }
  if (seg.type === 'outro') { const e = ease(sm(0, .8, k)); u = uOut(ST.length - 1) + (UEND - uOut(ST.length - 1)) * Math.min(1, k * 2); trackCam(u, aP, aL); camP.lerpVectors(aP, OVEND.pos, e); camL.lerpVectors(aL, OVEND.look, e); carVis = e < .3 ? 1 : 0; ST.forEach(s => s.built = Math.max(s.built, e)); }
  outro.classList.toggle('on', seg.type === 'outro' && k > .55);
  camera.position.copy(camP); camera.lookAt(camL);
  // speed of the car along the track, smoothed
  const vel = Math.abs(u - prevU) / Math.max(dt, .001); lastU = u; speed += (clamp(vel * 9) - speed) * Math.min(1, dt * 6);
  const fs = fAt(u), down = clamp(-fs.T.y * 2.2), up = clamp(fs.T.y * 3);
  let fovT = FOV;
  if (carVis && !rm) { const fa = fAt(Math.min(u + .01, 1)); camera.rotateZ(clamp(new THREE.Vector3().crossVectors(fs.T, fa.T).y * 26, -.32, .32));
   const sh = .004 + speed * .02; camera.position.x += (Math.random() - .5) * sh; camera.position.y += (Math.random() - .5) * sh + Math.sin(now / 55) * .003;
   fovT = FOV + speed * 14 + down * speed * 10; }
  if (Math.abs(camera.fov - fovT) > .05) { camera.fov += (fovT - camera.fov) * Math.min(1, dt * 5); camera.updateProjectionMatrix(); }
  streak.style.opacity = carVis ? clamp(speed * 1.3 - .15) * .9 : 0;
  audio.set(carVis ? speed : 0, carVis ? up * (speed > .02 ? 1 : 0) : 0, down);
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
   if (st.video) { const near2 = st.pos.distanceTo(camera.position) < 22; if (near2 && st.video.paused) st.video.play().catch(() => { }); else if (!near2 && !st.video.paused) st.video.pause(); }
   const rv = st.built > .98 ? 1 : st.built * .3; st.ridePh = (st.ridePh || 0) + dt * rv; st.anim(st.ridePh, 1);
   const rb = sm(.1, .8, b); st.mats.forEach(m => m.color.copy(PAPER).lerp(m.userData.c, rb));
   const dd = st.pos.distanceToSquared(camera.position); if (dd < nd) { nd = dd; near = st; }
  });
  if (near) { glow.position.copy(near.pos).addScaledVector(near.toward, 2).setY(near.screen.cy); glow.intensity = near.built * 4; }
  movePeople(t, dt);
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

/* optional sound: chain clicks on the way up, wind rush by speed. Off until the visitor turns it on */
function makeAudio() {
 const btn = document.getElementById('snd'); let ctx = null, on = false, wind, windG, rumbleG, nextClick = 0, upAmt = 0, spd = 0;
 function start() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  wind = ctx.createBufferSource(); wind.buffer = buf; wind.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = .6; windG = ctx.createGain(); windG.gain.value = 0;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 120; rumbleG = ctx.createGain(); rumbleG.gain.value = 0;
  wind.connect(bp).connect(windG).connect(ctx.destination); wind.connect(lp).connect(rumbleG).connect(ctx.destination); wind.start();
  const tick = () => { if (!on) return; const t = ctx.currentTime;
   windG.gain.setTargetAtTime(spd * .5, t, .1); rumbleG.gain.setTargetAtTime(spd * .9, t, .1);
   if (upAmt > .2 && t > nextClick) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 1800; g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.0001, t + .03); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .04); nextClick = t + .11; }
   requestAnimationFrame(tick); };
  tick();
 }
 if (btn) btn.addEventListener('click', () => { on = !on; btn.textContent = on ? '🔊 Sound on' : '🔈 Sound'; btn.setAttribute('aria-pressed', on);
  if (on) { if (!ctx) start(); else { ctx.resume(); requestAnimationFrame(function t2() { }); } } else if (ctx) { windG.gain.value = 0; rumbleG.gain.value = 0; ctx.suspend(); } });
 return { set(s, u) { spd = s; upAmt = u; } };
}
