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
scene.fog = new THREE.Fog(0x0b0a09, 48, 120);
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

/* ---------- shaded cutaway: two section faces + top, procedural strata ---------- */
const H = 50, R = 14;
const U = {
  uTime: { value: 0 }, uTip: { value: 0.5 },
  uFogC: { value: new THREE.Color(0x0b0a09) }, uFogN: { value: 48 }, uFogF: { value: 120 },
  uKey: { value: new THREE.Vector3(0.55, 0.55, 0.62).normalize() },
};
const NOISE = `
  float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p*=2.03;a*=.5;}return s;}
  float cell(vec3 p){vec3 i=floor(p),f=fract(p);float d=1.;
    for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=vec3(h3(i+g),h3(i+g+13.1),h3(i+g+27.7));d=min(d,length(g+o-f));}
    return d;}
`;
const LAY = S.map((s, i) => `if(yy>${s.bot.toFixed(1)}){c=vec3(${s.c.map(v => v.toFixed(3)).join(',')});L=${i}.;}`).join('else ');
const vert = `
  varying vec3 vW; varying vec3 vN; varying float vD;
  void main(){ vec4 w = modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vec4 mv = viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`;
const frag = `
  uniform float uTime,uTip,uFogN,uFogF; uniform vec3 uFogC,uKey; varying vec3 vW; varying vec3 vN; varying float vD;
  ${NOISE}
  vec3 strata(vec3 p, out float L){
    float u = p.x + p.z;
    float yy = p.y + (fbm(vec3(u*.12,3.1,0.))-.5)*2.2 + (n3(vec3(u*.7,7.7,1.))-.5)*.35;
    vec3 c = vec3(.27,.26,.25); L = ${S.length - 1}.;
    ${LAY}
    return c;
  }
  void main(){
    vec3 p = vW;
    float r = length(p.xz);
    // drilled hole through the section faces
    if (p.y > uTip && r < .95 && abs(vN.y) < .5) discard;
    float L; vec3 c = strata(p, L);
    vec3 q = p * vec3(1.,1.,1.);
    float g1 = fbm(q*3.2), g2 = fbm(q*14.), g3 = n3(q*48.);
    c *= .72 + g1*.42 + (g2-.5)*.32 + (g3-.5)*.14;
    // laminations in clay / limestone bedding
    if (L==1.) c *= .9 + .1*sin(p.y*22. + g1*6.);
    if (L==4. || L==5.) { c *= .88 + .12*smoothstep(.0,.08,abs(fract(p.y*.55+g1*.4)-.5)); }
    // pebbles & stones
    float cl = cell(q*vec3(2.4,3.4,2.4));
    float peb = smoothstep(.22,.12,cl) * step(.55, h3(floor(q*vec3(2.4,3.4,2.4))));
    if (L==0. || L==2.) c = mix(c, c*1.45+.04, peb*.8);
    if (L==4.) c = mix(c, c*.7, peb*.5);
    // groundwater: wet, darker, moving sheen
    if (L==3.) { float w = fbm(vec3(p.x*.6 - uTime*.25, p.y*1.4, p.z*.6 + uTime*.18));
      c = mix(c*.75, vec3(.36,.56,.72), smoothstep(.45,.85,w)*.55); c += vec3(.15,.25,.35)*pow(max(0.,sin(p.y*3.+uTime*1.3+g1*8.)),24.)*.4; }
    // top surface: compacted fill, slightly lighter, with tyre-worn tone
    if (vN.y > .5) { c = vec3(.21,.18,.15) * (.7 + g1*.6 + (g2-.5)*.3); float gx = abs(fract(p.x*.25)-.5), gz = abs(fract(p.z*.25)-.5); c *= .93 + .07*smoothstep(.0,.02,min(gx,gz)); }
    // lighting
    float dif = max(dot(normalize(vN), uKey), 0.);
    vec3 col = c * (.38 + .9*dif);
    // ambient occlusion near the cut corner & bit glow
    float tipd = length(vec3(p.x, p.y-uTip, p.z));
    col += vec3(1.,.48,.16) * .35 * exp(-tipd*1.1);
    col *= .82 + .18*smoothstep(0., 2.5, r);
    float f = smoothstep(uFogN, uFogF, vD);
    gl_FragColor = vec4(mix(col, uFogC, f), 1.);
    #include <colorspace_fragment>
  }`;
const emat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide });
// face A: plane x=0, spanning z 0..R ; face B: plane z=0, spanning x 0..R
const fa = new THREE.Mesh(new THREE.PlaneGeometry(R, H, 1, 1), emat); fa.rotation.y = -Math.PI / 2; fa.position.set(0, -H / 2, R / 2); scene.add(fa);
const fb = new THREE.Mesh(new THREE.PlaneGeometry(R, H, 1, 1), emat); fb.position.set(R / 2, -H / 2, 0); scene.add(fb);
// top: L-shaped surface (three quadrants)
[[-R / 2, -R / 2], [R / 2, -R / 2], [-R / 2, R / 2]].forEach(([x, z]) => { const t = new THREE.Mesh(new THREE.PlaneGeometry(R, R), emat); t.rotation.x = -Math.PI / 2; t.position.set(x, 0, z); scene.add(t); });
// bore wall: quarter cylinder exposing the drilled hole
const boreGeo = new THREE.CylinderGeometry(.95, .95, 1, 32, 1, true, 0, Math.PI / 2);
const bore = new THREE.Mesh(boreGeo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: vert, fragmentShader: frag.replace('if (p.y > uTip && r < .95 && abs(vN.y) < .5) discard;', ''), side: THREE.BackSide }));
scene.add(bore);


/* completed pile heads on the site surface: a grid of concrete caps */
{
  const capG = new THREE.CylinderGeometry(.42, .42, .22, 20);
  const capM = new THREE.MeshStandardMaterial({ color: 0x8f8a82, roughness: .85, metalness: 0 });
  const pos = [];
  for (let x = -12; x <= 12; x += 4) for (let z = -12; z <= 12; z += 4) { if (x > -1 && z > -1) continue; if (Math.abs(x) < 2 && Math.abs(z) < 2) continue; pos.push([x, z]); }
  const inst = new THREE.InstancedMesh(capG, capM, pos.length); const m = new THREE.Matrix4();
  pos.forEach(([x, z], i) => { m.makeTranslation(x, .11, z); inst.setMatrixAt(i, m); }); scene.add(inst);
  // rebar stubs
  const rb = new THREE.InstancedMesh(new THREE.CylinderGeometry(.025, .025, .7, 5), new THREE.MeshStandardMaterial({ color: 0x5a3a26, roughness: .6, metalness: .5 }), pos.length * 6);
  let k = 0; pos.forEach(([x, z]) => { for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2; m.makeTranslation(x + Math.cos(a) * .3, .55, z + Math.sin(a) * .3); rb.setMatrixAt(k++, m); } }); scene.add(rb);
}

/* spoil particles thrown off the bit */
const SN = MOB ? 500 : 1200, sp = new Float32Array(SN * 3), sa = new Float32Array(SN);
for (let i = 0; i < SN; i++) { const a = Math.random() * Math.PI / 2, rr = .9 + Math.random() * 1.4; sp[i * 3] = Math.cos(a) * rr; sp[i * 3 + 1] = Math.random() * 2.2; sp[i * 3 + 2] = Math.sin(a) * rr; sa[i] = Math.random(); }
const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sgeo.setAttribute('seed', new THREE.BufferAttribute(sa, 1));
const spoil = new THREE.Points(sgeo, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
  vertexShader: `attribute float seed; uniform float uTime,uTip; varying float vA; void main(){ vec3 p=position; float t=fract(uTime*.35+seed); p.y=uTip+p.y*t; p.xz*=1.+t*.3; vA=(1.-t)*.8; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(2.+seed*3.)*(30./-mv.z); }`,
  fragmentShader: `varying float vA; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25) discard; gl_FragColor=vec4(.78,.6,.42,vA); }` }));
scene.add(spoil);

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

const rnd = Math.random;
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
  bore.scale.y = Math.max(.01, -tip); bore.position.y = tip / 2;
  auger.position.y = tip; auger.rotation.y = RM ? 0 : -t * 2.4;
  rim.position.set(1.6, tip + 0.4, 1.6);
  // orbit: wide establishing shot at the surface, closing in as we descend
  const ang = THREE.MathUtils.lerp(0.95, 0.42, Math.min(1, k * 1.6)) + Math.sin(t * 0.15) * 0.03;
  const rad = THREE.MathUtils.lerp(MOB ? 62 : 46, MOB ? 26 : 22, Math.min(1, k * 2.2)) + (1 - ei) * 12;
  const lift = THREE.MathUtils.lerp(MOB ? 24 : 18, 3.4, Math.min(1, k * 2.6));
  cam.position.set(Math.sin(ang) * rad, -d + lift + (1 - ei) * 6, Math.cos(ang) * rad);
  look.set(MOB ? 0 : 3, -d - (d < 1 ? 5 : 1.5), MOB ? 0 : 3); cam.lookAt(look);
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
