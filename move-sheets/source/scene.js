// Camera Z filter - move sheet scene. Original scene, character and props.
import * as THREE from './node_modules/three/build/three.module.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rad = d => d * Math.PI / 180;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const sine = u => 0.5 - 0.5 * Math.cos(Math.PI * clamp(u));
const tailE = u => 1 - Math.pow(1 - Math.pow(clamp(u), 1.2), 3);      // fast attack, long soft tail
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const vlerp = (a, b, u) => a.clone().lerp(b, u);

// ---------- renderer ----------
const glc = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const out = document.createElement('canvas'), octx = out.getContext('2d');
const tmp = document.createElement('canvas'), tctx = tmp.getContext('2d');
const tmp2 = document.createElement('canvas'), t2ctx = tmp2.getContext('2d');
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(75, 1, 0.02, 200);

const SKY_A = new THREE.Color(0xa9d3f0), SKY_B = new THREE.Color(0xf6b987), SKY_C = new THREE.Color(0x20262e);
scene.fog = new THREE.Fog(SKY_A.getHex(), 14, 55);
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a7f72, 1.25); hemi.layers.enableAll(); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2dd, 2.3); sun.position.set(3.5, 7, 5); sun.castShadow = true; sun.layers.enableAll();
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 30 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun); scene.add(sun.target);

const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.82, metalness: 0.0 }, o));
function mesh(geo, m, p, parent, shadow = true) {
  const x = new THREE.Mesh(geo, m); if (p) x.position.copy(p);
  x.castShadow = shadow; x.receiveShadow = true; (parent || scene).add(x); return x;
}
const box = (w, h, d, m, p, parent) => mesh(new THREE.BoxGeometry(w, h, d), m, p, parent);
function checker(c1, c2, n = 8) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? c1 : c2; x.fillRect(i * s, j * s, s, s); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- world A: courtyard workshop ----------
const worldA = new THREE.Group(); scene.add(worldA);
{
  const ft = checker('#d9c7a8', '#c4ad88', 2); ft.repeat.set(20, 20);
  const floor = mesh(new THREE.PlaneGeometry(40, 40), mat(0xffffff, { map: ft }), V(0, 0, 0), worldA, false); floor.rotation.x = -Math.PI / 2;
  const grass = mesh(new THREE.PlaneGeometry(60, 30), mat(0x8fbf6a), V(0, 0.004, -19.1), worldA, false); grass.rotation.x = -Math.PI / 2;
  const wm = mat(0x5b82ad), wm2 = mat(0x4f7299);
  box(5.5, 3.2, 0.2, wm, V(-0.75, 1.6, -4), worldA);            // back wall, left of the door (x -3.5 .. 2.0)
  box(5.0, 3.2, 0.2, wm, V(5.7, 1.6, -4), worldA);              // right of the door (x 3.2 .. 8.2)
  box(1.2, 1.0, 0.2, wm, V(2.6, 2.7, -4), worldA);              // above the door
  box(0.2, 3.2, 10.2, wm2, V(-3.6, 1.6, 1.0), worldA);          // left side wall
  box(0.1, 2.25, 0.26, mat(0x2f4664), V(1.97, 1.125, -4), worldA); box(0.1, 2.25, 0.26, mat(0x2f4664), V(3.23, 1.125, -4), worldA);
  box(1.36, 0.1, 0.26, mat(0x2f4664), V(2.6, 2.25, -4), worldA); // door frame
  // trees and a hut outside
  for (const [x, z, s] of [[1.2, -9, 1], [5.2, -8.2, 1.3], [3.1, -12, 1.5], [-2, -10, 1.2], [8, -11, 1.4]]) {
    mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 1.2 * s, 8), mat(0x6b4a2e), V(x, 0.6 * s, z), worldA);
    mesh(new THREE.ConeGeometry(0.9 * s, 2.4 * s, 10), mat(0x3f8a4b), V(x, 2.2 * s, z), worldA);
  }
  // crates, barrel, bookcase, plant, lamp
  box(0.7, 0.6, 0.7, mat(0xb9864b), V(2.5, 0.3, -1.2), worldA); box(0.55, 0.5, 0.55, mat(0xa87540), V(2.45, 0.85, -1.25), worldA);
  box(0.6, 0.5, 0.6, mat(0xc39355), V(3.3, 0.25, -0.6), worldA);
  mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 16), mat(0x7a5a3a), V(3.4, 0.4, 1.2), worldA);
  const bc = new THREE.Group(); bc.position.set(-1.35, 0, -0.75); worldA.add(bc);
  const bm = mat(0x8a6240);
  box(0.05, 1.9, 0.32, bm, V(-0.5, 0.95, 0), bc); box(0.05, 1.9, 0.32, bm, V(0.5, 0.95, 0), bc);
  for (const y of [0.35, 0.9, 1.45, 1.88]) box(1.0, 0.04, 0.32, bm, V(0, y, 0), bc);
  box(0.12, 0.3, 0.2, mat(0x3d6fb5), V(-0.3, 0.52, 0), bc); box(0.1, 0.34, 0.2, mat(0xd9a441), V(-0.17, 0.54, 0), bc); box(0.14, 0.26, 0.2, mat(0x7a3f8f), V(0.25, 1.05, 0), bc);
  const plant = new THREE.Group(); plant.position.set(-3.0, 0, 2.2); worldA.add(plant);
  mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.4, 12), mat(0xb5562f), V(0, 0.2, 0), plant);
  mesh(new THREE.IcosahedronGeometry(0.42, 1), mat(0x4c9a57), V(0, 0.8, 0), plant); mesh(new THREE.IcosahedronGeometry(0.28, 1), mat(0x5aad63), V(0.2, 1.15, 0.1), plant);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8), mat(0x2c2f36), V(-3.1, 0.85, -2.7), worldA);
  mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 16), mat(0x2c2f36), V(-3.1, 0.015, -2.7), worldA);
  mesh(new THREE.ConeGeometry(0.24, 0.26, 16, 1, true), mat(0xe8c14a, { side: THREE.DoubleSide }), V(-3.1, 1.75, -2.7), worldA);
  box(0.6, 1.25, 11, mat(0x4f9a52), V(5.4, 0.625, 1.5), worldA);
  for (const [x, z, s] of [[7, -1, 1.3], [7.5, 3, 1.5], [6.8, 6, 1.2]]) { mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 1.2 * s, 8), mat(0x6b4a2e), V(x, 0.6 * s, z), worldA); mesh(new THREE.ConeGeometry(0.9 * s, 2.4 * s, 10), mat(0x3f8a4b), V(x, 2.2 * s, z), worldA); }
}
// table (shared prop of world A)
const table = new THREE.Group(); worldA.add(table);
{
  const tm = mat(0x9a6b3f), tl = mat(0x7d5530);
  box(1.5, 0.06, 0.85, tm, V(0, 0.77, 0), table);
  for (const [x, z] of [[-0.68, -0.36], [0.68, -0.36], [-0.68, 0.36], [0.68, 0.36]]) box(0.07, 0.74, 0.07, tl, V(x, 0.37, z), table);
}

// ---------- world B: garden ----------
const worldB = new THREE.Group(); scene.add(worldB);
{
  const gt = checker('#79b85a', '#6fae52', 2); gt.repeat.set(24, 24);
  const g = mesh(new THREE.PlaneGeometry(80, 80), mat(0xffffff, { map: gt }), V(0, 0, 0), worldB, false); g.rotation.x = -Math.PI / 2;
  const st = mat(0xb9b4aa);
  box(1.5, 0.1, 0.6, st, V(0, 0.75, 0), worldB); box(0.14, 0.7, 0.5, st, V(-0.55, 0.35, 0), worldB); box(0.14, 0.7, 0.5, st, V(0.55, 0.35, 0), worldB);
  for (const [x, z, s] of [[-2.6, -2.5, 1.2], [2.8, -3, 1.5], [0.4, -6, 1.8], [-5, -5, 1.6], [5.5, -6.5, 1.4], [-3.2, 2.4, 1.1], [4.2, 1.5, 1.3], [-6.5, 0, 1.7], [7, -1, 1.5]]) {
    mesh(new THREE.CylinderGeometry(0.1 * s, 0.14 * s, 1.0 * s, 8), mat(0x5c3f28), V(x, 0.5 * s, z), worldB);
    mesh(new THREE.ConeGeometry(0.8 * s, 2.2 * s, 10), mat(0x2f7d4f), V(x, 1.9 * s, z), worldB);
  }
  for (const [x, z, r, c] of [[-18, -30, 12, 0x5c9a55], [10, -34, 15, 0x4f8c50], [30, -26, 10, 0x66a65b]]) { const h = mesh(new THREE.SphereGeometry(r, 20, 12), mat(c), V(x, -r * 0.45, z), worldB, false); h.scale.y = 0.6; }
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1.6 + (i % 7) * 0.55; mesh(new THREE.SphereGeometry(0.06, 8, 6), mat([0xff6b6b, 0xffd166, 0xffffff, 0xc77dff][i % 4]), V(Math.cos(a) * r, 0.06, Math.sin(a) * r * 0.8 + 0.4), worldB, false); }
  mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.2, 8), mat(0x2c2f36), V(1.7, 1.1, -0.9), worldB); mesh(new THREE.SphereGeometry(0.14, 12, 10), mat(0xfff1b8, { emissive: 0xffd36b, emissiveIntensity: 0.8 }), V(1.7, 2.3, -0.9), worldB);
}

// ---------- world C: desk with drawings (for /MatchGraphic) ----------
const worldC = new THREE.Group(); scene.add(worldC);
const PAPER = V(100, 0.012, 0), PAPER_H = 0.30;
let paperTex, paperMesh;
{
  const d = mesh(new THREE.PlaneGeometry(4, 3), mat(0x6e4a2c), V(100, 0, 0), worldC, false); d.rotation.x = -Math.PI / 2;
  const pc = document.createElement('canvas'); pc.width = 1000; pc.height = 840;
  paperTex = new THREE.CanvasTexture(pc); paperTex.colorSpace = THREE.SRGBColorSpace; paperTex.anisotropy = 8;
  paperMesh = mesh(new THREE.PlaneGeometry(PAPER_H * 1000 / 840, PAPER_H), new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.95 }), PAPER.clone(), worldC, false);
  paperMesh.rotation.x = -Math.PI / 2;
  for (const [x, z, r] of [[-0.42, 0.1, 0.25], [0.40, -0.16, -0.3], [0.1, 0.42, 0.12]]) { const p = mesh(new THREE.PlaneGeometry(0.3, 0.38), mat(0xf3efe4), V(100 + x, 0.006, z), worldC, false); p.rotation.x = -Math.PI / 2; p.rotation.z = r; }
  const pen = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), mat(0xf0b429), V(100.26, 0.02, 0.2), worldC); pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.5;
  mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.1, 16), mat(0x3d6fb5), V(99.62, 0.05, -0.32), worldC);
  mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 16), mat(0x2c2f36), V(100.5, 0.015, -0.42), worldC); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 8), mat(0x2c2f36), V(100.5, 0.24, -0.42), worldC);
}

// ---------- hero prop: a red music box with a gold key ----------
const mbox = new THREE.Group(); scene.add(mbox);
const BOX_HOME = V(0.15, 0.8, 0.05);
const gold = mat(0xe2b23a, { metalness: 0.55, roughness: 0.35 });
const keyMat = mat(0xe2b23a, { metalness: 0.55, roughness: 0.35 });
let keyGroup, irisGroup, gearGroup, emblem;
{
  box(0.26, 0.16, 0.18, mat(0xc8362e), V(0, 0.08, 0), mbox);
  box(0.275, 0.026, 0.195, mat(0x8f1f1b), V(0, 0.173, 0), mbox);
  box(0.262, 0.022, 0.182, mat(0xf0c75e), V(0, 0.045, 0), mbox);
  for (const [x, z] of [[-0.11, -0.07], [0.11, -0.07], [-0.11, 0.07], [0.11, 0.07]]) mesh(new THREE.SphereGeometry(0.014, 8, 6), gold, V(x, 0.004, z), mbox);
  emblem = mesh(new THREE.CircleGeometry(0.04, 24), mat(0xf6e7c1), V(0, 0.095, 0.0905), mbox, false);
  { const top = mesh(new THREE.RingGeometry(0.03, 0.045, 24), mat(0xf0c75e), V(0, 0.1865, 0), mbox, false); top.rotation.x = -Math.PI / 2; }
  keyGroup = new THREE.Group(); keyGroup.position.set(0.13, 0.09, 0); mbox.add(keyGroup);
  const sh = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 10), keyMat, V(0.025, 0, 0), keyGroup); sh.rotation.z = Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 20), keyMat, V(0.07, 0, 0), keyGroup);
  // x-ray cutaway on the front face
  irisGroup = new THREE.Group(); irisGroup.position.set(0, 0.09, 0.0915); mbox.add(irisGroup);
  mesh(new THREE.CircleGeometry(0.062, 40), new THREE.MeshBasicMaterial({ color: 0x0b1118 }), V(0, 0, 0), irisGroup, false);
  mesh(new THREE.RingGeometry(0.062, 0.071, 40), new THREE.MeshBasicMaterial({ color: 0x39c6f0 }), V(0, 0, 0.0005), irisGroup, false);
  gearGroup = new THREE.Group(); gearGroup.position.set(0, 0, 0.001); irisGroup.add(gearGroup);
  const gm = new THREE.MeshBasicMaterial({ color: 0x9aa7b5 }); gearGroup.userData.mat = gm;
  mesh(new THREE.CircleGeometry(0.034, 24), gm, V(0, 0, 0), gearGroup, false);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const tth = mesh(new THREE.PlaneGeometry(0.014, 0.018), gm, V(Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0), gearGroup, false); tth.rotation.z = a - Math.PI / 2; }
  mesh(new THREE.CircleGeometry(0.01, 12), new THREE.MeshBasicMaterial({ color: 0x0b1118 }), V(0, 0, 0.0004), gearGroup, false);
}
// glass dome for /PropDropIn
const dome = new THREE.Group(); scene.add(dome);
mesh(new THREE.SphereGeometry(0.24, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.3, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }), V(0, 0, 0), dome, false);
{ const r = mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 32), mat(0x2c2f36), V(0, 0.008, 0), dome); r.rotation.x = Math.PI / 2; mesh(new THREE.SphereGeometry(0.025, 10, 8), mat(0x2c2f36), V(0, 0.25, 0), dome); }
// a carrying hand for /ObjectRide
const carrier = new THREE.Group(); scene.add(carrier);
{ const skin = mat(0xe3a87a); mesh(new THREE.SphereGeometry(0.07, 14, 10), skin, V(-0.16, 0.085, 0.06), carrier);
  const fa = mesh(new THREE.CapsuleGeometry(0.05, 0.5, 6, 12), mat(0x1f9d8b), V(-0.17, -0.05, 0.31), carrier); fa.rotation.x = rad(-62); }
// soft contact shadow for floor-level two-pass shots
const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.26, 24), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; })();
// post for /ForegroundWipe
const post = mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.4, 20), mat(0x3a2c22), V(0, 1.7, 0));

// ---------- character (original design: teal hoodie, orange beanie) ----------
const ch = new THREE.Group(); scene.add(ch);
const CH_HOME = V(-0.15, 0, -0.78);
const P = {};
{
  const skin = mat(0xe3a87a), hood = mat(0x1f9d8b), navy = mat(0x27324a), shoe = mat(0xf08a24);
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(0.105 * s, 0.9, 0); ch.add(leg); P[s < 0 ? 'legL' : 'legR'] = leg;
    mesh(new THREE.CapsuleGeometry(0.085, 0.66, 6, 12), navy, V(0, -0.42, 0), leg); box(0.13, 0.09, 0.26, shoe, V(0, -0.855, 0.05), leg);
    const arm = new THREE.Group(); arm.position.set(0.265 * s, 1.38, 0); ch.add(arm); P[s < 0 ? 'armL' : 'armR'] = arm;
    mesh(new THREE.CapsuleGeometry(0.066, 0.42, 6, 12), hood, V(0, -0.27, 0), arm); mesh(new THREE.SphereGeometry(0.075, 14, 10), skin, V(0, -0.58, 0), arm);
  }
  mesh(new THREE.CapsuleGeometry(0.21, 0.34, 8, 16), hood, V(0, 1.15, 0), ch);
  box(0.2, 0.12, 0.03, mat(0x178373), V(0, 1.0, 0.2), ch);
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), skin, V(0, 1.5, 0), ch);
  const head = new THREE.Group(); head.position.set(0, 1.56, 0); ch.add(head); P.head = head;
  const sk = mesh(new THREE.SphereGeometry(0.155, 24, 18), skin, V(0, 0.1, 0), head); sk.scale.set(1, 1.08, 1);
  mesh(new THREE.SphereGeometry(0.03, 10, 8), skin, V(0, 0.085, 0.158), head);                       // nose
  for (const s of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.028, 12, 10), mat(0xffffff), V(0.058 * s, 0.13, 0.132), head, false);
    const pu = mesh(new THREE.SphereGeometry(0.014, 10, 8), mat(0x1b1b1f), V(0.058 * s, 0.13, 0.157), head, false); (P.pupils = P.pupils || []).push(pu);
    const br = box(0.06, 0.012, 0.012, mat(0x5a3a22), V(0.06 * s, 0.178, 0.143), head); br.rotation.z = -0.12 * s; (P.brows = P.brows || []).push(br);
    mesh(new THREE.SphereGeometry(0.03, 8, 6), skin, V(0.155 * s, 0.1, 0), head);
  }
  P.mouth = box(0.06, 0.012, 0.01, mat(0x7a2e2e), V(0, 0.03, 0.148), head);
  const beanie = mesh(new THREE.SphereGeometry(0.168, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.37), mat(0xf2a33a), V(0, 0.125, -0.005), head); beanie.scale.set(1, 1.1, 1);
  const band = mesh(new THREE.TorusGeometry(0.152, 0.021, 8, 28), mat(0xd9861f), V(0, 0.207, -0.004), head); band.rotation.x = Math.PI / 2;
  mesh(new THREE.SphereGeometry(0.04, 10, 8), mat(0xfff3dc), V(0, 0.31, -0.005), head);
}

// ---------- per-frame state ----------
const allRoots = [worldA, worldB, worldC, mbox, dome, carrier, post, ch, blob];
function setWorld(w) {            // 'A' | 'B' | 'C'
  worldA.visible = w === 'A'; worldB.visible = w === 'B'; worldC.visible = w === 'C';
  const c = w === 'A' ? SKY_A : w === 'B' ? SKY_B : SKY_C; scene.userData.bg = c; scene.fog.color.copy(c);
}
function glow(k) {                // highlight on the key: land, then glow
  keyMat.emissive.setHex(0x38ff48); keyMat.emissiveIntensity = 1.6 * k; keyGroup.scale.setScalar(1 + 0.25 * k);
}
function pose(o = {}) {
  ch.position.copy(o.pos || CH_HOME); ch.rotation.set(0, o.ry || 0, 0);
  P.armL.rotation.set(o.armLx ?? 0, 0, o.armLz ?? -0.08); P.armR.rotation.set(o.armRx ?? 0, 0, o.armRz ?? 0.08);
  P.legL.rotation.set(o.legL || 0, 0, 0); P.legR.rotation.set(o.legR || 0, 0, 0);
  P.head.rotation.set(o.headX || 0, o.headY || 0, o.headZ || 0);
  const blink = o.blink || 0; for (const p of P.pupils) p.scale.set(1, 1 - 0.9 * blink, 1);
  for (let i = 0; i < 2; i++) P.brows[i].position.y = 0.178 + (o.brow || 0);
  P.mouth.scale.set(o.mouthW ?? 1, o.mouthH ?? 1, 1);
}
function reset() {
  setWorld('A'); ch.visible = true; table.visible = true;
  mbox.visible = true; mbox.position.copy(BOX_HOME); mbox.rotation.set(0, 0, 0); mbox.scale.setScalar(1);
  dome.visible = false; carrier.visible = false; post.visible = false; blob.visible = false;
  irisGroup.visible = false; irisGroup.scale.set(1, 1, 1); gearGroup.userData.mat.color.setHex(0x9aa7b5); emblem.visible = true;
  glow(0); pose({});
  sun.position.set(3.5, 7, 5); sun.target.position.set(0, 0, 0);
}
function holdBox(o = {}) {        // both arms forward, box in the hands
  pose(Object.assign({ armLx: -1.25, armRx: -1.25, armLz: 0.28, armRz: -0.28 }, o));
  const ry = o.ry || 0; mbox.position.set(ch.position.x + 0.52 * Math.sin(ry), ch.position.y + 1.13, ch.position.z + 0.52 * Math.cos(ry)); mbox.rotation.y = ry;
}
// camera rig: orbit parameters around a pivot
let lastScale = 1;
function rig(p) {
  const a = rad(p.az || 0), e = rad(p.el || 0), piv = p.pivot;
  cam.position.set(piv.x + p.d * Math.cos(e) * Math.sin(a), Math.max(0.045, piv.y + p.d * Math.sin(e)), piv.z + p.d * Math.cos(e) * Math.cos(a));
  cam.fov = p.fov || 72; cam.up.set(0, 1, 0);
  if (Math.abs(p.el || 0) > 80) cam.up.set(-Math.sin(a), 0, -Math.cos(a));
  const tgt = piv.clone(); if (p.look) tgt.add(p.look);
  cam.lookAt(tgt); if (p.roll) cam.rotateZ(rad(p.roll));
  cam.updateProjectionMatrix();
  lastScale = 1 / (cam.position.distanceTo(piv) * Math.tan(rad(cam.fov) / 2));
}
// eased dolly in log distance that never stops: lands in a creep (ln units per second)
function dolly(t, T, d0, d1, ease = sine, creep = 0.15) {
  const L = Math.log(d1 / d0), sgn = Math.sign(L) || -1;
  if (t <= 0) return d0 * Math.exp(sgn * creep * t * 0.6);
  const k = clamp(creep * T / Math.abs(L), 0, 0.45);
  if (t <= T) { const u = t / T; return d0 * Math.exp(L * ((1 - k) * ease(u) + k * u)); }
  return d1 * Math.exp(sgn * creep * (t - T));
}
const KEYP = () => { mbox.updateWorldMatrix(true, false); return mbox.localToWorld(V(0.19, 0.09, 0)); };
const BOXC = () => { mbox.updateWorldMatrix(true, false); return mbox.localToWorld(V(0, 0.09, 0)); };
const BOXF = () => { mbox.updateWorldMatrix(true, false); return mbox.localToWorld(V(0, 0.09, 0.09)); };
const FACE = () => { P.head.updateWorldMatrix(true, false); return P.head.localToWorld(V(0, 0.09, 0.06)); };
const pulse = (t, t0, len = 0.55) => (t < t0 || t > t0 + len) ? 0 : Math.sin(Math.PI * (t - t0) / len);

// ---------- the 29 clips ----------
// each frame(t) sets the scene and camera and may return {fg:[...], bgBlur, fgBlur} or {flip:{...}}
const clips = [];
const C = (id, sheet, dur, tier, desc, frame, mb = false) => clips.push({ id, sheet, dur, tier, desc, frame, mb });

// ===== sheet 1: travel moves =====
C('DrivePush', 1, 3, 'S3', 'Fast push that lands softly on a detail', t => {
  const d = dolly(t - 0.3, 1.4, 1.7, 0.3, tailE, 0.14); const u = tailE((t - 0.3) / 1.4);
  glow(pulse(t, 1.75));
  rig({ pivot: vlerp(BOXC(), KEYP(), u), d, az: lerp(18, 32, u), el: lerp(14, 8, u), fov: 74 });
});
C('CreepPush', 1, 4, 'S1', 'Slow push that runs under a whole line', t => {
  rig({ pivot: BOXC(), d: 1.15 * Math.exp(-0.2 * t), az: -24 + 1.5 * t, el: 14, fov: 70 });
});
C('PullReveal', 1, 3, 'S3', 'Pull back to reveal who and where', t => {
  const d = dolly(t - 0.3, 1.3, 0.3, 2.3, sine, 0.13); const u = sine((t - 0.3) / 1.3);
  pose({ headX: 0.25, blink: pulse(t, 2.2, 0.2) });
  rig({ pivot: vlerp(KEYP(), V(0.05, 1.05, -0.2), u), d, az: lerp(30, 12, u), el: lerp(8, 12, u), fov: 74 });
});
C('CreepPull', 1, 4, 'S1', 'Slow pull back with a sideways drift', t => {
  pose({ headX: 0.2 });
  rig({ pivot: V(0, 1.05, -0.2), d: 1.9 * Math.exp(0.14 * t), az: -14 + 4.5 * t, el: 10, fov: 72 });
});
C('ArcOrbit', 1, 3, 'S2', 'Quarter orbit that spirals in', t => {
  const T = 1.6, u = sine((t - 0.25) / T), d = dolly(t - 0.25, T, 1.25, 0.62, sine, 0.1);
  pose({ headX: 0.25 });
  rig({ pivot: BOXC(), d, az: lerp(-52, 55, u) + 4 * Math.max(0, t - 0.25 - T), el: lerp(8, 30, u), roll: 9 * Math.sin(Math.PI * u), fov: 72 });
});
C('SwayArc', 1, 4, 'S1', 'Slow look-around, side to side', t => {
  const s = Math.sin(2 * Math.PI * t / 4);
  rig({ pivot: BOXC(), d: 0.78 - 0.05 * Math.cos(4 * Math.PI * t / 4), az: 32 * s, el: 15 + 4 * Math.cos(2 * Math.PI * t / 4), fov: 70 });
});
C('CraneUpLookDown', 1, 3, 'S3', 'Rise and tilt down, face to work surface', t => {
  const T = 1.3, u = sine((t - 0.35) / T), d = dolly(t - 0.35, T, 0.62, 1.95, sine, 0.1);
  pose({ headX: lerp(0, 0.45, u), armLx: -0.5 * u, armRx: -0.5 * u });
  rig({ pivot: vlerp(FACE(), V(0.1, 0.85, 0), u), d, az: lerp(6, 16, u), el: lerp(-4, 52, u), fov: 72 });
});
C('CraneDownToFace', 1, 3, 'S3', 'Drop from above and push to the face', t => {
  const T = 1.4, u = tailE((t - 0.3) / T), d = dolly(t - 0.3, T, 1.95, 0.5, tailE, 0.12);
  pose({ headX: lerp(0.45, 0, u), brow: 0.01 * u, blink: pulse(t, 2.3, 0.18) });
  rig({ pivot: vlerp(V(0.1, 0.85, 0), FACE(), u), d, az: lerp(16, 5, u), el: lerp(52, -7, u), fov: 74 });
});
C('TiltUpReveal', 1, 3, 'S2', 'Tilt up from the object to the reaction', t => {
  const T = 1.5, u = sine((t - 0.3) / T), d = dolly(t - 0.3, T, 0.55, 1.25, sine, 0.08);
  pose({ headX: 0.3 - 0.2 * u, brow: 0.018 * u, mouthW: 1 + 0.5 * u, mouthH: 1 + 2.5 * u });
  rig({ pivot: vlerp(BOXC(), FACE(), u), d, az: lerp(0, 8, u), el: lerp(6, -14, u), fov: 74 });
});
C('ObjectRide', 1, 4, 'S2', 'Locked to an object being carried', t => {
  const u = sine((t - 0.5) / 2.3), a = BOX_HOME, b = V(-1.35, 1.47, -0.72);
  mbox.position.set(lerp(a.x, b.x, u), lerp(a.y, b.y, u) + 0.28 * Math.sin(Math.PI * u), lerp(a.z, b.z, u));
  mbox.rotation.y = 0.5 * Math.sin(Math.PI * u); carrier.visible = u > 0.02 && u < 0.985; carrier.position.copy(mbox.position); ch.visible = false;
  rig({ pivot: BOXC(), d: 0.78, az: lerp(22, -8, u), el: lerp(12, 4, u), fov: 72 });
});
C('DiveFollow', 1, 3, 'S4', 'Falls with the object and lands with it', t => {
  const t0 = 0.55, g = 4.2, tf = Math.sqrt(2 * 0.8 / g), tau = clamp(t - t0, 0, 9);
  const w = (Math.PI / 2 - 0.35) / tf;
  let y = 0.8 - 0.5 * g * tau * tau, rz = -0.35 - w * tau, x = 0.74 + 0.5 * tau;
  if (tau >= tf) { const b = tau - tf; y = 0.1 * Math.sin(Math.min(1, b / 0.3) * Math.PI) * Math.exp(-4 * b); rz = -Math.PI / 2 - 0.12 * Math.sin(Math.min(1, b / 0.3) * Math.PI) * Math.exp(-4 * b); x = 0.74 + 0.5 * tf + 0.22 * Math.min(b, 0.45); }
  if (t < t0) { rz = -0.35 * smooth(0.1, t0, t); x = 0.66 + 0.08 * smooth(0.1, t0, t); y = 0.8; }
  mbox.position.set(x, Math.max(y, 0.13 * Math.abs(Math.sin(rz))), 0.3); mbox.rotation.z = rz; ch.visible = false;
  const u = smooth(t0, t0 + tf + 0.15, t);
  rig({ pivot: BOXC(), d: lerp(0.95, 0.6, u) * Math.exp(-0.1 * Math.max(0, t - 1.4)), az: lerp(20, 38, u), el: lerp(68, 5, u * u), roll: 14 * Math.sin(Math.PI * u), fov: 78 });
}, [[0.5, 1.6]]);
C('GroundSkim', 1, 3, 'S3', 'Lens at floor level, gliding to the object', t => {
  mbox.position.set(0.5, 0, 1.25); mbox.rotation.set(0, 0.5, 0); pose({ pos: V(0.2, 0, -0.9) });
  const d = dolly(t - 0.3, 1.5, 2.6, 0.5, sine, 0.12);
  blob.visible = true; blob.position.set(0.5, 0.004, 1.25);
  rig({ pivot: BOXC(), d, az: 18, el: -1.5, fov: 76, look: V(0, 0.04, 0) });
  return { fg: [mbox, blob], bgBlur: 4.5 * smooth(1.8, 0.5, d) };
});
C('LeadBack', 1, 4, 'S1', 'Travels backward in front of a walker', t => {
  const z = -3.2 + 1.2 * t, ph = 2 * Math.PI * t * 1.0, sw = 0.55 * Math.sin(ph);
  pose({ pos: V(-2.35, 0.03 * Math.abs(Math.cos(ph)), z), legL: sw, legR: -sw, armLx: -0.7 * sw, armRx: 0.7 * sw });
  table.visible = false; mbox.visible = false;
  const dist = 1.75 + 0.16 * t;
  cam.position.set(-2.15, 0.5, z + dist); cam.fov = 78; cam.up.set(0, 1, 0); cam.lookAt(-2.35, 1.1, z); cam.updateProjectionMatrix();
  lastScale = 1 / (dist * Math.tan(rad(39)));
});
C('ThroughPass', 1, 3, 'S3', 'Passes through a doorway without a cut', t => {
  holdBox({ pos: V(2.3, 0, -1.7), ry: Math.PI });
  const u = sine((t - 0.3) / 1.6), z = lerp(-2.75, -6.6, u) - 0.25 * Math.max(0, t - 1.9);
  cam.position.set(2.6, 1.3, z); cam.fov = 76 + 8 * Math.sin(Math.PI * clamp((-(z) - 3.4) / 1.4)); cam.up.set(0, 1, 0); cam.lookAt(2.32, 1.15, -1.8); cam.updateProjectionMatrix();
  lastScale = 1 / (Math.abs(z + 1.8) * Math.tan(rad(38)));
});

// ===== sheet 2: angles, focus and ending =====
C('LowHero', 2, 4, 'S1', 'Low angle looking up, wide lens', t => {
  pose({ armLx: -0.95, armRx: -0.95, armLz: 0.3, armRz: -0.3, headX: 0.3 }); mbox.position.set(ch.position.x, 0.93, ch.position.z + 0.45); table.visible = false;
  rig({ pivot: V(-0.15, 1.36, -0.62), d: 1.32 * Math.exp(-0.11 * t), az: 24 - 2 * t, el: -29, fov: 90 });
});
C('TopDown', 2, 4, 'S1', 'Overhead, looking straight down', t => {
  pose({ armLx: -0.9, armRx: -0.9, headX: 0.5 });
  rig({ pivot: V(0.05, 0.8, 0), d: 1.75 * Math.exp(-0.15 * t), az: 0, el: 89.5, roll: -8 + 4 * t, fov: 62 });
});
C('HighThreeQuarter', 2, 4, 'S1', 'About 45 degrees down: the explain angle', t => {
  pose({ armLx: -0.6, armRx: -0.6, headX: 0.45 });
  rig({ pivot: V(0.05, 0.85, 0), d: 1.7 * Math.exp(0.1 * t), az: 24 + 3 * t, el: 46, fov: 68 });
});
C('MacroLand', 2, 3, 'S3', 'Centimetres from a small part, soft background', t => {
  const d = dolly(t - 0.3, 1.4, 0.85, 0.17, tailE, 0.12), u = tailE((t - 0.3) / 1.4);
  glow(pulse(t, 1.8));
  rig({ pivot: vlerp(BOXC(), KEYP(), u), d, az: lerp(30, 48, u), el: lerp(10, 5, u), fov: 70 });
  return { fg: [mbox, table], bgBlur: 7 * smooth(0.9, 0.2, d) };
});
C('FaceWide', 2, 4, 'S1', 'Wide-lens face close-up from slightly below', t => {
  pose({ headX: 0.08, headY: 0.25 * Math.sin(2 * Math.PI * t / 4), brow: 0.012 * Math.sin(2 * Math.PI * t / 4), blink: pulse(t, 1.6, 0.16) + pulse(t, 3.3, 0.16) });
  rig({ pivot: FACE(), d: 0.47 * Math.exp(-0.13 * t), az: 6, el: -13, fov: 100 });
});
C('DutchTransit', 2, 3, 'S3', 'Horizon rolls in transit, levels on landing', t => {
  const T = 1.5, u = sine((t - 0.3) / T), d = dolly(t - 0.3, T, 2.2, 0.6, sine, 0.1);
  pose({ headX: 0.3 });
  rig({ pivot: BOXC(), d, az: lerp(-62, 12, u), el: lerp(22, 10, u), roll: 30 * Math.sin(Math.PI * u), fov: 74 });
});
C('RackReveal', 2, 3, 'S2', 'Focus shifts from the object to the person', t => {
  const T = 1.8, u = sine((t - 0.35) / T), d = dolly(t - 0.35, T, 0.42, 1.12, sine, 0.08), f = smooth(1.0, 1.7, t);
  pose({ headX: 0.3 - 0.22 * u, brow: 0.015 * u, mouthW: 1 + 0.4 * u });
  rig({ pivot: vlerp(BOXC(), FACE(), u * 0.6), d, az: 4, el: lerp(4, -3, u), fov: 72 });
  return { fg: [mbox, table], bgBlur: 7 * (1 - f), fgBlur: 6 * f };
});
C('ForegroundWipe', 2, 3, 'S2', 'Something crosses the lens and hides a change', t => {
  const u = sine((t - 0.3) / 2.0), az = lerp(-34, 34, u), r = 2.3;
  post.visible = true; post.position.set(0.15 + 1.98 * Math.sin(rad(0)), 1.7, 0.05 + 1.98 * Math.cos(rad(0)));
  if (az > 0) { setWorld('B'); ch.visible = false; }
  rig({ pivot: V(0.15, 0.95, 0.05), d: r, az, el: 9, fov: 70 });
});
C('ReactionCreep', 2, 4, 'S1', 'The ending: slow creep onto a reaction', t => {
  const s = smooth(0.4, 1.3, t);
  const up = smooth(0.4, 0.95, t) * (1 - 0.55 * smooth(1.5, 2.4, t));
  pose({ headX: -0.18 * smooth(0.4, 0.9, t) + 0.5 * smooth(1.3, 2.2, t), headY: 0.2 * Math.sin(2 * Math.PI * Math.max(0, t - 2.0) / 1.0) * smooth(2.0, 2.4, t), brow: 0.02 * up - 0.01 * smooth(1.5, 2.4, t), mouthW: 1 + 0.4 * up, mouthH: 1 + 3 * up, armRz: 2.25 * up, armLz: -2.25 * up, blink: 0.3 * smooth(1.6, 2.3, t) });
  rig({ pivot: FACE(), d: 1.3 * Math.exp(-0.19 * t), az: 0, el: -2, fov: 66 });
});

// ===== sheet 3: transitions =====
C('ObjectFillMorph', 3, 4, 'S4', 'Object fills the frame, the world swaps behind it', t => {
  let d, az;
  if (t < 1.25) { d = dolly(t - 0.45, 0.75, 1.5, 0.2, sine, 0.05); az = lerp(-16, 0, sine((t - 0.45) / 0.75)); pose({ headX: 0.25 }); }
  else { setWorld('B'); ch.visible = false; table.visible = false; d = dolly(t - 1.3, 0.85, 0.2, 1.6, sine, 0.1); az = lerp(0, 18, sine((t - 1.3) / 0.85)); }
  rig({ pivot: BOXC(), d, az, el: 8, fov: 72 });
}, [[0.45, 2.2]]);
C('WhipPan', 3, 3, 'S4', 'Snap pan; the new view arrives in the blur', t => {
  const t0 = 1.05, T = 0.42, u = sine((t - t0) / T);
  let yaw; if (u < 0.5) { yaw = 170 * u; pose({ headX: 0.25 }); } else { setWorld('B'); ch.visible = false; table.visible = false; yaw = -170 * (1 - u); }
  const creep = t < t0 ? 0.1 * t : 0.1 * (t - t0 - T) + 0.1;
  const px = 0.1, pz = 2.3 - creep * 0.9, a = rad(yaw);
  cam.position.set(px, 1.2, pz); cam.fov = 70; cam.up.set(0, 1, 0);
  cam.lookAt(px + Math.sin(a) * 3, 0.95, pz - Math.cos(a) * 3); cam.updateProjectionMatrix(); lastScale = 1;
}, [[1.0, 1.55]]);
C('FlipWipe', 3, 3, 'S4', 'The picture flips like a card: topic change', t => {
  const t0 = 1.4, T = 5 / 30, k = clamp((t - t0) / T);
  const A = () => { reset(); pose({ headX: 0.25 }); rig({ pivot: BOXC(), d: 1.3 * Math.exp(-0.13 * t), az: -18, el: 12, fov: 72 }); };
  const B = () => { reset(); setWorld('B'); ch.visible = false; table.visible = false; rig({ pivot: BOXC(), d: 1.5 * Math.exp(-0.13 * (t - t0)), az: 22, el: 10, fov: 72 }); };
  if (k <= 0) { A(); return; } if (k >= 1) { B(); return; }
  return { flip: { A, B, k } };
});
C('MatchGraphic', 3, 4, 'S3', 'Object becomes a drawing, same pose', t => {
  const tc = 1.4;
  if (t < tc) { pose({ headX: 0.25 }); ch.visible = false; matchCamA(t); return; }
  setWorld('C'); mbox.visible = false; ch.visible = false; table.visible = false;
  const fov = 60, h0 = PAPER_H / (2 * Math.tan(rad(fov / 2)));
  const T = 1.5, u = sine((t - tc - 0.12) / T), d = dolly(t - tc - 0.12, T, h0, h0 * 4.6, sine, 0.1);
  rig({ pivot: PAPER, d, az: 0, el: lerp(89.9, 58, u), roll: lerp(0, -24, u), fov });
});
function matchCamA(t) { rig({ pivot: BOXC(), d: 0.62 * Math.exp(-0.12 * t), az: 28, el: 24, fov: 60 }); }
C('XrayIris', 3, 4, 'S4', 'Push in, a cutaway opens on the hidden part', t => {
  const open = smooth(0.95, 1.25, t) * (1 - smooth(2.55, 2.85, t));
  irisGroup.visible = open > 0.01; irisGroup.scale.set(open, open, 1); emblem.visible = open < 0.5;
  gearGroup.rotation.z = -2.2 * t; const gp = pulse(t, 1.45, 0.6); gearGroup.userData.mat.color.setRGB(lerp(0.6, 0.22, gp), lerp(0.65, 1.0, gp), lerp(0.71, 0.28, gp));
  let d; if (t < 2.5) d = dolly(t - 0.4, 0.65, 1.2, 0.21, sine, 0.06); else d = dolly(t - 2.5, 0.7, 0.21 * Math.exp(-0.06 * 1.45), 1.25, sine, 0.1);
  pose({ headX: 0.28 });
  rig({ pivot: BOXF(), d, az: lerp(14, 4, smooth(0.4, 1.05, t)), el: 6, fov: 70 });
}, [[0.4, 1.1], [2.5, 3.25]]);
C('PropDropIn', 3, 3, 'S2', 'A new prop drops into the live shot', t => {
  const t0 = 1.0, tau = clamp((t - t0) / 0.2); dome.visible = t > t0 - 0.02;
  const b = t > t0 + 0.2 ? 0.035 * Math.exp(-9 * (t - t0 - 0.2)) * Math.abs(Math.sin(18 * (t - t0 - 0.2))) : 0;
  dome.position.set(BOX_HOME.x, 0.8 + 0.9 * (1 - tau * tau) + b, BOX_HOME.z); pose({ headX: 0.28 });
  rig({ pivot: BOXC(), d: 0.95 * Math.exp(-0.09 * t), az: -26 + 15 * t, el: 14, fov: 72 });
});

// ---------- paper drawing for /MatchGraphic: the box projected with the 3D shot's own camera ----------
function drawPaper(w, h) {
  reset(); ch.visible = false; cam.aspect = w / h; matchCamA(1.4); cam.updateMatrixWorld(true); mbox.updateWorldMatrix(true, true);
  const c = paperTex.image, x = c.getContext('2d'), Wd = c.width, Hd = c.height;
  x.fillStyle = '#f4efe2'; x.fillRect(0, 0, Wd, Hd);
  const pr = (v) => { const q = mbox.localToWorld(v.clone()).project(cam); return [(q.x * 0.5 + 0.5) * Wd, (1 - (q.y * 0.5 + 0.5)) * Hd]; };
  const seg = (a, b) => { const p = pr(a), q = pr(b); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); };
  const boxEdges = (w2, y0, y1, d2) => { const xs = [-w2, w2], zs = [-d2, d2];
    for (const y of [y0, y1]) { seg(V(-w2, y, -d2), V(w2, y, -d2)); seg(V(-w2, y, d2), V(w2, y, d2)); seg(V(-w2, y, -d2), V(-w2, y, d2)); seg(V(w2, y, -d2), V(w2, y, d2)); }
    for (const xx of xs) for (const zz of zs) seg(V(xx, y0, zz), V(xx, y1, zz)); };
  x.strokeStyle = '#27364f'; x.lineWidth = 5; x.lineJoin = 'round'; x.lineCap = 'round';
  boxEdges(0.13, 0, 0.16, 0.09); boxEdges(0.1375, 0.16, 0.186, 0.0975);
  x.lineWidth = 3; seg(V(-0.13, 0.034, 0.09), V(0.13, 0.034, 0.09)); seg(V(-0.13, 0.056, 0.09), V(0.13, 0.056, 0.09)); seg(V(0.13, 0.034, 0.09), V(0.13, 0.034, -0.09)); seg(V(0.13, 0.056, 0.09), V(0.13, 0.056, -0.09));
  const ring = (cx, cy, cz, r, plane) => { x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; const v = plane === 'xy' ? V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz) : V(cx, cy + Math.sin(a) * r, cz + Math.cos(a) * r); const p = pr(v); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke(); };
  ring(0, 0.095, 0.09, 0.04, 'xy'); x.lineWidth = 4; seg(V(0.13, 0.09, 0), V(0.18, 0.09, 0)); ring(0.20, 0.09, 0, 0.022, 'xy');
  x.fillStyle = '#27364f'; x.font = '600 30px Inter, Arial, sans-serif'; x.fillText('FIG. 1', 60, 70); x.font = '22px Inter, Arial, sans-serif'; x.fillText('MUSIC BOX WITH WINDING KEY', 60, 104);
  x.lineWidth = 2; const kp = pr(V(0.20, 0.115, 0)); x.beginPath(); x.moveTo(kp[0], kp[1]); x.lineTo(kp[0] + 60, kp[1] - 90); x.stroke(); x.fillText('12', kp[0] + 66, kp[1] - 94);
  const lp = pr(V(-0.05, 0.186, 0)); x.beginPath(); x.moveTo(lp[0], lp[1]); x.lineTo(lp[0] - 70, lp[1] - 80); x.stroke(); x.fillText('7', lp[0] - 92, lp[1] - 84);
  x.font = 'italic 24px Georgia, serif'; x.fillText('Inventor', Wd - 250, Hd - 60); x.beginPath(); x.moveTo(Wd - 260, Hd - 48); x.lineTo(Wd - 60, Hd - 48); x.stroke();
  paperTex.needsUpdate = true;
}

// ---------- rendering ----------
function setLayers(fg) {
  for (const r of allRoots) r.traverse(o => o.layers.set(0));
  if (fg) for (const r of fg) r.traverse(o => o.layers.set(1));
}
function pass(layers, withBg) {
  if (layers === 'all') cam.layers.enableAll(); else cam.layers.set(layers);
  if (withBg) { scene.background = scene.userData.bg; renderer.setClearColor(scene.userData.bg, 1); } else { scene.background = null; renderer.setClearColor(0x000000, 0); }
  renderer.render(scene, cam);
}
function drawSpec(ctx, w, h, spec) {
  ctx.save(); ctx.globalAlpha = 1; ctx.filter = 'none';
  if (spec && spec.fg && ((spec.bgBlur || 0) > 0.3 || (spec.fgBlur || 0) > 0.3)) {
    const s = w / 656;                                   // blur radii are given for a 656 px wide frame
    setLayers(spec.fg);
    if (spec.ground) worldA.children[0].layers.enableAll();   // the floor belongs to both passes on floor-level shots
    pass(0, true); const m = 24;
    ctx.filter = (spec.bgBlur || 0) > 0.3 ? `blur(${(spec.bgBlur * s).toFixed(2)}px)` : 'none'; ctx.drawImage(glc, -m, -m, w + 2 * m, h + 2 * m);
    if (spec.ground) worldA.children[0].layers.set(0);
    pass(1, false);
    ctx.filter = (spec.fgBlur || 0) > 0.3 ? `blur(${(spec.fgBlur * s).toFixed(2)}px)` : 'none'; ctx.drawImage(glc, 0, 0, w, h);
    setLayers(null);
  } else { setLayers(null); pass('all', true); ctx.drawImage(glc, 0, 0, w, h); }
  ctx.restore();
}
function drawFrame(ctx, w, h, clip, t) {
  reset(); const spec = clip.frame(t);
  if (spec && spec.flip) {
    const { A, B, k } = spec.flip; const first = k < 0.5; (first ? A : B)(); drawSpec(t2ctx, w, h, null);
    const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * k)));
    ctx.save(); ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, w, h);
    const skew = (first ? 1 : -1) * (1 - sx) * 0.12 * h;
    ctx.setTransform(sx, skew / w, 0, 1, (w - sx * w) / 2, -skew / 2); ctx.globalAlpha = 0.55 + 0.45 * sx; ctx.drawImage(tmp2, 0, 0, w, h); ctx.restore();
    return;
  }
  drawSpec(ctx, w, h, spec);
}
let paperFor = '';
window.renderClip = (id, t, w, h) => {
  const clip = clips.find(c => c.id === id);
  if (glc.width !== w || glc.height !== h) { renderer.setPixelRatio(1); renderer.setSize(w, h, false); }
  for (const c of [out, tmp, tmp2]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  cam.aspect = w / h;
  if (id === 'MatchGraphic' && paperFor !== w + 'x' + h) { drawPaper(w, h); paperFor = w + 'x' + h; }
  t = ((t % clip.dur) + clip.dur) % clip.dur;
  if (clip.mb && clip.mb.some(([a, b]) => t >= a && t <= b)) {
    const N = 12, sh = 0.7 / 30;
    for (let i = 0; i < N; i++) { const ts = clamp(t + (i / (N - 1) - 0.5) * sh, 0, clip.dur - 1e-4); drawFrame(tctx, w, h, clip, ts); octx.globalAlpha = 1 / (i + 1); octx.drawImage(tmp, 0, 0); }
    octx.globalAlpha = 1;
  } else drawFrame(octx, w, h, clip, t);
  return out.toDataURL('image/jpeg', 0.93);
};
// peak zoom rate of a clip in % per second (for clips whose camera reports a scale)
window.peakRate = (id) => {
  const clip = clips.find(c => c.id === id); let pk = 0, prev = null; cam.aspect = 1;
  for (let t = 0; t < clip.dur - 1e-6; t += 1 / 120) { reset(); clip.frame(t); const s = Math.log(lastScale); if (prev !== null && Math.abs(s - prev) < 0.5) pk = Math.max(pk, Math.abs(s - prev) * 120 * 100); prev = s; }
  return Math.round(pk);
};
window.clipList = clips.map(({ id, sheet, dur, tier, desc, mb }) => ({ id, sheet, dur, tier, desc, mb }));
reset();
window.ready = true;
