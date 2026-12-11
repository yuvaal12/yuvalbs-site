import * as THREE from 'three';
import { GLTFLoader } from '/park3d/v/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '/park3d/v/jsm/meshopt_decoder.module.js';

const ST = [
 { k: 'toro', no: '01', kind: 'Product', title: 'Bull Loop', by: 'starring TORO', text: 'Booking without phone calls for small businesses. I built the brand, the mascot, the product UX and the code, then shipped it', tags: ['Product', 'Mascot', 'UX UI', 'React'], href: '/work/toro/', h: 3.2, shot: 'low', pal: ['#13B5CA', '#0B0E14', '#E5484D', '#ACE0E1'] },
 { k: 'chaeki', no: '02', kind: 'Brand identity', title: 'Tea Line', by: 'by CHA·EKI', text: 'A tea brand built as a railway: six tea regions, six flavors, and packs that work like train tickets', tags: ['Naming', 'Identity', 'Packaging', 'Web'], href: '/work/chaeki/', w: 5.2, shot: 'top', pal: ['#D9432B', '#2F7A5B', '#E2AE1C', '#D9788A'] },
 { k: 'lega6', no: '03', kind: 'My studio', title: 'Dino Drop', by: 'by LEGA6', text: 'My software studio, from a fossil logo to a full 3D jungle where the mascot steps out of the logo', tags: ['Founder', 'Identity', '3D web', 'Development'], href: '/work/lega6/', h: 5.4, shot: 'worm', pal: ['#123B33', '#0B7F8A', '#E9F2EE', '#F2B705'] },
 { k: 'richard', no: '04', kind: 'Fintech', title: 'Butler Carousel', by: 'with Richard', text: 'The household budget butler in WhatsApp. Type "80 pizza" and he logs it. Product, brand and app, end to end', tags: ['Product', 'Conversation UX', 'Branding'], href: '/work/richard/', h: 3.4, shot: 'orbit', spin: .5, pal: ['#2D4BFF', '#C9F23B', '#121212', '#E4E2DB'] },
 { k: 'bernie', no: '05', kind: 'Health AI', title: 'Flame Swings', by: 'with Bernie', text: 'A calorie coach in WhatsApp. Snap your plate and he counts it. Character, conversation design and the product', tags: ['Character', 'AI product', 'UX'], href: '/work/bernie/', h: 3.4, shot: 'close', spin: .9, pal: ['#F45A21', '#FFD43B', '#FFFFFF', '#2F7A5B'] },
 { k: 'modi', no: '06', kind: 'Logo & web', title: 'Signal Maze', by: 'for MODI-IN', text: 'Business intelligence: raw data goes in, one clear answer comes out. I did the logo, the UX, the design and the code of the live site', tags: ['Logo', 'UX UI', 'Website', 'Code'], href: '/work/modi-in/', w: 4, shot: 'high', pal: ['#111111', '#F4F2EC', '#C9C9C9', '#F2B705'] },
 { k: 'elal', no: '07', kind: 'UI systems', title: 'Departures', by: 'for El Al', text: 'Queue screens at Ben Gurion Airport and a queue kiosk for Yochananof. Interfaces read in one glance, from far away', tags: ['Screen UI', 'Wayfinding', 'Public space'], href: '/work/in-the-field/', w: 4.4, shot: 'orbit2', spin: .35, pal: ['#1F2F86', '#FFFFFF', '#7DA2FF', '#F2B705'] },
 { k: 'ai', no: '08', kind: 'AI lab', title: 'Fortune Machine', by: 'ask the host', text: 'AI is in every step of how I work: images, video, code and copy. Drop a coin and see what it says about you', tags: ['AI images', 'AI video', 'Prompting', 'Code'], href: '/work/ai/', h: 3.6, shot: 'dolly', pal: ['#1D2A5C', '#8A4B2A', '#7FE3FF', '#F2B705'], coin: true },
];
const FORTUNES = ['You will hire a designer who also ships the code. It will feel like cheating', 'Your next product gets a character people remember. Its name ends in a mascot', 'A brand, a design system and a React app walk into a bar. One person built all three', 'Your roadmap moves faster this quarter. The reason has a CRT for a head'];

const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:760px)').matches, rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------- fallback ---------- */
function flat(reason) {
 console.warn('YUVALAND flat mode:', reason);
 document.body.classList.add('flat');
 const s = $('stations'); s.hidden = false;
 s.innerHTML = ST.map(st => `<article><img src="/park3d/i/${st.k}.webp" alt="${st.title} model" loading="lazy"><div><span class="no">${st.no}</span><h2 style="font:400 clamp(34px,5vw,64px)/.95 var(--sign);color:var(--navy);margin-top:12px">${st.title}</h2><div class="by">${st.by}</div><p style="margin-top:12px;font-size:17px;line-height:1.5">${st.text}</p><a class="ticket" style="margin-top:16px" href="${st.href}">🎟 Ride it</a></div></article>`).join('');
 $('load').classList.add('done');
}

let renderer;
try {
 const cv = $('gl');
 renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
 if (!renderer.getContext()) throw new Error('no gl');
} catch (e) { flat(e.message); }

if (renderer) main().catch(e => flat(e && e.message));

async function main() {
 const DPR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75);
 renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight);
 renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.22;
 renderer.shadowMap.enabled = !mobile; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 const BG = new THREE.Color('#e7d8bf');
 renderer.setClearColor(BG);
 const scene = new THREE.Scene(); scene.background = BG; scene.fog = new THREE.Fog(BG, 26, 70);
 const camera = new THREE.PerspectiveCamera(mobile ? 58 : 42, innerWidth / innerHeight, .05, 200);
 scene.add(camera);

 /* lights */
 scene.add(new THREE.HemisphereLight(0xfff4e2, 0x8a6a48, 1.9));
 const sun = new THREE.DirectionalLight(0xffe7c4, 2.4); sun.position.set(-8, 16, 10); sun.castShadow = !mobile;
 sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
 scene.add(sun, sun.target);
 const glow = new THREE.PointLight(0xffb45a, 0, 9, 1.6); scene.add(glow);

 /* fonts for canvas sketches */
 try { await Promise.race([Promise.all([document.fonts.load('600 40px Caveat'), document.fonts.load('40px Bungee')]), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }

 /* ---------- layout ---------- */
 const GAP = mobile ? 11 : 12, X0 = 6;
 ST.forEach((s, i) => { s.side = i % 2 ? -1 : 1; s.pos = new THREE.Vector3(X0 + i * GAP, 0, s.side * 3.4); });
 const XEND = X0 + (ST.length - 1) * GAP;

 /* ---------- table, mat, props ---------- */
 const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
 const wood = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#b98a5a'; g.fillRect(0, 0, w, h);
  for (let p = 0; p < 6; p++) { const y = p * h / 6; g.fillStyle = `hsl(${28 + Math.random() * 6},${40 + Math.random() * 10}%,${46 + Math.random() * 8}%)`; g.fillRect(0, y, w, h / 6 - 3); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(0, y + h / 6 - 3, w, 3); }
  for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${90 + Math.random() * 40},${50 + Math.random() * 20},20,${.05 + Math.random() * .12})`; g.lineWidth = .5 + Math.random() * 1.5; const y = Math.random() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 90 + y) * 3); g.stroke(); }
 }, [10, 3]);
 const table = new THREE.Mesh(new THREE.PlaneGeometry(220, 60), new THREE.MeshStandardMaterial({ map: wood, roughness: .62 }));
 table.rotation.x = -Math.PI / 2; table.position.set(XEND / 2, -.02, 0); table.receiveShadow = true; scene.add(table);
 const MATW = XEND + 22, MATD = 15;
 const mat = new THREE.Mesh(new THREE.BoxGeometry(MATW, .04, MATD), [0, 0, new THREE.MeshStandardMaterial({ map: tex(2048, 280, (g, w, h) => {
  g.fillStyle = '#1f6b55'; g.fillRect(0, 0, w, h);
  const s = w / MATW; g.strokeStyle = 'rgba(220,255,235,.22)'; g.lineWidth = 1;
  for (let x = 0; x < w; x += s * .5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += s * .5) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(240,255,245,.5)'; g.lineWidth = 1.6;
  for (let x = 0; x < w; x += s * 2.5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  g.fillStyle = 'rgba(240,255,245,.6)'; g.font = '14px monospace'; for (let i = 0; i * s * 2.5 < w; i++) g.fillText(String(i * 25), i * s * 2.5 + 4, 16);
 }), roughness: .9 }), 0, 0, 0].map(m => m || new THREE.MeshStandardMaterial({ color: '#174f40', roughness: .9 })));
 mat.position.set(XEND / 2, 0, 0); mat.receiveShadow = true; scene.add(mat);

 const props = new THREE.Group(); scene.add(props);
 const rnd = (a, b) => a + Math.random() * (b - a);
 const sketch = (st, i) => tex(600, 840, (g, w, h) => {
  g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(70,110,170,.18)'; g.lineWidth = 1; for (let y = 60; y < h; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#3c3c46'; g.lineWidth = 2.2; g.lineCap = 'round';
  const wob = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1 + rnd(-2, 2), y1 + rnd(-2, 2)); g.quadraticCurveTo((x1 + x2) / 2 + rnd(-6, 6), (y1 + y2) / 2 + rnd(-6, 6), x2 + rnd(-2, 2), y2 + rnd(-2, 2)); g.stroke(); };
  const cx = w / 2;
  if (i % 3 === 0) { g.beginPath(); g.ellipse(cx, 430, 170, 60, 0, 0, 7); g.stroke(); wob(cx - 170, 430, cx - 170, 600); wob(cx + 170, 430, cx + 170, 600); g.beginPath(); g.ellipse(cx, 600, 170, 60, 0, 0, Math.PI); g.stroke(); wob(cx, 250, cx - 190, 420); wob(cx, 250, cx + 190, 420); wob(cx, 250, cx, 200); }
  else if (i % 3 === 1) { g.beginPath(); g.arc(cx, 420, 150, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, 420, 60, 0, 7); g.stroke(); for (let a = 0; a < 8; a++) wob(cx + Math.cos(a) * 60, 420 + Math.sin(a) * 60, cx + Math.cos(a) * 150, 420 + Math.sin(a) * 150); }
  else { for (let r = 0; r < 4; r++) wob(120, 260 + r * 90, 480, 260 + r * 90); wob(120, 260, 120, 530); wob(480, 260, 480, 530); g.strokeRect(220, 300, 160, 190); }
  g.fillStyle = '#2b2b33'; g.font = '600 54px Caveat'; g.fillText(st.title, 40, 110); g.font = '600 34px Caveat'; g.fillStyle = '#c0392b'; g.fillText('v' + (2 + i % 4) + ' · ' + st.by, 40, 156);
  g.font = '600 30px Caveat'; g.fillStyle = '#555'; g.fillText('↳ paint last!', 330, 760);
  st.pal.forEach((c, j) => { g.fillStyle = c; g.beginPath(); g.arc(70 + j * 60, 760, 22, 0, 7); g.fill(); });
 });
 const paperMat = new THREE.MeshStandardMaterial({ color: '#fbf8f1', roughness: .95 });
 ST.forEach((st, i) => {
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.36), new THREE.MeshStandardMaterial({ map: sketch(st, i), roughness: .95 }));
  sh.rotation.x = -Math.PI / 2; sh.rotation.z = rnd(-.5, .5); sh.position.set(st.pos.x + rnd(-2.6, 2.6), .03 + i * .001, st.side * 6.2); sh.receiveShadow = true; props.add(sh);
  const sh2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.36), paperMat); sh2.rotation.x = -Math.PI / 2; sh2.rotation.z = sh.rotation.z + rnd(-.3, .3); sh2.position.copy(sh.position).add(new THREE.Vector3(rnd(-.5, .5), -.004, rnd(-.4, .4))); sh2.receiveShadow = true; props.add(sh2);
  // swatch chips
  st.pal.forEach((c, j) => { const ch = new THREE.Mesh(new THREE.BoxGeometry(.7, .03, .45), new THREE.MeshStandardMaterial({ color: c, roughness: .5 })); ch.position.set(st.pos.x + st.side * -2.6 + j * .22, .04 + j * .031, -st.side * 5.6 + j * .12); ch.rotation.y = .3 + j * .18; ch.castShadow = true; props.add(ch); });
 });
 const pencil = (x, z, ry, col) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 2.6, 6), new THREE.MeshStandardMaterial({ color: col, roughness: .5 })); b.rotation.z = Math.PI / 2; const t = new THREE.Mesh(new THREE.ConeGeometry(.09, .32, 6), new THREE.MeshStandardMaterial({ color: '#e6c79c', roughness: .8 })); t.rotation.z = -Math.PI / 2; t.position.x = 1.46; const l = new THREE.Mesh(new THREE.ConeGeometry(.035, .1, 6), new THREE.MeshStandardMaterial({ color: '#333' })); l.rotation.z = -Math.PI / 2; l.position.x = 1.64; g.add(b, t, l); g.position.set(x, .1, z); g.rotation.y = ry; g.traverse(m => m.castShadow = true); props.add(g); };
 for (let i = 0; i < ST.length + 2; i++) pencil(X0 - 4 + i * GAP * .9 + rnd(-2, 2), (i % 2 ? 1 : -1) * rnd(4.4, 6.6), rnd(0, 6.28), ['#F2B705', '#E8402E', '#1D2A5C', '#1BA39C'][i % 4]);
 const ruler = new THREE.Mesh(new THREE.BoxGeometry(14, .04, .9), new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: .6, roughness: .35, map: tex(1400, 90, (g, w, h) => { g.fillStyle = '#cfd3d9'; g.fillRect(0, 0, w, h); g.fillStyle = '#333'; for (let i = 0; i < 140; i++) g.fillRect(i * 10, 0, 1.5, i % 10 ? (i % 5 ? 14 : 24) : 36); g.font = '16px monospace'; for (let i = 0; i < 14; i++) g.fillText(i, i * 100 + 3, 52); }) }));
 ruler.position.set(GAP * 2.5, .04, -6.9); ruler.rotation.y = .06; ruler.castShadow = ruler.receiveShadow = true; props.add(ruler);
 const tape = new THREE.Mesh(new THREE.TorusGeometry(.55, .22, 12, 32), new THREE.MeshStandardMaterial({ color: '#e9d9a8', roughness: .8 })); tape.rotation.x = Math.PI / 2; tape.position.set(GAP * 4.6, .22, 6.3); tape.castShadow = true; props.add(tape);
 const mug = new THREE.Group(); const mb = new THREE.Mesh(new THREE.CylinderGeometry(.8, .7, 1.7, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#E8402E', roughness: .4, side: THREE.DoubleSide })); const mc = new THREE.Mesh(new THREE.CircleGeometry(.76, 32), new THREE.MeshStandardMaterial({ color: '#3b2312', roughness: .2 })); mc.rotation.x = -Math.PI / 2; mc.position.y = .7; const mh = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 10, 24, Math.PI), mb.material); mh.position.x = .84; mh.rotation.z = -Math.PI / 2; mug.add(mb, mc, mh); mug.position.set(-3, .85, -5); mug.traverse(m => m.castShadow = true); props.add(mug);

 /* ---------- loading models ---------- */
 const manager = new THREE.LoadingManager();
 manager.onProgress = (u, a, b) => { const p = Math.round(a / b * 100); $('loadTxt').textContent = `Cutting paper… ${p}%`; $('loadBar').style.width = p + '%'; };
 const loader = new GLTFLoader(manager); loader.setMeshoptDecoder(MeshoptDecoder);
 const gltfs = await Promise.all(ST.map(s => loader.loadAsync(`/park3d/m/${s.k}.glb`)));

 const bulbGeo = new THREE.SphereGeometry(.06, 8, 6);
 ST.forEach((st, i) => {
  const o = gltfs[i].scene;
  const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const sc = st.h ? st.h / sz.y : st.w / Math.max(sz.x, sz.z);
  o.position.set(-c.x, -b.min.y, -c.z); const g = new THREE.Group(); g.add(o); g.scale.setScalar(sc);
  const holder = new THREE.Group(); holder.add(g); holder.position.copy(st.pos); holder.position.y = .02;
  st.u = { built: { value: 0 }, y0: { value: 0 }, y1: { value: sz.y * sc + .02 } };
  o.traverse(m => {
   if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = true;
   const mt = m.material; mt.metalness = 0; mt.roughness = .55; mt.envMapIntensity = 0;
   mt.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uBuilt: st.u.built, uY0: st.u.y0, uY1: st.u.y1 });
    sh.vertexShader = 'varying float vWY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWY = (modelMatrix * vec4(transformed,1.)).y;');
    sh.fragmentShader = 'uniform float uBuilt,uY0,uY1;varying float vWY;\n' + sh.fragmentShader
     .replace('#include <map_fragment>', `#include <map_fragment>
      float yb = mix(uY0-.25, uY1+.25, uBuilt);
      float painted = smoothstep(yb+.06, yb-.06, vWY);
      float lum = dot(diffuseColor.rgb, vec3(.3,.59,.11));
      vec3 paperC = vec3(.95,.935,.905) * (.86 + .22*lum);
      diffuseColor.rgb = mix(paperC, diffuseColor.rgb, painted);
      float band = smoothstep(.16, 0., abs(vWY-yb)) * step(uBuilt,.995) * step(.005,uBuilt);`)
     .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.,.72,.25) * band * 1.6;');
   };
   mt.customProgramCacheKey = () => 'paint';
  });
  // bulb ring
  const R = Math.max(sz.x, sz.z) * sc * .5 + .28, n = 22;
  const bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), n);
  const M = new THREE.Matrix4(); for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2; M.makeTranslation(Math.cos(a) * R, .08, Math.sin(a) * R); bulbs.setMatrixAt(j, M); bulbs.setColorAt(j, new THREE.Color('#d8d2c4')); }
  holder.add(bulbs); st.bulbs = bulbs; st.R = R;
  st.holder = holder; st.spinner = g; st.height = sz.y * sc; st.built = 0;
  scene.add(holder);
 });

 /* ---------- coaster track ---------- */
 const pts = [new THREE.Vector3(X0 - 12, .5, 0), new THREE.Vector3(X0 - 8, 2.4, -.6)];
 ST.forEach((st, i) => {
  const x = st.pos.x, s = st.side;
  pts.push(new THREE.Vector3(x - GAP * .3, i % 2 ? 2.6 : .9, -s * .4));
  pts.push(new THREE.Vector3(x, i % 2 ? 1.5 : 1.1, -s * 1.3));
  pts.push(new THREE.Vector3(x + GAP * .32, i % 2 ? .8 : 2.9, s * .9));
 });
 pts.push(new THREE.Vector3(XEND + 8, 1.2, 0), new THREE.Vector3(XEND + 12, .5, 0));
 const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', .5);
 const N = 1400, UP = new THREE.Vector3(0, 1, 0);
 const frames = []; for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPointAt(t), T = curve.getTangentAt(t); const S = new THREE.Vector3().crossVectors(T, UP).normalize(); const U = new THREE.Vector3().crossVectors(S, T).normalize(); frames.push({ p, T, S, U }); }
 const fAt = t => frames[Math.round(clamp(t) * N)];
 const progU = { value: 0 };
 const railMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .35, transparent: true });
 railMat.onBeforeCompile = sh => { sh.uniforms.uProg = progU; sh.vertexShader = 'attribute float aU;varying float vU;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU;'); sh.fragmentShader = 'uniform float uProg;varying float vU;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix(vec3(.95,.94,.91), vec3(.91,.25,.18), step(vU, uProg));'); };
 [-1, 1].forEach(sd => {
  const rp = frames.map(f => f.p.clone().addScaledVector(f.S, sd * .2));
  const rc = new THREE.CatmullRomCurve3(rp); const TS = 1100, RS = 6;
  const geo = new THREE.TubeGeometry(rc, TS, .045, RS, false); const n = geo.attributes.position.count, au = new Float32Array(n);
  for (let v = 0; v < n; v++) au[v] = Math.floor(v / (RS + 1)) / TS; geo.setAttribute('aU', new THREE.BufferAttribute(au, 1));
  const m = new THREE.Mesh(geo, railMat); m.castShadow = true; scene.add(m);
 });
 const tieN = Math.floor(curve.getLength() / .28);
 const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(.56, .045, .1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .6, transparent: true }), tieN);
 const tieU = [], Mx = new THREE.Matrix4(), paperCol = new THREE.Color('#efebe2'), tieCol = new THREE.Color('#F2B705');
 for (let i = 0; i < tieN; i++) { const t = i / tieN, f = fAt(t); Mx.makeBasis(f.S, f.U, f.T).setPosition(f.p.clone().addScaledVector(f.U, -.04)); ties.setMatrixAt(i, Mx); ties.setColorAt(i, paperCol); tieU.push(t); }
 ties.castShadow = true; scene.add(ties);
 const supN = Math.floor(curve.getLength() / 1.4); const sup = new THREE.InstancedMesh(new THREE.CylinderGeometry(.035, .05, 1, 6), new THREE.MeshStandardMaterial({ color: '#f1ede4', roughness: .8, transparent: true }), supN * 2);
 let si = 0; for (let i = 0; i < supN; i++) { const f = fAt(i / supN); if (f.p.y < .25) continue; [-1, 1].forEach(sd => { const q = f.p.clone().addScaledVector(f.S, sd * .2); Mx.makeScale(1, q.y, 1).setPosition(q.x, q.y / 2, q.z); sup.setMatrixAt(si++, Mx); }); }
 sup.count = si; sup.castShadow = true; scene.add(sup);
 let tiesPainted = 0;

 // station param on track: closest point to ride
 ST.forEach(st => { let best = 1e9, bu = 0; for (let i = 0; i <= N; i++) { const d = frames[i].p.distanceToSquared(new THREE.Vector3(st.pos.x, frames[i].p.y, st.pos.z)); if (d < best) { best = d; bu = i / N; } } st.tu = bu; const f = fAt(bu); st.toward = new THREE.Vector3(f.p.x - st.pos.x, 0, f.p.z - st.pos.z).normalize(); st.holder.rotation.y = Math.atan2(st.toward.x, st.toward.z); });

 /* ---------- the car ---------- */
 const car = new THREE.Group();
 const cm = new THREE.MeshStandardMaterial({ color: '#E8402E', roughness: .35 });
 const body = new THREE.Mesh(new THREE.BoxGeometry(.9, .26, .5), cm); body.position.set(0, 0, -.05);
 const nose = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .9, 20, 1, false, 0, Math.PI), cm); nose.rotation.z = Math.PI / 2; nose.rotation.y = Math.PI; nose.position.set(0, -.0, -.3);
 const stripe = new THREE.Mesh(new THREE.BoxGeometry(.92, .06, .52), new THREE.MeshStandardMaterial({ color: '#F2B705', roughness: .4 })); stripe.position.set(0, .06, -.05);
 const bar = new THREE.Mesh(new THREE.TorusGeometry(.3, .025, 8, 24, Math.PI), new THREE.MeshStandardMaterial({ color: '#1D2A5C', roughness: .3 })); bar.position.set(0, .13, .12);
 car.add(body, nose, stripe, bar); car.position.set(0, -.64, -1.5); car.rotation.x = .1; car.scale.setScalar(.78); camera.add(car);

 /* ---------- dust ---------- */
 let dust;
 if (!rm) { const dn = mobile ? 120 : 260, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[i * 3] = rnd(-12, 12); dp[i * 3 + 1] = rnd(0, 7); dp[i * 3 + 2] = rnd(-8, 8); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const sprite = tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,245,220,1)'); gr.addColorStop(1, 'rgba(255,245,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .07, map: sprite, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust); }

 /* ---------- timeline ---------- */
 const SEG = []; let U = 0;
 const INTRO = 1.3, TRAV = 1.0, DWELL = 1.5, OUT = 1.2;
 SEG.push({ type: 'intro', a: U, b: U += INTRO });
 ST.forEach((st, i) => { SEG.push({ type: 'travel', i, a: U, b: U += TRAV }); SEG.push({ type: 'dwell', i, a: U, b: U += DWELL }); });
 SEG.push({ type: 'outro', a: U, b: U += OUT });
 const trackEl = $('track'); const sizeTrack = () => trackEl.style.height = (U * 100 + 100) + 'svh'; sizeTrack();
 const scrollMax = () => trackEl.offsetHeight - innerHeight;
 const DU = .014;
 const uIn = i => ST[i].tu - DU, uOut = i => ST[i].tu + DU, U0 = .03, UEND = .985;

 // overview and the start of the ride
 const OV = { pos: new THREE.Vector3(XEND * .5, mobile ? 30 : 22, mobile ? 34 : 26), look: new THREE.Vector3(XEND * .5, 0, 0) };
 const OVEND = { pos: new THREE.Vector3(XEND * .5, mobile ? 34 : 26, mobile ? 38 : 30), look: new THREE.Vector3(XEND * .5, 0, -1) };

 const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
 function trackCam(u, outP, outL) { const f = fAt(u), fa = fAt(Math.min(u + .018, 1)); outP.copy(f.p).addScaledVector(f.U, .62); outL.copy(fa.p).addScaledVector(fa.U, .5); return f; }
 function shotCam(st, l, outP, outL) {
  const R = st.pos, d = st.toward, r = new THREE.Vector3(-d.z, 0, d.x), H = st.height, P = outP, L = outL;
  switch (st.shot) {
   case 'low': P.copy(R).addScaledVector(d, 6 - l * 1.1).addScaledVector(r, 2.2 - l * 3).setY(.8); L.copy(R).setY(H * .5); break;
   case 'top': P.copy(R).addScaledVector(d, 1.6 - l * 1.2).addScaledVector(r, -1 + l * 2).setY(7.6 - l * 1.2); L.copy(R).setY(0); break;
   case 'worm': P.copy(R).addScaledVector(d, 4.6).addScaledVector(r, -.9 + l * 1.4).setY(mobile ? .7 : .4); L.copy(R).setY(H * (.45 + l * .35)); break;
   case 'orbit': case 'orbit2': { const a = (st.shot === 'orbit' ? -1 : -.4) + l * (st.shot === 'orbit' ? 2 : 2.4), rad = st.shot === 'orbit' ? 5.4 : 5.2, v = d.clone().applyAxisAngle(UP, a); P.copy(R).addScaledVector(v, rad).setY(st.shot === 'orbit' ? 1.9 - l * .6 : .8 + l * .5); L.copy(R).setY(H * .45); break; }
   case 'close': P.copy(R).addScaledVector(d, 4.4 - l * .8).addScaledVector(r, 1.2 - l * 2).setY(H * .7); L.copy(R).setY(H * .58); break;
   case 'high': P.copy(R).addScaledVector(d, 5.2 - l).addScaledVector(r, 2.8 - l * 1.6).setY(6.2 - l * .8); L.copy(R).setY(.3); break;
   case 'dolly': P.copy(R).addScaledVector(d, 6.4 - l * 2.4).addScaledVector(r, .2).setY(H * .55); L.copy(R).setY(H * .55); break;
  }
  if (mobile) { const back = P.clone().sub(L).multiplyScalar(.28); P.add(back); }
  P.y = Math.max(P.y, .45);
 }

 /* ---------- HUD ---------- */
 const intro = $('intro'), card = $('card'), next = $('next'), prog = $('prog'), outro = $('outro');
 intro.querySelector('.t1').innerHTML = [...'YUVALAND'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
 prog.innerHTML = ST.map((s, i) => `<li><button type="button" data-i="${i}" aria-label="${s.title}">${i + 1}</button></li>`).join('');
 const segScroll = (type, i, f = .55) => { const s = SEG.find(x => x.type === type && x.i === i); return (s.a + (s.b - s.a) * f) / U * scrollMax(); };
 prog.addEventListener('click', e => { const b = e.target.closest('button'); if (b) scrollTo({ top: segScroll('dwell', +b.dataset.i), behavior: 'smooth' }); });
 document.querySelector('[data-go]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: segScroll('dwell', 0, .2), behavior: 'smooth' }); });
 let shown = -1, fi = 0;
 function fillCard(i) {
  const s = ST[i]; $('cNo').textContent = s.no; $('cKind').textContent = s.kind; $('cTitle').textContent = s.title; $('cBy').textContent = s.by; $('cText').textContent = s.text;
  $('cTags').innerHTML = s.tags.map(t => `<span>${t}</span>`).join(''); const a = $('cLink'); a.href = s.href; a.textContent = s.coin ? '🎟 How I use AI' : '🎟 Ride it';
  $('coin').hidden = !s.coin; $('fortune').hidden = true; card.classList.toggle('right', s.side < 0 && !mobile);
 }
 $('coin').addEventListener('click', () => { const f = $('fortune'); f.hidden = false; f.textContent = '“' + FORTUNES[fi++ % FORTUNES.length] + '”'; ST[7].kick = 1; });

 /* ---------- loop ---------- */
 let cur = 0, last = performance.now();
 const camP = new THREE.Vector3(), camL = new THREE.Vector3(), aP = new THREE.Vector3(), aL = new THREE.Vector3(), bP = new THREE.Vector3(), bL = new THREE.Vector3();
 let first = true;
 function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, .05); last = now;
  const target = clamp(scrollY / Math.max(1, scrollMax())) * U;
  cur += (target - cur) * (first ? 1 : 1 - Math.pow(.0008, dt)); first = false;
  const seg = SEG.find(s => cur >= s.a && cur <= s.b) || SEG[SEG.length - 1];
  const k = clamp((cur - seg.a) / (seg.b - seg.a));
  let u = U0, w = 0, l = 0, si = -1, carVis = 1, fovT = mobile ? 58 : 42;
  if (seg.type === 'intro') { const e = ease(sm(.1, 1, k)); trackCam(U0, bP, bL); aP.copy(OV.pos); aL.copy(OV.look); camP.lerpVectors(aP, bP, e); camL.lerpVectors(aL, bL, e); u = U0; carVis = e > .85 ? 1 : 0; intro.style.opacity = 1 - sm(0, .35, k); intro.style.transform = `translateY(calc(-50% - ${k * 60}px))`; }
  else { intro.style.opacity = 0; }
  if (seg.type === 'travel') { const ua = seg.i ? uOut(seg.i - 1) : U0; u = ua + (uIn(seg.i) - ua) * ease(k); trackCam(u, camP, camL); }
  if (seg.type === 'dwell') {
   si = seg.i; l = k; u = uIn(si) + (uOut(si) - uIn(si)) * k; trackCam(u, aP, aL);
   w = ease(sm(0, .22, l)) * (1 - ease(sm(.82, 1, l)));
   shotCam(ST[si], l, bP, bL); camP.lerpVectors(aP, bP, w); camL.lerpVectors(aL, bL, w); carVis = w < .25 ? 1 : 0;
   ST[si].built = Math.max(ST[si].built, sm(.16, .62, l));
  }
  if (seg.type === 'outro') { const e = ease(sm(0, .8, k)); u = uOut(ST.length - 1) + (UEND - uOut(ST.length - 1)) * Math.min(1, k * 2); trackCam(u, aP, aL); camP.lerpVectors(aP, OVEND.pos, e); camL.lerpVectors(aL, OVEND.look, e); carVis = e < .3 ? 1 : 0; ST.forEach(s => s.built = Math.max(s.built, e)); }
  outro.classList.toggle('on', seg.type === 'outro' && k > .55);
  // banking and a little shake on the track
  camera.position.copy(camP); camera.lookAt(camL);
  if (carVis && !rm) { const f = fAt(u), fa = fAt(Math.min(u + .01, 1)); const turn = new THREE.Vector3().crossVectors(f.T, fa.T).y; camera.rotateZ(clamp(turn * 18, -.22, .22)); camera.position.y += Math.sin(now / 70) * .004; }
  car.visible = carVis > 0;
  if (Math.abs(camera.fov - fovT) > .01) { camera.fov = fovT; camera.updateProjectionMatrix(); }
  // frame the ride in the free half of the screen, away from the card
  const sideSign = si >= 0 ? (mobile ? 0 : (ST[si].side < 0 ? 1 : -1)) : 0, ox = sideSign * .17 * innerWidth * w, oy = mobile ? .17 * innerHeight * w : 0;
  if (Math.abs(ox - (camera.view ? camera.view.offsetX : 0)) > .5 || Math.abs(oy - (camera.view ? camera.view.offsetY : 0)) > .5) { if (Math.abs(ox) < .5 && Math.abs(oy) < .5) camera.clearViewOffset(); else camera.setViewOffset(innerWidth, innerHeight, ox, oy, innerWidth, innerHeight); }
  // track steps aside during a shot so it never blocks the ride
  const tf = 1 - w * .9; railMat.opacity = tf; ties.material.opacity = tf; sup.material.opacity = tf; railMat.depthWrite = ties.material.depthWrite = sup.material.depthWrite = tf > .6;
  // track painting
  progU.value = u;
  const pi = Math.floor(u * tieN);
  if (pi > tiesPainted) { for (let i = tiesPainted; i < pi && i < tieN; i++) ties.setColorAt(i, tieCol); tiesPainted = pi; ties.instanceColor.needsUpdate = true; }
  else if (pi < tiesPainted - 1) { for (let i = pi; i < tiesPainted; i++) ties.setColorAt(i, paperCol); tiesPainted = pi; ties.instanceColor.needsUpdate = true; }
  // shadows follow the camera
  sun.position.set(camL.x - 8, 16, camL.z + 10); sun.target.position.copy(camL);
  // rides
  const t = now / 1000; let near = null, nd = 1e9;
  ST.forEach((st, i) => {
   st.u.built.value = st.built;
   const live = st.built > .98 ? 1 : 0;
   if (st.spin) st.spinner.rotation.y += dt * st.spin * live;
   if (st.k === 'toro' || st.k === 'bernie') st.spinner.position.y = live * Math.abs(Math.sin(t * 2.2 + i)) * .12;
   if (st.k === 'lega6') st.spinner.rotation.z = live * Math.sin(t * 1.3) * .03;
   if (st.kick) { st.kick = Math.max(0, st.kick - dt * .8); st.spinner.rotation.y = Math.sin(st.kick * 20) * st.kick * .15; }
   if (st.built > .02) { for (let j = 0; j < 22; j++) { const on = (Math.floor(t * 4) + j) % 3 ? 1 : .35; const c = st.built > .95 ? new THREE.Color().setHSL(.1, 1, .55 + .25 * on) : new THREE.Color('#d8d2c4').lerp(new THREE.Color('#ffcf7a'), st.built); st.bulbs.setColorAt(j, c); } st.bulbs.instanceColor.needsUpdate = true; }
   const dd = st.pos.distanceToSquared(camera.position); if (dd < nd) { nd = dd; near = st; }
  });
  if (near) { glow.position.copy(near.pos).setY(near.height * .6 + .6); glow.intensity = near.built * (near.k === 'ai' ? 6 + Math.sin(t * 3) * 2 : 3.2); }
  if (dust) { dust.position.set(camera.position.x, 0, camera.position.z); dust.rotation.y = t * .02; }
  // hud
  prog.classList.toggle('on', seg.type !== 'intro' || k > .6);
  const ci = seg.type === 'dwell' ? seg.i : seg.type === 'travel' ? seg.i : -1;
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
 renderer.compile(scene, camera);
 requestAnimationFrame(frame);
 setTimeout(() => $('load').classList.add('done'), 250);
 window.__park = { ST, SEG, U, segScroll };
}
