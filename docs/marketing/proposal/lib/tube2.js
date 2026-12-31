import * as THREE from 'three';
const R = .5, BOTTOM = -2.765, TOP = 2.765, CAP = 1.3; // one unit is the width of the glass, as on a real 13 x 75 mm tube

/** A photo studio for reflections: soft white boxes, and dark cards that give clear glass its edges on a light page. */
export function studio(renderer) {
  const s = new THREE.Scene(), box = (c, i, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new THREE.Color('#c3d0d1'); box('#ffffff', 7, -5, 2, 4, 1.6, 9); box('#ffffff', 3.5, 6, 1, 3, 2.6, 8); box('#ffffff', 4, 0, 8, 0, 8, 5); box('#0a2b31', 1, -7, 0, -1.5, 3, 12); box('#0a2b31', 1, 7, 0, -2, 3, 12); box('#38545a', 1, 0, -8, 0, 12, 12);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, .02).texture; g.dispose(); return t;
}
const V = (x, y) => new THREE.Vector2(x, y);
const round = (r, bottom, top) => { const o = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI / 2; o.push(V(Math.sin(a) * r, bottom + r - Math.cos(a) * r)); } o.push(V(r, top)); return o; };

function sticker(renderer) {
  const c = document.createElement('canvas'); c.width = 1150; c.height = 1024; const g = c.getContext('2d'), font = (w, s) => { g.font = `${w} ${s}px "Schibsted Grotesk", sans-serif`; };
  g.fillStyle = '#fdfdfc'; g.fillRect(0, 0, 1150, 1024); g.translate(0, 1024); g.rotate(-Math.PI / 2); g.fillStyle = '#10262b'; // written along the tube, from the bottom up
  font(600, 84); g.fillText('Grace Mwangi', 60, 400); font(500, 50); g.fillText('34 yrs, female. Blood count', 60, 472);
  let x = 60, k = 11; while (x < 930) { k = (k * 73 + 41) % 101; const w = 5 + (k % 4) * 5; g.fillRect(x, 515, w, 170); x += w + 6 + (k % 3) * 6; }
  font(500, 50); g.fillText('R-20270104-0007', 60, 755);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
}
function blur() { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d'); g.filter = 'blur(26px)'; g.fillStyle = '#06323a'; g.beginPath(); g.roundRect(84, 70, 88, 372, 44); g.fill(); return new THREE.CanvasTexture(c); }

export function makeTube(renderer, { clear }) {
  const group = new THREE.Group(), spin = new THREE.Group(); group.add(spin); const fades = [], add = (geo, mat, order = 0) => { const m = new THREE.Mesh(geo, mat); m.renderOrder = order; spin.add(m); fades.push(mat); return m; };
  const plastic = new THREE.MeshPhysicalMaterial({ color: '#8a80b8', roughness: .5, clearcoat: .18, clearcoatRoughness: .5, envMapIntensity: .75 });
  const rib = new THREE.Shape(), n = 56; for (let i = 0; i <= n * 6; i++) { const a = (i / (n * 6)) * Math.PI * 2, r = .588 + .011 * Math.tanh(2.2 * Math.cos(a * n)); rib[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  add(new THREE.ExtrudeGeometry(rib, { depth: .92, bevelEnabled: false, curveSegments: 1 }).rotateX(-Math.PI / 2).translate(0, CAP + .26, 0), plastic);
  add(new THREE.LatheGeometry([V(.515, CAP), V(.6, CAP), V(.618, CAP + .02), V(.618, CAP + .25), V(.6, CAP + .28), V(.58, CAP + .28)], 96), plastic);
  add(new THREE.LatheGeometry([V(.58, TOP - .3), V(.6, TOP - .29), V(.604, TOP - .07), V(.585, TOP - .02), V(.55, TOP), V(.4, TOP), V(.37, TOP - .06), V(.36, TOP - .16), V(0, TOP - .16)], 96), plastic);
  const planes = [new THREE.Plane()], inner = [...round(R - .055, BOTTOM + .055, CAP + .3), V(0, CAP + .3)];
  const blood = new THREE.MeshPhysicalMaterial({ color: '#52000c', roughness: .3, clearcoat: .35, envMapIntensity: .28, clippingPlanes: planes });
  add(new THREE.LatheGeometry(inner, 72), blood, 1); add(new THREE.LatheGeometry(inner, 72), new THREE.MeshBasicMaterial({ color: '#6e0a16', side: THREE.BackSide, clippingPlanes: planes }), 1);
  const glass = clear ? new THREE.MeshPhysicalMaterial({ color: '#f4fbfb', roughness: .03, transmission: 1, thickness: .16, ior: 1.36, specularIntensity: 1, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: .02 }) : new THREE.MeshPhysicalMaterial({ color: '#e4f1f1', roughness: .04, transparent: true, opacity: .2, envMapIntensity: 1.8, clearcoat: 1, depthWrite: false });
  const g = add(new THREE.LatheGeometry(round(R, BOTTOM, CAP + .3), 96), glass, 3); fades.pop();
  const steps = 96, paper = add(new THREE.CylinderGeometry(R + .008, R + .008, 1.86, steps, 1, true, -2.1, 4.2).translate(0, -.12, 0), new THREE.MeshStandardMaterial({ map: sticker(renderer), roughness: .72, envMapIntensity: .8, side: THREE.DoubleSide }), 4);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 7.3), new THREE.MeshBasicMaterial({ map: blur(), transparent: true, depthWrite: false, toneMapped: false })); shadow.renderOrder = -5;

  // Blood stays level: find the height below which that part of the inside lies (80% in the story), whichever way the tube is held
  const pts = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; while (pts.length < 700) { const x = rnd() * 2 - 1, z = rnd() * 2 - 1, y = mix(BOTTOM + .055, CAP + .3, rnd()), r = R - .055, low = BOTTOM + .055 + r; if (x * x + z * z < 1 && (y > low || (x * r) ** 2 + (z * r) ** 2 + (y - low) ** 2 < r * r)) pts.push(new THREE.Vector3(x * r, y, z * r)); }
  function mix(a, b, t) { return a + (b - a) * t; } const up = new THREE.Vector3(), q = new THREE.Vector3(), h = new Float32Array(pts.length);
  return { group, spin, shadow, length: TOP - BOTTOM,
    liquid(slosh, fill = .8) { group.updateMatrixWorld(true); up.set(Math.sin(slosh), Math.cos(slosh), 0); pts.forEach((v, i) => { h[i] = q.copy(v).applyMatrix4(spin.matrixWorld).dot(up); }); h.sort(); planes[0].normal.copy(up).negate(); planes[0].constant = h[Math.floor((pts.length - 1) * fill)]; },
    label(t) { paper.visible = t > .01; paper.geometry.setDrawRange(0, Math.round(steps * t) * 6); },
    show(o) { group.visible = o > .01; g.visible = o > .5; for (const m of fades) { m.transparent = o < 1; m.opacity = o; } } };
}
