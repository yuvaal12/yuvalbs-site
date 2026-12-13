import * as THREE from 'three';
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

const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:760px)').matches, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const UP = new THREE.Vector3(0, 1, 0);

function flat(reason) {
 console.warn('YUVALAND flat mode:', reason); document.body.classList.add('flat'); $('load').classList.add('done'); $('idx').classList.add('on');
}
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance' }); if (!renderer.getContext()) throw new Error('no gl'); } catch (e) { flat(e.message); }
if (renderer) main().catch(e => { console.error(e); flat(e && e.message); });

async function main() {
 renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75)); renderer.setSize(innerWidth, innerHeight);
 renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.18;
 renderer.shadowMap.enabled = !mobile; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 const BG = new THREE.Color('#e9dcc4'); renderer.setClearColor(BG);
 const scene = new THREE.Scene(); scene.background = BG; scene.fog = new THREE.Fog(BG, 70, 150);
 const camera = new THREE.PerspectiveCamera(mobile ? 40 : 30, innerWidth / innerHeight, .1, 300);
 scene.add(new THREE.HemisphereLight(0xfff4e2, 0x8a6a48, 1.8));
 const sun = new THREE.DirectionalLight(0xffe7c4, 2.4); sun.position.set(-18, 34, 20); sun.castShadow = !mobile;
 sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 90 }); sun.shadow.bias = -.0005; sun.shadow.normalBias = .04;
 scene.add(sun, sun.target);
 try { await Promise.race([Promise.all([document.fonts.load('italic 600 40px Fraunces'), document.fonts.load('600 40px Fraunces'), document.fonts.load('500 20px "JetBrains Mono"')]), new Promise(r => setTimeout(r, 1800))]); } catch (e) { }

 const manager = new THREE.LoadingManager();
 manager.onProgress = (u, a, b) => { const p = Math.round(a / b * 100); $('loadTxt').textContent = `Building the park ${p}%`; $('loadBar').style.width = p + '%'; };
 const TL = new THREE.TextureLoader(manager);
 const loadTex = url => new Promise(res => TL.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => res(null)));
 const texs = await Promise.all(ST.map(s => loadTex(s.img)));
 const chs = await Promise.all(ST.map(s => s.ch ? loadTex(s.ch) : null));
 const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };

 /* ---------- ground: the designer's desk, the park on a cutting mat ---------- */
 const wood = tex(1024, 1024, (g, w, h) => { g.fillStyle = '#b98a5a'; g.fillRect(0, 0, w, h);
  for (let p = 0; p < 6; p++) { const y = p * h / 6; g.fillStyle = `hsl(${28 + Math.random() * 6},${40 + Math.random() * 10}%,${46 + Math.random() * 8}%)`; g.fillRect(0, y, w, h / 6 - 3); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(0, y + h / 6 - 3, w, 3); }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${90 + Math.random() * 40},${50 + Math.random() * 20},20,${.05 + Math.random() * .12})`; g.lineWidth = .5 + Math.random() * 1.5; const y = Math.random() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 90 + y) * 3); g.stroke(); } }, [8, 8]);
 const table = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ map: wood, roughness: .62 })); table.rotation.x = -Math.PI / 2; table.position.y = -.05; table.receiveShadow = true; scene.add(table);
 const MAT = 58;
 const matTex = tex(2048, 2048, (g, w, h) => { g.fillStyle = '#1f6b55'; g.fillRect(0, 0, w, h); const s = w / MAT;
  g.strokeStyle = 'rgba(220,255,235,.16)'; g.lineWidth = 1; for (let x = 0; x < w; x += s) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); }
  g.strokeStyle = 'rgba(240,255,245,.35)'; g.lineWidth = 2; for (let x = 0; x < w; x += s * 5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); }
  // paper paths: a ring and spokes
  const cx = w / 2, R = 15 * s; g.strokeStyle = '#efe6d2'; g.lineCap = 'round';
  g.lineWidth = 2.6 * s; g.beginPath(); g.arc(cx, cx, R, 0, 7); g.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(cx + Math.cos(a) * 5 * s, cx + Math.sin(a) * 5 * s); g.lineTo(cx + Math.cos(a) * 24 * s, cx + Math.sin(a) * 24 * s); g.stroke(); }
  g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(cx, cx, 6.2 * s, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 3; g.setLineDash([14, 12]); g.beginPath(); g.arc(cx, cx, R, 0, 7); g.stroke(); g.setLineDash([]); });
 const mat = new THREE.Mesh(new THREE.BoxGeometry(MAT, .06, MAT), [0, 0, new THREE.MeshStandardMaterial({ map: matTex, roughness: .9 }), 0, 0, 0].map(m => m || new THREE.MeshStandardMaterial({ color: '#174f40' })));
 mat.receiveShadow = true; scene.add(mat);
 // desk props around the mat
 const propM = c => new THREE.MeshStandardMaterial({ color: c, roughness: .5 });
 const pencil = (x, z, ry, col) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, 8, 6), propM(col)); b.rotation.z = Math.PI / 2; const t = new THREE.Mesh(new THREE.ConeGeometry(.25, .9, 6), propM('#e6c79c')); t.rotation.z = -Math.PI / 2; t.position.x = 4.45; g.add(b, t); g.position.set(x, .3, z); g.rotation.y = ry; g.traverse(m => m.castShadow = true); scene.add(g); };
 pencil(-33, 10, .3, '#F2B705'); pencil(34, -14, 2.1, '#E8402E'); pencil(-31, -24, -.8, '#1D2A5C');
 const ruler = new THREE.Mesh(new THREE.BoxGeometry(40, .1, 2.4), new THREE.MeshStandardMaterial({ color: '#cfd3d9', metalness: .5, roughness: .35 })); ruler.position.set(4, .06, 33); ruler.rotation.y = .05; ruler.castShadow = ruler.receiveShadow = true; scene.add(ruler);

 /* ---------- the plaza: the YUVALAND marquee ---------- */
 const plaza = new THREE.Group(); scene.add(plaza);
 const PAPER = new THREE.Color('#f3efe6');
 const signTex = tex(2048, 600, (c, w, h) => { c.fillStyle = '#E8402E'; c.fillRect(0, 0, w, h); c.fillStyle = '#FBF6EA'; c.font = 'italic 600 330px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Yuvaland', w / 2, h / 2 + 10);
  c.font = '500 44px "JetBrains Mono"'; c.fillText('DESIGN  ·  CODE  ·  EST. 2018', w / 2, h - 60); c.fillStyle = '#F2B705'; for (let x = 30; x < w; x += 60) { c.beginPath(); c.arc(x, 26, 11, 0, 7); c.fill(); c.beginPath(); c.arc(x, h - 26, 11, 0, 7); c.fill(); } });
 const sign = new THREE.Mesh(new THREE.BoxGeometry(9, 2.64, .3), [propM('#C62E1E'), propM('#C62E1E'), propM('#C62E1E'), propM('#C62E1E'), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false })]);
 sign.position.set(0, 5.2, 0); sign.castShadow = true; plaza.add(sign);
 [-1, 1].forEach(sx => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.18, .22, 5.2, 12), propM('#1D2A5C')); p.position.set(sx * 3.6, 2.6, 0); p.castShadow = true; plaza.add(p); });
 const fount = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.2, .5, 48), propM('#FBF6EA')); fount.position.y = .25; fount.receiveShadow = true; plaza.add(fount);
 const water = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, .1, 48), new THREE.MeshStandardMaterial({ color: '#7fd0d8', roughness: .1, metalness: .1 })); water.position.y = .52; plaza.add(water);

 /* ---------- rides around the plaza ---------- */
 const RING = 15;
 ST.forEach((st, i) => { const a = i / ST.length * Math.PI * 2; st.ang = a; st.pos = new THREE.Vector3(Math.cos(a) * RING, 0, Math.sin(a) * RING);
  st.g = new THREE.Group(); st.g.position.copy(st.pos); st.g.rotation.y = -a - Math.PI / 2; scene.add(st.g); st.uB = { value: 0 }; st.built = 0; st.screen = { W: 0 }; st.hover = 0; });
 /* ---------- a moving ride for every project, in its own colors ---------- */
 const M = (c, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: PAPER.clone(), roughness: .45, ...o }); m.userData.c = new THREE.Color(c); return m; };
 const mk = (geo, m, par, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; par.add(o); return o; };
 ST.forEach((st, i) => {
  const R = new THREE.Group(); const side = i % 2 ? 1 : -1; R.scale.setScalar(2.1); st.g.add(R); st.ride = R; R.traverse(o => o.userData.st = st); st.mats = [];
  const m = (c, o) => { const x = M(c, o); st.mats.push(x); return x; };
  const base = mk(new THREE.CylinderGeometry(1.7, 1.8, .16, 40), m(st.c2 === '#ffffff' ? '#e9e4da' : st.c2), R, 0, .08, 0); base.receiveShadow = true;
  st.anim = () => { };
  if (st.k === 'toro') { const loop = mk(new THREE.TorusGeometry(1.25, .06, 10, 60), m(st.c), R, 0, 1.55, 0);
   [-1, 1].forEach(sx => mk(new THREE.BoxGeometry(.12, 1.5, .12), m(st.c), R, sx * .9, .8, 0));
   const cart = new THREE.Group(); mk(new THREE.BoxGeometry(.36, .2, .26), m('#E5484D'), cart, 0, 0, 0); R.add(cart); st.seat = cart;
   st.anim = (t, v) => { const a = t * 2.4 * v; cart.position.set(Math.sin(a) * 1.25, 1.55 - Math.cos(a) * 1.25, 0); cart.rotation.z = -a; }; }
  if (st.k === 'chaeki') { mk(new THREE.TorusGeometry(1.35, .04, 8, 60), m('#6b5a45'), R, 0, .22, 0).rotation.x = Math.PI / 2;
   const cars = ['#2F7A5B', '#D9432B', '#E2AE1C', '#D9788A', '#5E7D32'].map((c, j) => mk(new THREE.CylinderGeometry(.16, .16, .34, 16), m(c), R, 0, .38, 0));
   [0, 1, 2].forEach(j => { const h = mk(new THREE.BoxGeometry(.4, .4, .4), m(['#2F7A5B', '#D9432B', '#D9788A'][j]), R, Math.cos(j * 2.1) * .5, .36, Math.sin(j * 2.1) * .5); mk(new THREE.ConeGeometry(.34, .3, 4), m('#8A4B2A'), R, h.position.x, .7, h.position.z).rotation.y = Math.PI / 4; });
   st.seat = cars[0]; st.anim = (t, v) => cars.forEach((c, j) => { const a = t * 1.1 * v - j * .42; c.position.set(Math.cos(a) * 1.35, .38, Math.sin(a) * 1.35); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.y = 0; c.lookAt(R.localToWorld(new THREE.Vector3(Math.cos(a + .1) * 1.35, .38, Math.sin(a + .1) * 1.35))); c.rotateX(Math.PI / 2); }); }
  if (st.k === 'lega6') { mk(new THREE.CylinderGeometry(.22, .3, 4.6, 16), m('#3f5148'), R, 0, 2.3, 0); mk(new THREE.ConeGeometry(.5, .6, 16), m('#0B7F8A'), R, 0, 4.9, 0);
   const ring = mk(new THREE.TorusGeometry(.55, .13, 10, 24), m('#E8402E'), R, 0, .6, 0); ring.rotation.x = Math.PI / 2; st.seat = ring;
   [0, 1, 2, 3, 4].forEach(j => { const l = mk(new THREE.ConeGeometry(.5, 1.2, 4), m('#2f7a4b'), R, Math.cos(j * 1.25) * 1.2, .7, Math.sin(j * 1.25) * 1.2); l.rotation.z = Math.cos(j) * .4; });
   st.anim = (t, v) => { const c = (t * .35 * v) % 1; const y = c < .7 ? .6 + c / .7 * 3.6 : c < .78 ? 4.2 : 4.2 - Math.pow((c - .78) / .22, 2) * 3.6; ring.position.y = y; }; }
  if (st.k === 'richard') { mk(new THREE.CylinderGeometry(.09, .09, 2.6, 10), m('#121212'), R, 0, 1.3, 0); const can = mk(new THREE.ConeGeometry(1.7, .8, 24), m('#C9F23B'), R, 0, 2.85, 0);
   mk(new THREE.CylinderGeometry(1.72, 1.72, .14, 32), m('#121212'), R, 0, 2.4, 0);
   const spin = new THREE.Group(); R.add(spin); const coins = [];
   for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2; mk(new THREE.CylinderGeometry(.025, .025, 2.2, 6), m('#d9b44a'), spin, Math.cos(a) * 1.3, 1.3, Math.sin(a) * 1.3); const c = mk(new THREE.CylinderGeometry(.32, .32, .08, 24), m('#E2B33C', { metalness: .5, roughness: .3 }), spin, Math.cos(a) * 1.3, 1, Math.sin(a) * 1.3); c.rotation.x = Math.PI / 2; c.rotation.z = a; coins.push(c); }
   st.seat = coins[0]; st.anim = (t, v) => { spin.rotation.y = t * .8 * v; can.rotation.y = spin.rotation.y; coins.forEach((c, j) => c.position.y = 1 + Math.sin(t * 2.2 + j) * .22 * v); }; }
  if (st.k === 'bernie') { mk(new THREE.CylinderGeometry(.12, .14, 3.2, 12), m('#ffffff'), R, 0, 1.6, 0); const top = new THREE.Group(); top.position.y = 3.2; R.add(top);
   mk(new THREE.CylinderGeometry(1.5, 1.5, .14, 32), m('#F45A21'), top, 0, 0, 0); mk(new THREE.ConeGeometry(.5, .9, 16), m('#F45A21'), top, 0, .5, 0); mk(new THREE.SphereGeometry(.26, 16, 12), m('#FFD43B'), top, 0, .35, 0);
   const arms = [];
   for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2, arm = new THREE.Group(); arm.position.set(Math.cos(a) * 1.35, -.05, Math.sin(a) * 1.35); arm.rotation.y = -a; top.add(arm);
    mk(new THREE.CylinderGeometry(.012, .012, 1.4, 4), m('#bbbbbb'), arm, 0, -.7, 0); mk(new THREE.BoxGeometry(.24, .08, .24), m(j % 2 ? '#ffffff' : '#F45A21'), arm, 0, -1.42, 0); arms.push(arm); }
   st.seat = arms[0].children[1]; st.anim = (t, v) => { top.rotation.y = t * 1.4 * v; arms.forEach(a => a.rotation.z = .55 * v + Math.sin(t * 3) * .03); }; }
  if (st.k === 'modi') { [-1, 1].forEach(sx => { const l = mk(new THREE.BoxGeometry(.1, 2.6, .1), m('#111111'), R, sx * .5, 1.3, 0); l.rotation.z = sx * .18; });
   const wheel = new THREE.Group(); wheel.position.y = 2.5; R.add(wheel); mk(new THREE.TorusGeometry(1.4, .05, 8, 48), m('#111111'), wheel, 0, 0, 0);
   const cabs = [];
   for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2; const sp = mk(new THREE.BoxGeometry(.04, 1.4, .04), m('#111111'), wheel, Math.cos(a) * .7, Math.sin(a) * .7, 0); sp.rotation.z = a + Math.PI / 2; const c = mk(new THREE.BoxGeometry(.28, .26, .26), m(j === 0 ? '#C9F23B' : '#F4F2EC'), R, 0, 0, 0); cabs.push([c, a]); }
   st.seat = cabs[0][0]; st.anim = (t, v) => { wheel.rotation.z = t * .4 * v; cabs.forEach(([c, a]) => { const b = a + wheel.rotation.z; c.position.set(Math.cos(b) * 1.4, 2.5 + Math.sin(b) * 1.4 - .2, 0); }); }; }
  if (st.k === 'elal') { mk(new THREE.CylinderGeometry(.22, .3, 3, 16), m('#1F2F86'), R, 0, 1.5, 0); mk(new THREE.CylinderGeometry(.42, .3, .4, 16), m('#ffffff'), R, 0, 3.1, 0);
   const hub = new THREE.Group(); hub.position.y = 2.6; R.add(hub); const planes = [];
   for (let j = 0; j < 4; j++) { const a = j / 4 * Math.PI * 2, arm = new THREE.Group(); arm.rotation.y = a; hub.add(arm); mk(new THREE.BoxGeometry(1.4, .04, .04), m('#1F2F86'), arm, .7, 0, 0);
    const pl = new THREE.Group(); pl.position.set(1.45, -.1, 0); arm.add(pl); const fu = mk(new THREE.CapsuleGeometry(.09, .42, 4, 10), m('#ffffff'), pl, 0, 0, 0); fu.rotation.x = Math.PI / 2; mk(new THREE.BoxGeometry(.6, .03, .14), m('#ffffff'), pl, 0, 0, 0); mk(new THREE.BoxGeometry(.03, .14, .1), m('#1F2F86'), pl, 0, .1, -.2); planes.push(pl); }
   st.seat = planes[0]; st.anim = (t, v) => { hub.rotation.y = -t * 1.1 * v; hub.position.y = 2.2 + (Math.sin(t * .8) * .5 + .5) * .8 * v; planes.forEach((p, j) => p.rotation.z = -.25 * v); }; }
  if (st.k === 'ai') { const plat = new THREE.Group(); plat.position.y = .2; R.add(plat); mk(new THREE.CylinderGeometry(1.5, 1.5, .1, 40), m('#1D2A5C'), plat, 0, 0, 0); const cups = [];
   for (let j = 0; j < 4; j++) { const a = j / 4 * Math.PI * 2, cg = new THREE.Group(); cg.position.set(Math.cos(a) * .9, .05, Math.sin(a) * .9); plat.add(cg); mk(new THREE.CylinderGeometry(.36, .26, .4, 20, 1, true), m(j % 2 ? '#F2B705' : '#8A4B2A', { side: THREE.DoubleSide }), cg, 0, .25, 0); cups.push(cg); }
   const orb = mk(new THREE.SphereGeometry(.32, 24, 16), new THREE.MeshBasicMaterial({ color: '#9ad8ff', toneMapped: false }), plat, 0, .6, 0); st.orb = orb;
   st.seat = cups[0]; st.anim = (t, v) => { plat.rotation.y = t * .7 * v; cups.forEach((c, j) => c.rotation.y = t * 2.5 * v * (j % 2 ? 1 : -1)); orb.scale.setScalar(1 + Math.sin(t * 3) * .08 * v); }; }
 });


 // entrance of every ride: a name arch toward the plaza, the real product on a board, the real character
 const paint = (mt, st) => { mt.onBeforeCompile = sh => { sh.uniforms.uBuilt = st.uB; sh.fragmentShader = 'uniform float uBuilt;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
   float g = dot(diffuseColor.rgb, vec3(.3,.59,.11)); vec3 sketch = vec3(.96,.95,.92) * (.55 + .5*smoothstep(.15,.75,g));
   float w = smoothstep(uBuilt*1.2-.08, uBuilt*1.2-.16, vMapUv.y*.4 + vMapUv.x*.6); diffuseColor.rgb = mix(sketch, diffuseColor.rgb, w);`); }; mt.customProgramCacheKey = () => 'paintG'; };
 ST.forEach((st, i) => {
  const E = new THREE.Group(); E.position.set(0, 0, 5.4); st.g.add(E); st.ent = E;
  const archM = M(st.c); st.mats.push(archM);
  [-1, 1].forEach(sx => mk(new THREE.BoxGeometry(.28, 3, .28), archM, E, sx * 1.5, 1.5, 0));
  const nameTex = tex(1024, 240, (c, w, h) => { c.fillStyle = st.c; c.fillRect(0, 0, w, h); c.fillStyle = st.t; c.font = 'italic 600 150px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(st.title, w / 2, h / 2 + 6); c.font = '500 26px "JetBrains Mono"'; c.textAlign = 'left'; c.fillText(st.no, 22, 34); });
  const nameM = new THREE.MeshBasicMaterial({ map: nameTex, toneMapped: false }); st.nameM = nameM;
  const nb = mk(new THREE.BoxGeometry(3.6, .84, .16), [archM, archM, archM, archM, nameM, nameM], E, 0, 3.2, 0); nb.userData.st = st;
  // product board
  const tx = texs[i], ar = tx ? tx.image.width / tx.image.height : 1.6; let W = 3.4, H = W / ar; if (H > 2.4) { H = 2.4; W = H * ar; }
  const bm = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }); paint(bm, st);
  const board = new THREE.Group(); board.position.set(2.9 + W / 2, 0, .6); board.rotation.y = -.35; E.add(board);
  mk(new THREE.BoxGeometry(W + .24, H + .24, .12), archM, board, 0, 1 + H / 2, -.08); mk(new THREE.PlaneGeometry(W, H), bm, board, 0, 1 + H / 2, 0);
  [-1, 1].forEach(sx => mk(new THREE.BoxGeometry(.1, 1, .1), archM, board, sx * W * .35, .5, -.08));
  // character
  if (chs[i]) { let ct = chs[i], car = ct.image.width / ct.image.height; const ch = st.k === 'bernie' ? 2.2 : 3; let packed = false;
   if (st.vid) { const v = document.createElement('video'); v.src = st.vid; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.autoplay = true;
    const vt = new THREE.VideoTexture(v); vt.colorSpace = THREE.SRGBColorSpace; st.video = v; packed = true; v.play().catch(() => { });
    const VS = { toro: [920, 580], butler: [736, 680], bernie: [1120, 680], yuval: [1008, 1000], six: [2160, 1080] }[st.vid.split('/').pop().replace('.mp4', '')] || [1000, 1000];
    car = VS[0] / 2 / VS[1]; ct = vt; }
   const cw = ch * car, cm = new THREE.MeshBasicMaterial({ map: ct, transparent: true, toneMapped: false, side: THREE.DoubleSide, depthWrite: false });
   if (packed) { cm.onBeforeCompile = sh => { sh.uniforms.uBuilt = st.uB; sh.fragmentShader = 'uniform float uBuilt;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
     vec4 cc = texture2D(map, vec2(vMapUv.x*.5, vMapUv.y)); float al = texture2D(map, vec2(.5+vMapUv.x*.5, vMapUv.y)).r;
     float g = dot(cc.rgb, vec3(.3,.59,.11)); vec3 sketch = vec3(.96,.95,.92)*(.55+.5*smoothstep(.15,.75,g));
     diffuseColor.rgb = mix(sketch, cc.rgb, smoothstep(uBuilt*1.25-.05, uBuilt*1.25-.12, 1.-vMapUv.y)); diffuseColor.a *= smoothstep(.35,.6,al); if (diffuseColor.a < .02) discard;`); }; cm.customProgramCacheKey = () => 'packedG'; }
   else { cm.alphaTest = .4; paint(cm, st); }
   const stand = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), cm); stand.geometry.translate(0, ch / 2, 0);
   const h = new THREE.Group(); h.position.set(-2.6 - cw / 2, 0, .8); h.add(stand); E.add(h); st.stand = stand; st.standH = h; stand.userData.st = st; }
 });
 // hit targets (invisible cylinders) for hover and click
 const hits = ST.map(st => { const c = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.2, 9, 16), new THREE.MeshBasicMaterial({ visible: false })); c.position.set(0, 4.5, 1.5); c.userData.st = st; st.g.add(c); return c; });

 /* ---------- trees and lamps ---------- */
 const treeM = [new THREE.MeshStandardMaterial({ color: '#2f7a4b', roughness: .8 }), new THREE.MeshStandardMaterial({ color: '#3d8f57', roughness: .8 }), new THREE.MeshStandardMaterial({ color: '#E2AE1C', roughness: .8 })];
 for (let i = 0; i < 46; i++) { const a = rnd(0, 6.28), r = Math.random() < .5 ? rnd(8, 10.5) : rnd(22, 27); if (r > 21 && Math.abs(Math.cos(a)) > .98) continue;
  const tr = new THREE.Group(); const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .8, 6), propM('#7a5a3a')); trunk.position.y = .4; const top = new THREE.Mesh(Math.random() < .5 ? new THREE.ConeGeometry(.6, 1.6, 8) : new THREE.SphereGeometry(.7, 10, 8), treeM[i % 3]); top.position.y = 1.4; tr.add(trunk, top);
  tr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); tr.scale.setScalar(rnd(.8, 1.4)); tr.traverse(m => m.castShadow = true); scene.add(tr); }
 const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }), 64);
 const Mx = new THREE.Matrix4(); for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; Mx.makeTranslation(Math.cos(a) * 11.8, 1.6 + Math.sin(i * 1.7) * .08, Math.sin(a) * 11.8); bulbs.setMatrixAt(i, Mx); bulbs.setColorAt(i, new THREE.Color('#ffcf7a')); } scene.add(bulbs);
 for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 1.7, 6), propM('#1D2A5C')); p.position.set(Math.cos(a) * 11.8, .85, Math.sin(a) * 11.8); p.castShadow = true; scene.add(p); }

 /* ---------- visitors ---------- */
 const PEOPLE = mobile ? 110 : 220, pcol = ['#E8402E', '#1D2A5C', '#F2B705', '#1BA39C', '#ffffff', '#8A4B2A', '#D9788A', '#2F7A5B', '#C9F23B', '#5a5a66'];
 const bodyI = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.11, .3, 3, 8), new THREE.MeshStandardMaterial({ roughness: .7 }), PEOPLE);
 const headI = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 10, 8), new THREE.MeshStandardMaterial({ color: '#e7b991', roughness: .7 }), PEOPLE);
 const people = [];
 for (let i = 0; i < PEOPLE; i++) { const k = Math.random(); let p;
  if (k < .45) p = { t: 'ring', r: RING + rnd(-1.2, 1.2), a: rnd(0, 6.28), sp: (Math.random() < .5 ? 1 : -1) * rnd(.05, .12) };
  else if (k < .7) { const s = i % 8, a = s / 8 * Math.PI * 2 + Math.PI / 8; p = { t: 'spoke', a: a + rnd(-.05, .05), d: rnd(6, 24), sp: (Math.random() < .5 ? 1 : -1) * rnd(.8, 1.6) }; }
  else if (k < .9) { const st = ST[i % 8]; p = { t: 'queue', st, o: rnd(0, 1) }; }
  else p = { t: 'plaza', r: rnd(3.6, 6), a: rnd(0, 6.28), sp: rnd(-.2, .2) };
  p.ph = rnd(0, 6.28); p.s = rnd(.85, 1.15); people.push(p); bodyI.setColorAt(i, new THREE.Color(pcol[i % pcol.length])); }
 bodyI.castShadow = headI.castShadow = true; scene.add(bodyI, headI);
 const Pq = new THREE.Quaternion(), Ps = new THREE.Vector3(), Pv = new THREE.Vector3(), Pw = new THREE.Vector3();
 function movePeople(t, dt) { for (let i = 0; i < PEOPLE; i++) { const p = people[i]; let x, z, yaw, walk = true;
  if (p.t === 'ring' || p.t === 'plaza') { p.a += p.sp * dt; x = Math.cos(p.a) * p.r; z = Math.sin(p.a) * p.r; yaw = -p.a + (p.sp > 0 ? Math.PI : 0); }
  else if (p.t === 'spoke') { p.d += p.sp * dt; if (p.d > 25) p.sp = -Math.abs(p.sp); if (p.d < 6) p.sp = Math.abs(p.sp); x = Math.cos(p.a) * p.d; z = Math.sin(p.a) * p.d; yaw = Math.atan2(Math.cos(p.a), Math.sin(p.a)) + (p.sp > 0 ? 0 : Math.PI); }
  else { const e = p.st.ent.getWorldPosition(Pw); const dir = Pv.copy(e).normalize(); const qd = 1.2 + p.o * 4.2; x = e.x - dir.x * qd * -1 + Math.sin(p.ph) * .3; z = e.z - dir.z * qd * -1 + Math.cos(p.ph) * .3; x = e.x + (0 - e.x) / e.length() * qd; z = e.z + (0 - e.z) / e.length() * qd; yaw = Math.atan2(-dir.x, -dir.z); walk = false; }
  const bob = walk ? Math.abs(Math.sin(t * 8 + p.ph)) * .06 : Math.sin(t * 2 + p.ph) * .01;
  Pq.setFromAxisAngle(UP, yaw); Ps.setScalar(p.s); Mx.compose(Pv.set(x, .3 * p.s + bob + .05, z), Pq, Ps); bodyI.setMatrixAt(i, Mx); Mx.compose(Pv.set(x, .62 * p.s + bob + .05, z), Pq, Ps); headI.setMatrixAt(i, Mx); }
  bodyI.instanceMatrix.needsUpdate = headI.instanceMatrix.needsUpdate = true; }

 /* ---------- camera: map view, drag to pan, wheel or pinch to zoom ---------- */
 const view = { tx: 0, tz: 2, dist: mobile ? 78 : 62, yaw: -.35, pitch: .95 }, goal = { ...view };
 const MINI = mobile ? 26 : 18, MAXI = mobile ? 95 : 80;
 function placeCam() { const d = view.dist; camera.position.set(view.tx + Math.sin(view.yaw) * Math.cos(view.pitch) * d, Math.sin(view.pitch) * d, view.tz + Math.cos(view.yaw) * Math.cos(view.pitch) * d); camera.lookAt(view.tx, 0, view.tz); }
 const cv = $('gl'); let drag = null, moved = 0; const pts = new Map();
 cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, tx: goal.tx, tz: goal.tz, yaw: goal.yaw, d0: null }; moved = 0; if (pts.size === 2) { const [a, b] = [...pts.values()]; drag.d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); drag.dist = goal.dist; } });
 cv.addEventListener('pointermove', e => { if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (drag && pts.size === 2 && drag.d0) { const [a, b] = [...pts.values()]; goal.dist = clamp(drag.dist * drag.d0 / Math.hypot(a[0] - b[0], a[1] - b[1]), MINI, MAXI); moved = 99; return; }
  if (drag && riding < 0) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.hypot(dx, dy)); const k = goal.dist / innerHeight * 1.2;
   if (e.shiftKey || e.buttons === 2) goal.yaw = drag.yaw - dx * .005; else { const sx = Math.cos(goal.yaw), sz = -Math.sin(goal.yaw); goal.tx = clamp(drag.tx - (dx * sx - dy * Math.sin(goal.yaw)) * k, -26, 26); goal.tz = clamp(drag.tz - (dx * sz - dy * Math.cos(goal.yaw)) * k, -26, 26); } }
  hoverAt(e.clientX, e.clientY); });
 const up = e => { pts.delete(e.pointerId); if (drag && moved < 6 && riding < 0) clickAt(e.clientX, e.clientY); if (!pts.size) drag = null; };
 cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', e => e.preventDefault());
 cv.addEventListener('wheel', e => { e.preventDefault(); if (riding >= 0) return; goal.dist = clamp(goal.dist * (1 + Math.sign(e.deltaY) * .1), MINI, MAXI); }, { passive: false });
 addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); if (riding >= 0) return; const k = goal.dist * .04;
  if (/^(ArrowLeft|a)$/i.test(e.key)) goal.tx -= k * 2; if (/^(ArrowRight|d)$/i.test(e.key)) goal.tx += k * 2; if (/^(ArrowUp|w)$/i.test(e.key)) goal.tz -= k * 2; if (/^(ArrowDown|s)$/i.test(e.key)) goal.tz += k * 2; if (e.key === 'q') goal.yaw += .1; if (e.key === 'e') goal.yaw -= .1; });

 /* ---------- hover, click, panel ---------- */
 const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let hovered = null, selected = null, riding = -1, rideT = 0;
 const tip = $('tip');
 function pick(x, y) { ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(hits, false)[0]; return h ? h.object.userData.st : null; }
 function hoverAt(x, y) { if (mobile) return; const st = riding < 0 ? pick(x, y) : null; hovered = st; cv.style.cursor = st ? 'pointer' : drag ? 'grabbing' : 'grab';
  if (st && !selected) { tip.innerHTML = `<b>${st.title}</b><span>${st.kind} · click to open</span>`; tip.style.transform = `translate(${x + 16}px,${y + 16}px)`; tip.classList.add('on'); } else tip.classList.remove('on'); }
 function clickAt(x, y) { const st = pick(x, y); if (st) openRide(st); else if (selected) closePanel(); }
 const panel = $('panel');
 function openRide(st) { selected = st; tip.classList.remove('on'); st.built = Math.max(st.built, .001); st.painting = true;
  const v = st.pos.clone().multiplyScalar(1.12); goal.tx = v.x; goal.tz = v.z; goal.dist = mobile ? 34 : 26; goal.yaw = -st.ang + Math.PI / 2 + Math.PI + (mobile ? 0 : .25); goal.pitch = .55;
  if (!mobile) { const off = Math.cos(goal.yaw), offz = -Math.sin(goal.yaw); goal.tx += off * -4; goal.tz += offz * -4; }
  $('pNo').textContent = st.no; $('pKind').textContent = st.kind; $('pTitle').textContent = st.title; $('pBy').textContent = st.by; $('pText').textContent = st.text; $('pRole').textContent = st.role;
  $('pImg').src = st.img; $('pImg').alt = st.title + ' product'; $('pTags').innerHTML = st.tags.map(t => `<span>${t}</span>`).join(''); $('pLink').href = st.href; $('pLink').textContent = st.coin ? 'How I use AI ↗' : 'Open the case study ↗';
  panel.style.setProperty('--c', st.c); $('coin').hidden = !st.coin; $('fortune').hidden = true; $('intro').classList.add('off'); panel.classList.add('on'); $('hint').classList.add('off'); history.replaceState(null, '', '#' + st.k); }
 function closePanel() { if (riding >= 0) { endRide(); return; } selected = null; panel.classList.remove('on'); goal.dist = mobile ? 78 : 62; goal.pitch = .95; goal.tx = 0; goal.tz = 2; history.replaceState(null, '', location.pathname); }
 $('pClose').addEventListener('click', closePanel);
 $('pRide').addEventListener('click', () => { if (!selected) return; riding = ST.indexOf(selected); rideT = 0; panel.classList.add('riding'); $('exitRide').classList.add('on'); });
 $('exitRide').addEventListener('click', endRide);
 function endRide() { riding = -1; panel.classList.remove('riding'); $('exitRide').classList.remove('on'); }
 // index overlay
 const idx = $('idx'); $('idxList').innerHTML = ST.map(s => `<li><button type="button" data-k="${s.k}"><img src="${s.img}" alt="" loading="lazy"><span class="n">${s.no}</span><b>${s.title}</b><i>${s.kind}</i></button><a href="${s.href}">Case study ↗</a></li>`).join('');
 $('idxOpen').addEventListener('click', () => idx.classList.add('on')); $('idxClose').addEventListener('click', () => idx.classList.remove('on'));
 $('idxList').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (!b) return; idx.classList.remove('on'); openRide(ST.find(s => s.k === b.dataset.k)); });

 /* ---------- intro: the park gets built from paper ---------- */
 let introT = 0;
 const FORT = ['You will hire a designer who also ships the code. It will feel like cheating', 'Your next product gets a character people remember', 'A brand, a design system and a React app walk into a bar. One person built all three'];
 let fi = 0; $('coin').addEventListener('click', () => { const f = $('fortune'); f.hidden = false; f.textContent = '“' + FORT[fi++ % FORT.length] + '”'; });

 /* ---------- loop ---------- */
 let last = performance.now(); const T0 = performance.now(); const tmpC = new THREE.Color(), camP = new THREE.Vector3(), prevSeat = new THREE.Vector3(), seatP = new THREE.Vector3(), lookP = new THREE.Vector3();
 placeCam();
 function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, .05); last = now; const t = now / 1000; introT = (now - T0) / 1000;
  // smooth camera
  const f = 1 - Math.pow(.002, dt); for (const k of ['tx', 'tz', 'dist', 'yaw', 'pitch']) view[k] += (goal[k] - view[k]) * f;
  if (!drag && !selected && riding < 0 && !rm && introT > 4) goal.yaw += dt * .025;
  placeCam();
  // ride on a ride
  if (riding >= 0) { const st = ST[riding]; rideT += dt; st.seat.getWorldPosition(seatP);
   const v = seatP.clone().sub(prevSeat); prevSeat.copy(seatP); let dir = v.lengthSq() > 1e-6 ? v.normalize() : st.pos.clone().normalize();
   if (st.k === 'lega6') dir = st.pos.clone().normalize().setY(-.25).normalize();
   const eye = seatP.clone().addScaledVector(dir, -1.6).add(new THREE.Vector3(0, 1.5, 0)); const out = seatP.clone().sub(st.pos).setY(0).normalize(); eye.addScaledVector(out, 1.2);
   const k = sm(0, .9, rideT); camP.copy(camera.position).lerp(eye, k); lookP.copy(seatP).addScaledVector(dir, 6).lerp(new THREE.Vector3(st.pos.x, 2, st.pos.z), .25);
   camera.position.copy(camP); camera.lookAt(lookP.lerp(new THREE.Vector3(view.tx, 0, view.tz), 1 - k)); if (rideT > 9) endRide(); }
  // painting: at start the park is drawn in paper, then each ride gets painted in turn
  ST.forEach((st, i) => {
   const auto = sm(1.2 + i * .35, 2.6 + i * .35, introT);
   st.built = Math.max(st.built, auto, st.painting ? Math.min(1, st.built + dt * .8) : 0);
   const b = st.built; st.uB.value = b; const rb = sm(.05, .8, b);
   st.mats.forEach(m => m.color.copy(PAPER).lerp(m.userData.c, rb)); st.nameM.color.setScalar(.3 + .7 * rb);
   const hv = hovered === st || selected === st || riding === i ? 1 : 0; st.hover += (hv - st.hover) * Math.min(1, dt * 6);
   const speed = (b > .98 ? 1 : b * .3) * (1 + st.hover * 1.6 + (riding === i ? .4 : 0));
   st.ph = (st.ph || 0) + dt * speed; st.anim(st.ph, 1);
   st.ride.scale.setScalar(2.1 * (1 + st.hover * .04));
   if (st.stand) { const sp = st.standH.getWorldPosition(Pv); st.stand.rotation.y = Math.atan2(camera.position.x - sp.x, camera.position.z - sp.z) - st.g.rotation.y; st.stand.position.y = st.hover * .25 + (b > .98 ? Math.abs(Math.sin(t * 2 + i)) * .08 : 0); }
   if (st.video && st.video.paused && b > .5) st.video.play().catch(() => { });
  });
  for (let i = 0; i < 64; i++) bulbs.setColorAt(i, tmpC.setHSL(.1, 1, (Math.floor(t * 3) + i) % 3 ? .78 : .5)); bulbs.instanceColor.needsUpdate = true;
  sign.position.y = 5.2 + Math.sin(t * 1.2) * .05; water.rotation.y = t * .2;
  movePeople(t, dt);
  sun.target.position.set(view.tx, 0, view.tz); sun.position.set(view.tx - 18, 34, view.tz + 20);
  renderer.render(scene, camera);
 }
 addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
 requestAnimationFrame(frame);
 setTimeout(() => { $('load').classList.add('done'); }, 300);
 const deep = ST.find(s => '#' + s.k === location.hash); if (deep) setTimeout(() => openRide(deep), 1200);
 window.__park = { ST, openRide, closePanel, goal };
}
