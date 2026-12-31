import * as THREE from 'three';
export { THREE };
export const CAPS = { purple: '#6f46a6', yellow: '#dba528', red: '#b93a30', blue: '#4b97cf', grey: '#87949a' };
const R = 0.5, H = 4.6;                                   // the glass: radius and straight height
const profile = (r, top) => { const p = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; p.push(new THREE.Vector2(Math.sin(a) * r, -Math.cos(a) * r)); } p.push(new THREE.Vector2(r, top)); return p; };
function capShape() { const s = new THREE.Shape(), n = 44; for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.63 : 0.665; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return s; }
function labelTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#fbfcfb'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#0c2329';
  g.font = '600 62px "Schibsted Grotesk", sans-serif'; g.fillText('Grace Mwangi', 60, 100);
  g.font = '500 40px "Schibsted Grotesk", sans-serif'; g.fillText('34 yrs, female', 60, 158); g.fillText('Blood count', 60, 212);
  let x = 60, k = 7; while (x < 900) { k = (k * 73 + 41) % 101; const w = 4 + (k % 4) * 4; g.fillRect(x, 250, w, 150); x += w + 5 + (k % 3) * 5; }
  g.font = '500 40px "Schibsted Grotesk", sans-serif'; g.fillText('R-20270104-0007', 60, 458);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const shared = {};
export function makeTube({ cap = 'purple', label = false, level = 0 } = {}) {
  const g = new THREE.Group();
  shared.glass ??= new THREE.LatheGeometry(profile(R, H), 48); shared.cap ??= new THREE.ExtrudeGeometry(capShape(), { depth: 0.98, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 4 });
  shared.drop ??= new THREE.LatheGeometry(profile(R * 0.9, 0), 40); shared.col ??= new THREE.CylinderGeometry(R * 0.9, R * 0.9, 1, 40).translate(0, 0.5, 0);
  shared.blood ??= new THREE.MeshPhysicalMaterial({ color: '#4a0710', roughness: 0.3, clearcoat: 0.4, envMapIntensity: 0.35 });
  shared.glassMat ??= new THREE.MeshPhysicalMaterial({ color: '#dff1f2', roughness: 0.04, transparent: true, opacity: 0.13, envMapIntensity: 2.6, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const col = new THREE.Mesh(shared.col, shared.blood), drop = new THREE.Mesh(shared.drop, shared.blood);
  const capMesh = new THREE.Mesh(shared.cap, new THREE.MeshPhysicalMaterial({ color: CAPS[cap], roughness: 0.42, clearcoat: 0.25 }));
  capMesh.rotation.x = -Math.PI / 2; capMesh.position.y = H - 0.42;
  const glass = new THREE.Mesh(shared.glass, shared.glassMat); glass.renderOrder = 2; g.add(drop, col, glass, capMesh);
  if (label) { const m = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.012, R + 0.012, 1.0 * 2.0, 48, 1, true, -1.35, 2.7), new THREE.MeshStandardMaterial({ map: labelTexture(), roughness: 0.7, transparent: true, side: THREE.DoubleSide })); m.material.map.center.set(.5,.5); m.material.map.rotation = Math.PI / 2; m.position.y = 1.9; m.renderOrder = 3; g.add(m); g.label = m; }
  g.setLevel = (v) => { const on = v > 0.01; col.visible = drop.visible = on; col.scale.y = Math.max(0.001, v * (H - 1.1)); };
  g.setLevel(level); g.children.forEach((c) => (c.position.y -= H / 2)); return g;
}
export function stage(canvas, { fov = 28, room }) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.toneMapping = THREE.ACESFilmicToneMapping;
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, 0.1, 80); const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new room(), 0.03).texture; s.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#eafffb', 2.6); key.position.set(4, 6, 5); const rim = new THREE.DirectionalLight('#8fe6df', 3.2); rim.position.set(-6, 2, -4); s.add(key, rim);
  const size = () => { r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size(); return { r, s, cam };
}
export const ease = (t) => t * t * (3 - 2 * t), clamp = (v) => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t;
