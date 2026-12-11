
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 760px)').matches;
const cv = document.getElementById('gl');
let R;
try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: !mobile, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('nogl'); throw e; }
R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(R);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const fogC = new THREE.Color('#E2622A');
scene.background = fogC.clone();
scene.fog = new THREE.Fog(fogC.clone(), 14, 46);

const cam = new THREE.PerspectiveCamera(mobile ? 50 : 38, innerWidth / innerHeight, .05, 200);

/* ---------- lights ---------- */
const hemi = new THREE.HemisphereLight('#ffd9b8', '#3a1406', .9); scene.add(hemi);
const key = new THREE.DirectionalLight('#fff1dc', 2.6); key.position.set(-6, 9, 6); key.castShadow = true;
key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); key.shadow.camera.left = -8; key.shadow.camera.right = 8; key.shadow.camera.top = 8; key.shadow.camera.bottom = -8; key.shadow.bias = -.0004;
scene.add(key); scene.add(key.target);
const rim = new THREE.PointLight('#5b7bff', 30, 18, 2); rim.position.set(4, 3, -3); scene.add(rim);

/* ---------- helpers ---------- */
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .05, ...o });
const add = (g, m, p = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
const lerp = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp;
const smooth = t => t * t * (3 - 2 * t);
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);

/* ---------- 0: the CRT (my head) ---------- */
const crt = new THREE.Group(); scene.add(crt);
const shell = M('#d9cdb6', { roughness: .5 });
add(new RoundedBoxGeometry(3.2, 2.6, 2.4, 6, .28), shell, [0, 0, 0], crt);
add(new RoundedBoxGeometry(2.3, 1.9, 1.6, 4, .2), shell, [0, -.05, -1.45], crt);
const bezel = add(new RoundedBoxGeometry(2.62, 2.0, .2, 4, .12), M('#2a2520', { roughness: .6 }), [0, .12, 1.15], crt);
const vid = document.createElement('video');
Object.assign(vid, { src: '/hero3d/face.mp4', muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous', autoplay: true });
vid.setAttribute('playsinline', ''); vid.setAttribute('muted', '');
vid.play().catch(() => addEventListener('pointerdown', () => vid.play(), { once: true }));
const vtex = new THREE.VideoTexture(vid); vtex.colorSpace = THREE.SRGBColorSpace;
const screenMat = new THREE.ShaderMaterial({
  uniforms: { map: { value: vtex }, t: { value: 0 }, on: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D map; uniform float t; uniform float on; varying vec2 vUv;
    void main(){ vec2 uv=vUv-.5; float r=dot(uv,uv); uv*=1.+r*.18; uv+=.5;
      vec3 c=texture2D(map,uv).rgb; c=pow(c,vec3(1.08))*1.12;
      float sl=.88+.12*sin(uv.y*560.+t*8.); c*=sl;
      c+= .05*vec3(.4,.8,1.)*sin(t*40.+uv.y*20.)*.25;
      float v=smoothstep(.62,.2,length(vUv-.5)); c*=mix(.55,1.,v);
      c=mix(vec3(.04,.05,.05),c,on);
      if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) c=vec3(.02);
      gl_FragColor=vec4(c,1.); }`
});
const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.72, 1, 1), screenMat); screen.position.set(0, .12, 1.26); crt.add(screen);
const knob = M('#b9ab92', { roughness: .35, metalness: .3 });
add(new THREE.CylinderGeometry(.09, .09, .08, 24).rotateX(Math.PI / 2), knob, [1.35, -1.0, 1.2], crt);
add(new THREE.CylinderGeometry(.09, .09, .08, 24).rotateX(Math.PI / 2), knob, [1.12, -1.0, 1.2], crt);
const led = add(new THREE.SphereGeometry(.035, 12, 12), new THREE.MeshBasicMaterial({ color: '#ff3b1f' }), [-1.3, -1.02, 1.21], crt);
for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(.9, .03, .02), M('#cfc3ad'), [0, -.2 + i * .14, -2.26], crt);
crt.position.set(0, 1.9, 0);

const ground = add(new THREE.PlaneGeometry(400, 400), M('#d4571f', { roughness: .95 }), [0, 0, 0]);
ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
const plinth = add(new THREE.CylinderGeometry(1.6, 1.8, .55, 48), M('#c9b9a0', { roughness: .6 }), [0, .27, 0]);

/* floating dust */
const dustN = mobile ? 260 : 600, dg = new THREE.BufferGeometry(), dp = new Float32Array(dustN * 3);
for (let i = 0; i < dustN; i++) { dp[i * 3] = (Math.random() - .5) * 24; dp[i * 3 + 1] = Math.random() * 9; dp[i * 3 + 2] = -Math.random() * 120 + 8; }
dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: '#fff3e0', size: .05, transparent: true, opacity: .7, depthWrite: false }));
scene.add(dust);

/* ---------- stations ---------- */
const Z = { sketch: -22, design: -44, code: -66, ai: -88, ship: -110 };

/* 1 sketch: paper sheets + pencil drawing a line */
const sk = new THREE.Group(); sk.position.z = Z.sketch; scene.add(sk);
const paper = M('#d8ccb8', { roughness: .95, side: THREE.DoubleSide });
const sheets = [];
for (let i = 0; i < 7; i++) { const s = add(new THREE.PlaneGeometry(3.4, 4.4), paper, [(i % 4 - 1.5) * 3.2, 1.2 + (i % 3) * 1.5, -(i % 2) * 2], sk); s.rotation.set(-Math.PI / 2 + (Math.random() - .5) * .5, 0, (Math.random() - .5) * .8); s.userData.r = Math.random() * 6; sheets.push(s); }
const curvePts = []; for (let i = 0; i <= 160; i++) { const t = i / 160; curvePts.push(new THREE.Vector3(-4.5 + t * 9, 2.6 + Math.sin(t * 9) * .55 * Math.sin(t * 3.1), .3 + Math.cos(t * 7) * .9)); }
const scurve = new THREE.CatmullRomCurve3(curvePts);
const tubeG = new THREE.TubeGeometry(scurve, 400, .05, 8, false);
const ink = new THREE.Mesh(tubeG, new THREE.MeshStandardMaterial({ color: '#1F3FD1', roughness: .3 })); sk.add(ink);
const inkCount = tubeG.index.count;
const pencil = new THREE.Group(); sk.add(pencil);
add(new THREE.CylinderGeometry(.18, .18, 3, 6), M('#F2B705', { roughness: .4 }), [0, 1.7, 0], pencil);
add(new THREE.ConeGeometry(.18, .5, 6), M('#e8c99a'), [0, .05, 0], pencil).rotation.x = Math.PI;
add(new THREE.ConeGeometry(.06, .18, 6), M('#222'), [0, -.15, 0], pencil).rotation.x = Math.PI;
add(new THREE.CylinderGeometry(.19, .19, .35, 12), M('#d9a6a0'), [0, 3.3, 0], pencil);

/* 2 design: UI cards snapping into a grid + swatches */
const ds = new THREE.Group(); ds.position.z = Z.design; scene.add(ds);
const cardCols = ['#F7EFE6', '#ffffff', '#1F3FD1', '#E2622A', '#141414', '#F2B705'];
const cards = [];
for (let i = 0; i < 12; i++) {
  const w = i % 5 === 0 ? 2.4 : 1.1, h = i % 3 === 0 ? 1.5 : .7;
  const c = add(new RoundedBoxGeometry(w, h, .08, 3, .06), M(cardCols[i % cardCols.length], { roughness: .35 }), [0, 0, 0], ds);
  const col = i % 4, row = Math.floor(i / 4);
  c.userData.to = new THREE.Vector3(-2.4 + col * 1.6, 3.4 - row * 1.15, 0);
  c.userData.from = new THREE.Vector3((Math.random() - .5) * 16, Math.random() * 8 - 1, (Math.random() - .5) * 10);
  c.userData.rf = new THREE.Euler(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  cards.push(c);
}
const sw = [];
['#E2622A', '#1F3FD1', '#F2B705', '#141414', '#F7EFE6'].forEach((c, i) => { const s = add(new THREE.SphereGeometry(.32, 32, 32), M(c, { roughness: .2, metalness: .1 }), [0, 0, 0], ds); s.userData.a = i / 5 * Math.PI * 2; sw.push(s); });

/* 3 code: dark lane, instanced code bars + brackets */
const cd = new THREE.Group(); cd.position.z = Z.code; scene.add(cd);
const barN = mobile ? 140 : 260;
const bars = new THREE.InstancedMesh(new RoundedBoxGeometry(1, .16, .16, 2, .06), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#3b6bff', emissiveIntensity: .35, roughness: .3 }), barN);
const bd = []; const m4 = new THREE.Matrix4();
for (let i = 0; i < barN; i++) { bd.push({ x: (Math.random() - .5) * 14, y: Math.random() * 8 - .5, z: (Math.random() - .5) * 14, w: .4 + Math.random() * 2.2, s: .2 + Math.random() * .8 }); }
const pal = [new THREE.Color('#7aa2ff'), new THREE.Color('#ffffff'), new THREE.Color('#ff8a5c'), new THREE.Color('#5fe0ea')];
for (let i = 0; i < barN; i++) bars.setColorAt(i, pal[i % pal.length]);
cd.add(bars);
const brk = new THREE.Group(); cd.add(brk); brk.position.set(0, 3, 0);
const glow = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ff8a5c', emissiveIntensity: 1.4 });
const mk = (x, r, f) => { const g = new THREE.Group(); [1, -1].forEach(s => { const b = add(new RoundedBoxGeometry(.22, 1.7, .22, 2, .08), glow, [0, s * .62, 0], g); b.rotation.z = s * r; }); g.position.x = x; g.scale.x = f; brk.add(g); return g; };
mk(-1.4, .55, 1); mk(1.4, .55, -1);
const slash = add(new RoundedBoxGeometry(.22, 2.6, .22, 2, .08), glow, [0, 0, 0], brk); slash.rotation.z = -.42;

/* 4 ai: displaced glowing core + orbiting particles */
const ai = new THREE.Group(); ai.position.z = Z.ai; scene.add(ai);
const coreG = new THREE.IcosahedronGeometry(1.6, mobile ? 24 : 48);
const coreBase = coreG.attributes.position.array.slice();
const core = add(coreG, new THREE.MeshStandardMaterial({ color: '#141414', emissive: '#7b5cff', emissiveIntensity: .6, roughness: .15, metalness: .6 }), [0, 3.2, 0], ai);
const swarmN = mobile ? 900 : 2200, sg = new THREE.BufferGeometry(), sp = new Float32Array(swarmN * 3), sd = [];
for (let i = 0; i < swarmN; i++) sd.push({ r: 2.2 + Math.random() * 3.5, a: Math.random() * 6.28, b: (Math.random() - .5) * 2.4, s: .2 + Math.random() * .6 });
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const swarm = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#b9a8ff', size: .06, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending }));
swarm.position.y = 3.2; ai.add(swarm);

/* 5 ship: phones with real work */
const sh = new THREE.Group(); sh.position.z = Z.ship; scene.add(sh);
const shots = ['/n/x_toro_sheet.webp', '/n/x_ri_bill.webp', '/b/overview.webp', '/n/x_elal_sign.webp', '/n/lg7_hero.webp'];
const tl = new THREE.TextureLoader(); const phones = [];
shots.forEach((src, i) => {
  const g = new THREE.Group(); sh.add(g);
  add(new RoundedBoxGeometry(1.5, 3.1, .16, 4, .16), M('#141414', { roughness: .25, metalness: .4 }), [0, 0, 0], g);
  const tex = tl.load(src); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.92), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = .085; g.add(scr);
  const a = (i - 2) * .42; g.userData = { a, i };
  phones.push(g);
});

/* characters: packed-alpha video sprites (colour left, alpha right) */
const coarse = matchMedia('(pointer:coarse)').matches;
const sprites = [];
function charSprite(name, w, h, pos, parent) {
  let tex;
  if (!coarse && !rm) {
    const v = document.createElement('video');
    Object.assign(v, { src: `/work/chars/${name}.mp4`, muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous', preload: 'auto' });
    v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    tex = new THREE.VideoTexture(v); tex.userData.v = v;
  } else { tex = tl.load(`/work/chars/${name}.webp`); tex.userData.still = true; }
  tex.colorSpace = THREE.SRGBColorSpace;
  const still = !!tex.userData.still;
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { map: { value: tex }, still: { value: still ? 1 : 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D map; uniform float still; varying vec2 vUv;
      void main(){ vec4 c; float a;
        if(still>.5){ c=texture2D(map,vUv); a=c.a; }
        else { c=texture2D(map,vec2(vUv.x*.5,vUv.y)); a=texture2D(map,vec2(.5+vUv.x*.5,vUv.y)).r; }
        if(a<.02) discard; gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
      }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(pos[0], pos[1] + h / 2, pos[2]); parent.add(m);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(w * .42, 32), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .22, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.scale.y = .45; shadow.position.set(pos[0], pos[1] + .01, pos[2]); parent.add(shadow);
  sprites.push({ m, tex, base: pos[1] + h / 2 });
  return m;
}
charSprite('yuval', 1.9, 3.77, [1.3, 0, 2.2], sh);
charSprite('toro', 1.25, 1.58, [-.4, 0, 3.6], sh);
charSprite('bernie', 1.0, 1.21, [3.3, 0, 3.4], sh);
charSprite('butler', .82, 1.52, [4.3, 0, 2.4], sh);
const tmpQ = new THREE.Vector3();
function playSprites(on) { sprites.forEach(s => { const v = s.tex.userData.v; if (!v) return; if (on && v.paused) v.play().catch(() => {}); if (!on && !v.paused) v.pause(); }); }

/* ---------- camera path (one shot per chapter) ---------- */
const shots3 = [
  // p, camera position, look target, fov boost
  [0.00, [4.4, 2.4, 8.4], [-1.9, 2.1, 0]],
  [0.10, [-2.6, 1.3, 6.6], [-1.6, 2.2, 0]],
  [0.17, [0, 2.0, 2.2], [0, 2.0, 0]],          // into the screen
  [0.26, [1.5, 12, Z.sketch + 7], [0, 1.6, Z.sketch]], // top-down over paper
  [0.36, [-8, 4.2, Z.sketch + 3], [1, 2.2, Z.sketch]],
  [0.46, [3.5, .6, Z.design + 6.5], [0, 2.6, Z.design]], // low hero angle
  [0.55, [-1.0, 3.2, Z.design + 5.2], [0, 2.4, Z.design]],
  [0.64, [6.5, 4.5, Z.code + 6], [0, 3, Z.code]],      // dutch, high
  [0.72, [-2.5, 2.0, Z.code + 3.8], [0, 3, Z.code]],
  [0.80, [4.5, 3.4, Z.ai + 7.5], [0, 3.2, Z.ai]],
  [0.87, [-4.5, 2.2, Z.ai + 5.5], [0, 3.2, Z.ai]],
  [0.94, [-1.2, 2.8, Z.ship + 12.5], [.6, 2.2, Z.ship + 1.5]],
  [1.00, [1.6, 2.3, Z.ship + 10.5], [.8, 2.1, Z.ship + 1.8]],
];
const rollAt = p => (p > .6 && p < .76) ? Math.sin(seg(p, .6, .76) * Math.PI) * -.18 : 0;
function camAt(p, outPos, outLook) {
  let i = 0; while (i < shots3.length - 2 && p > shots3[i + 1][0]) i++;
  const a = shots3[i], b = shots3[i + 1];
  const t = smooth(seg(p, a[0], b[0]));
  outPos.set(lerp(a[1][0], b[1][0], t), lerp(a[1][1], b[1][1], t), lerp(a[1][2], b[1][2], t));
  outLook.set(lerp(a[2][0], b[2][0], t), lerp(a[2][1], b[2][1], t), lerp(a[2][2], b[2][2], t));
}

/* ---------- light & colour per chapter ---------- */
const moods = [
  { p: 0, bg: '#E2622A', key: '#fff1dc', ki: 2.6, rim: '#5b7bff', ri: 30, hemi: .9, gr: '#d4571f' },
  { p: .22, bg: '#2a2622', key: '#fff4e2', ki: 1.15, rim: '#ffb27a', ri: 20, hemi: .55, gr: '#3a342d' },
  { p: .42, bg: '#F2B37A', key: '#fff3e6', ki: 2.8, rim: '#1F3FD1', ri: 40, hemi: .8, gr: '#e7965a' },
  { p: .62, bg: '#0b1026', key: '#9fb4ff', ki: 1.1, rim: '#ff8a5c', ri: 60, hemi: .35, gr: '#0d1330' },
  { p: .80, bg: '#140a26', key: '#c9b8ff', ki: .9, rim: '#7b5cff', ri: 80, hemi: .3, gr: '#170c2b' },
  { p: .93, bg: '#E2622A', key: '#fff1dc', ki: 2.6, rim: '#5b7bff', ri: 30, hemi: .9, gr: '#d4571f' },
];
const cA = new THREE.Color(), cB = new THREE.Color();
function mood(p) {
  let i = 0; while (i < moods.length - 2 && p > moods[i + 1].p) i++;
  const a = moods[i], b = moods[i + 1], t = smooth(seg(p, a.p + (b.p - a.p) * .55, b.p));
  scene.background.copy(cA.set(a.bg)).lerp(cB.set(b.bg), t); scene.fog.color.copy(scene.background);
  key.color.copy(cA.set(a.key)).lerp(cB.set(b.key), t); key.intensity = lerp(a.ki, b.ki, t);
  rim.color.copy(cA.set(a.rim)).lerp(cB.set(b.rim), t); rim.intensity = lerp(a.ri, b.ri, t);
  hemi.intensity = lerp(a.hemi, b.hemi, t);
  ground.material.color.copy(cA.set(a.gr)).lerp(cB.set(b.gr), t);
}

/* ---------- post ---------- */
const comp = new EffectComposer(R);
comp.addPass(new RenderPass(scene, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .32, .5, .93);
comp.addPass(bloom); comp.addPass(new OutputPass());

/* ---------- scroll + pointer ---------- */
const J = document.getElementById('journey'), chs = [...document.querySelectorAll('.jr-ch')], dots = [...document.querySelectorAll('.jr-prog span')], hint = document.getElementById('hint');
const bounds = [0, .2, .4, .6, .78, .92];
let target = 0, prog = 0, mx = 0, my = 0, sx = 0, sy = 0, cur = -1;
function readScroll() { const r = J.getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight), 0, 1); }
addEventListener('scroll', readScroll, { passive: true }); readScroll();
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

function resize() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w / h < .8 ? 58 : 38; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const P = new THREE.Vector3(), L = new THREE.Vector3(), tmp = new THREE.Vector3(), clock = new THREE.Clock();
let visible = true; new IntersectionObserver(e => { visible = e[0].isIntersecting; document.documentElement.classList.toggle('in-hero', visible); }).observe(J);

function frame() {
  requestAnimationFrame(frame);
  if (!visible) return;
  const t = clock.getElapsedTime();
  prog += (target - prog) * (rm ? 1 : .085);
  const p = prog;

  // chapter UI
  let c = 0; for (let i = 0; i < bounds.length; i++) if (p >= bounds[i] - .02) c = i;
  if (c !== cur) { cur = c; chs.forEach((el, i) => el.classList.toggle('on', i === c)); dots.forEach((d, i) => d.classList.toggle('on', i === c)); hint.style.opacity = c ? 0 : .7; }

  // camera
  camAt(p, P, L);
  if (cam.aspect < .8) { L.x *= .15; P.x *= .5; P.sub(L).multiplyScalar(1.45).add(L); L.y += p < .17 ? 1.7 * (1 - smooth(seg(p, .1, .17))) : -.5; }
  sx += (mx - sx) * .05; sy += (my - sy) * .05;
  const breathe = rm ? 0 : 1;
  P.x += sx * 1.2 + Math.sin(t * .35) * .18 * breathe; P.y += -sy * .7 + Math.sin(t * .5) * .08 * breathe;
  cam.position.copy(P); cam.lookAt(L); cam.rotateZ(rollAt(p));
  key.position.set(P.x - 6, 9, P.z + 4); key.target.position.copy(L);
  rim.position.set(L.x + 4, L.y + 1.5, L.z - 2.5);
  mood(p);

  // 0 crt
  screenMat.uniforms.t.value = t; screenMat.uniforms.on.value = Math.min(1, t * .8);
  crt.rotation.y = Math.sin(t * .4) * .12 + sx * .3; crt.position.y = 1.9 + Math.sin(t * 1.1) * .06;
  led.material.color.setHSL(.02, 1, .45 + Math.sin(t * 4) * .1);

  // 1 sketch
  const ps = seg(p, .2, .4);
  ink.geometry.setDrawRange(0, Math.floor(inkCount * smooth(ps)) - (Math.floor(inkCount * smooth(ps)) % 3));
  const tip = scurve.getPoint(Math.max(.001, smooth(ps)));
  pencil.position.copy(tip).add(tmp.set(0, .25, 0)); pencil.rotation.z = -.5 + Math.sin(t * 6) * .05; pencil.rotation.x = .25;
  sheets.forEach((s, i) => { s.position.y += Math.sin(t * .8 + s.userData.r) * .002; s.rotation.z += .0006 * (i % 2 ? 1 : -1); });

  // 2 design
  const pd = smooth(seg(p, .4, .56));
  cards.forEach((c, i) => {
    const k = smooth(clamp(pd * 1.6 - i * .05, 0, 1));
    c.position.lerpVectors(c.userData.from, c.userData.to, k);
    c.position.y += Math.sin(t + i) * .05 * (1 - k * .7);
    c.rotation.set(c.userData.rf.x * (1 - k), c.userData.rf.y * (1 - k), c.userData.rf.z * (1 - k));
  });
  sw.forEach((s, i) => { const a = s.userData.a + t * .6; s.position.set(Math.cos(a) * 4.6, 2.2 + Math.sin(a * 2) * .6, Math.sin(a) * 2.4 - 1); });

  // 3 code
  if (p > .5 && p < .82) {
    for (let i = 0; i < barN; i++) { const b = bd[i]; const y = ((b.y + t * b.s) % 9) - .5; m4.makeScale(b.w, 1, 1).setPosition(b.x, y, b.z); bars.setMatrixAt(i, m4); }
    bars.instanceMatrix.needsUpdate = true;
  }
  brk.rotation.y = Math.sin(t * .7) * .5; brk.position.y = 3 + Math.sin(t * 1.3) * .15;

  // 4 ai
  if (p > .66 && p < .96) {
    const pos = coreG.attributes.position.array;
    for (let i = 0; i < pos.length; i += 3) { const x = coreBase[i], y = coreBase[i + 1], z = coreBase[i + 2]; const n = 1 + .12 * Math.sin(x * 2.1 + t * 1.6) * Math.sin(y * 2.3 + t * 1.2) * Math.sin(z * 1.9 + t); pos[i] = x * n; pos[i + 1] = y * n; pos[i + 2] = z * n; }
    coreG.attributes.position.needsUpdate = true; coreG.computeVertexNormals();
    for (let i = 0; i < swarmN; i++) { const d = sd[i], a = d.a + t * d.s; sp[i * 3] = Math.cos(a) * d.r; sp[i * 3 + 1] = d.b + Math.sin(a * 1.7) * .4; sp[i * 3 + 2] = Math.sin(a) * d.r; }
    sg.attributes.position.needsUpdate = true;
  }
  core.rotation.y = t * .2; core.material.emissiveIntensity = .6 + Math.sin(t * 2) * .25;

  // 5 ship
  const pS = smooth(seg(p, .9, 1));
  phones.forEach((g, i) => { const a = g.userData.a; g.position.set(Math.sin(a) * 5.6 + 1.6, lerp(-3, 2.4, smooth(clamp(pS * 1.5 - i * .1, 0, 1))) + Math.sin(t + i) * .08, -Math.cos(a) * 5.2 + 5.2); g.rotation.y = -a + Math.sin(t * .6 + i) * .08; });

  playSprites(p > .85);
  sprites.forEach((s, i) => { s.m.quaternion.copy(cam.quaternion); s.m.position.y = s.base + (i ? Math.abs(Math.sin(t * 2 + i)) * .04 : 0); });
  dust.rotation.y = t * .01;
  comp.render();
}
frame();
