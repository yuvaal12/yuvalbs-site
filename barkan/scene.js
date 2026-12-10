// Barkan · geological cutaway, drilled live by scroll
import * as THREE from 'three';

const cv = document.getElementById('earth');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = matchMedia('(max-width: 760px)').matches;
const BK = (window.BK = window.BK || { depth: 0 });

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('no3d'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.6 : 1.75));
renderer.setClearColor(0x0b0a09, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0b0a09, 26, 70);
const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 200);

/* ---------- strata (metres, y down is negative) ---------- */
const S = [
  { top: 0,   bot: -1.6, c: [0.34, 0.27, 0.21], name: 'מילוי ואדמה עליונה' },
  { top: -1.6, bot: -7,  c: [0.48, 0.25, 0.15], name: 'חרסית' },
  { top: -7,  bot: -12,  c: [0.66, 0.52, 0.33], name: 'כורכר וחול' },
  { top: -12, bot: -17,  c: [0.30, 0.42, 0.50], name: 'מי תהום', water: 1 },
  { top: -17, bot: -31,  c: [0.55, 0.54, 0.50], name: 'אבן גיר' },
  { top: -31, bot: -50,  c: [0.27, 0.26, 0.25], name: 'סלע אם' },
];
BK.strata = S;
const layerAt = y => { for (let i = 0; i < S.length; i++) if (y > S[i].bot) return i; return S.length - 1; };

/* ---------- point-cloud cutaway (quadrant x>0,z>0 removed) ---------- */
const H = 50, R = 14, N = MOB ? 70000 : 150000;
const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), aux = new Float32Array(N * 2);
const rnd = Math.random;
// cheap value noise for banding
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
for (let i = 0; i < N; i++) {
  let x, y, z;
  const f = rnd();
  if (f < 0.4) { x = -rnd() * 0.5; z = rnd() * R; y = -rnd() * H; }          // face x=0 (z>0)
  else if (f < 0.8) { z = -rnd() * 0.5; x = rnd() * R; y = -rnd() * H; }     // face z=0 (x>0)
  else { // top surface, minus the removed quadrant
    do { x = (rnd() * 2 - 1) * R; z = (rnd() * 2 - 1) * R; } while (x > 0 && z > 0);
    y = -rnd() * 0.35;
  }
  // wavy boundaries: perturb y used for colouring along the face
  const u = x + z;
  const yy = y + (vnoise(u * 0.18, 3.1) - 0.5) * 1.6 + (vnoise(u * 0.6, 7.7) - 0.5) * 0.35;
  const L = layerAt(yy), s = S[L];
  const g = 0.78 + rnd() * 0.42 + (vnoise(u * 1.4, y * 1.4) - 0.5) * 0.35; // grain
  // pebbles / lenses
  const peb = rnd() < 0.035 ? 1.35 : 1;
  col[i * 3] = s.c[0] * g * peb; col[i * 3 + 1] = s.c[1] * g * peb; col[i * 3 + 2] = s.c[2] * g * peb;
  pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
  aux[i * 2] = s.water ? 1 : 0; aux[i * 2 + 1] = rnd();
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
geo.setAttribute('aux', new THREE.BufferAttribute(aux, 2));

const U = {
  uTime: { value: 0 }, uTip: { value: 0.5 }, uScale: { value: 1 }, uSize: { value: MOB ? 0.2 : 0.15 },
  uFogC: { value: new THREE.Color(0x0b0a09) }, uFogN: { value: 26 }, uFogF: { value: 70 },
};
const pmat = new THREE.ShaderMaterial({
  uniforms: U, vertexColors: true, transparent: false,
  vertexShader: `
    attribute vec2 aux; uniform float uTime,uTip,uScale,uSize; varying vec3 vC; varying float vD,vK;
    void main(){
      vec3 p = position; vec3 c = color;
      float r = length(p.xz);
      // drilled hole: material removed above the tip
      if (p.y > uTip && r < 0.95) { gl_Position = vec4(2.,2.,2.,1.); gl_PointSize = 0.; return; }
      // spoil kicked out around the bit
      float near = smoothstep(2.6, 0.9, r) * smoothstep(2.2, 0.0, abs(p.y - uTip));
      p.xz += normalize(p.xz + 1e-4) * near * (0.18 + 0.12 * sin(uTime * 22. + aux.y * 40.));
      p.y += near * 0.08 * sin(uTime * 17. + aux.y * 31.);
      c *= 1. + near * 0.6;
      // groundwater shimmer
      if (aux.x > .5) { float w = .5 + .5 * sin(uTime * 1.6 + p.z * .9 - p.x * .7 + aux.y * 6.28); c = mix(c, c * vec3(1.15,1.45,1.8), w * w * .55); }
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = uSize * uScale / -mv.z * (.85 + aux.y * .45);
      vC = c; vD = -mv.z; vK = near;
    }`,
  fragmentShader: `
    uniform vec3 uFogC; uniform float uFogN,uFogF; varying vec3 vC; varying float vD,vK;
    void main(){
      vec2 q = gl_PointCoord - .5; float d = dot(q,q); if (d > .25) discard;
      vec3 c = vC * (1. - d * 1.2);
      c += vec3(.95,.45,.15) * vK * .25;
      float f = smoothstep(uFogN, uFogF, vD);
      gl_FragColor = vec4(mix(c, uFogC, f), 1.);
      #include <colorspace_fragment>
    }`,
});
const cloud = new THREE.Points(geo, pmat);
scene.add(cloud);

/* ---------- strata boundary lines + depth ticks on the cut faces ---------- */
const lp = [];
S.slice(1).forEach(s => { lp.push(0.02, s.top, 0, 0.02, s.top, R, 0, s.top, 0.02, R, s.top, 0.02); });
for (let d = 1; d <= H; d++) { const k = d % 5 === 0 ? 0.9 : 0.35; lp.push(0.02, -d, R, 0.02, -d, R - k); lp.push(R, -d, 0.02, R - k, -d, 0.02); }
lp.push(0.02, 0, R, 0.02, -H, R, R, 0, 0.02, R, -H, 0.02);
const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
scene.add(new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ color: 0xede7df, transparent: true, opacity: 0.22, fog: true })));

/* ---------- auger (kelly bar + continuous flight) ---------- */
const auger = new THREE.Group();
const steel = new THREE.MeshStandardMaterial({ color: 0x3a3936, metalness: 0.85, roughness: 0.32 });
const worn = new THREE.MeshStandardMaterial({ color: 0x8c8780, metalness: 0.9, roughness: 0.22 });
const paint = new THREE.MeshStandardMaterial({ color: 0xf26a1b, metalness: 0.3, roughness: 0.45 });
const LEN = 64;
const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, LEN, 24), steel); core.position.y = LEN / 2; auger.add(core);
class Helix extends THREE.Curve { constructor(t, p, r) { super(); this.t = t; this.p = p; this.r = r; }
  getPoint(u, o = new THREE.Vector3()) { const a = u * this.t * Math.PI * 2; return o.set(Math.cos(a) * this.r, u * this.t * this.p, Math.sin(a) * this.r); } }
const turns = 40, pitch = 0.95;
const flight = new THREE.Mesh(new THREE.TubeGeometry(new Helix(turns, pitch, 0.5), turns * 48, 0.11, 6, false), worn);
flight.scale.set(1, 1, 1); auger.add(flight);
const flight2 = new THREE.Mesh(new THREE.TubeGeometry(new Helix(turns, pitch, 0.34), turns * 48, 0.16, 6, false), steel); auger.add(flight2);
const bit = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 24), worn); bit.rotation.x = Math.PI; bit.position.y = -0.45; auger.add(bit);
const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.4, 24), paint); collar.position.y = turns * pitch + 0.7; auger.add(collar);
scene.add(auger);

scene.add(new THREE.HemisphereLight(0xcfd6e0, 0x2a1d14, 0.55));
const key = new THREE.DirectionalLight(0xffe2c4, 2.4); key.position.set(18, 14, 22); scene.add(key);
const rim = new THREE.PointLight(0xf26a1b, 40, 14, 1.6); scene.add(rim);

/* ---------- dust above ground ---------- */
const DN = MOB ? 500 : 1400, dp = new Float32Array(DN * 3);
for (let i = 0; i < DN; i++) { dp[i * 3] = (rnd() * 2 - 1) * 30; dp[i * 3 + 1] = rnd() * 22; dp[i * 3 + 2] = (rnd() * 2 - 1) * 30; }
const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ color: 0xd9c7b0, size: 0.05, transparent: true, opacity: 0.45, depthWrite: false }));
scene.add(dust);

/* ---------- HTML depth labels pinned to the face ---------- */
const lab = document.getElementById('labels');
const marks = [5, 10, 15, 20, 25, 30, 35, 40, 45].map(d => { const el = document.createElement('span'); el.className = 'tick'; el.textContent = `−${d} מ׳`; lab.appendChild(el); return { d, el, v: new THREE.Vector3(0.05, -d, R + 0.4) }; });
const names = S.map(s => { const el = document.createElement('span'); el.className = 'sname'; el.textContent = s.name; lab.appendChild(el); return { el, v: new THREE.Vector3(R * 0.62, (s.top + s.bot) / 2, 0.1) }; });

/* ---------- camera rig ---------- */
let W = 0, Hh = 0;
function size() {
  W = innerWidth; Hh = innerHeight;
  renderer.setSize(W, Hh, false); cam.aspect = W / Hh;
  // push the subject to the left on desktop so the RTL text column stays clear
  if (!MOB) cam.setViewOffset(W, Hh, W * 0.16, 0, W, Hh); else cam.clearViewOffset();
  cam.updateProjectionMatrix();
  U.uScale.value = Hh / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) * renderer.getPixelRatio();
}
addEventListener('resize', size); size();

let d = 0, t0 = performance.now(), vis = true, intro = RM ? 1 : 0;
document.addEventListener('visibilitychange', () => { vis = !document.hidden; if (vis) requestAnimationFrame(loop); });
const tmp = new THREE.Vector3(), look = new THREE.Vector3();

function loop(now) {
  if (!vis) return;
  const t = (now - t0) / 1000;
  intro = Math.min(1, intro + 0.008);
  const ei = 1 - Math.pow(1 - intro, 3);
  d += (BK.depth - d) * (RM ? 1 : 0.06);
  const k = Math.min(1, d / 44);
  // tip leads the camera a little
  const tip = -Math.max(0.2, d + 1.2);
  U.uTime.value = t; U.uTip.value = tip;
  auger.position.y = tip; auger.rotation.y = RM ? 0 : -t * 2.4;
  rim.position.set(1.6, tip + 0.4, 1.6);
  // orbit: wide establishing shot at the surface, closing in as we descend
  const ang = THREE.MathUtils.lerp(0.95, 0.42, Math.min(1, k * 1.6)) + Math.sin(t * 0.15) * 0.03;
  const rad = THREE.MathUtils.lerp(MOB ? 40 : 34, MOB ? 24 : 19, Math.min(1, k * 2.2)) + (1 - ei) * 10;
  const lift = THREE.MathUtils.lerp(13, 3.2, Math.min(1, k * 2.6));
  cam.position.set(Math.sin(ang) * rad, -d + lift + (1 - ei) * 6, Math.cos(ang) * rad);
  look.set(0, -d - 1.5, 0); cam.lookAt(look);
  dust.position.y = -t * 0.08 % 1; dust.material.opacity = 0.45 * Math.max(0, 1 - d / 6);
  renderer.render(scene, cam);
  // labels
  const vis2 = (el, v, a) => { tmp.copy(v).project(cam); const on = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
    el.style.opacity = on ? a : 0; if (on) el.style.transform = `translate3d(${((tmp.x + 1) / 2 * W).toFixed(1)}px,${((1 - tmp.y) / 2 * Hh).toFixed(1)}px,0)`; };
  marks.forEach(m => vis2(m.el, m.v, Math.max(0, 1 - Math.abs(m.d - d) / 14) * 0.9));
  names.forEach(n => vis2(n.el, n.v, Math.max(0, 1 - Math.abs(-n.v.y - d) / 7)));
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
document.documentElement.classList.add('has3d');
