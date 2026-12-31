import * as THREE from 'three';
import { makeTube, studio } from './tube2.js';

const $ = (id) => document.getElementById(id), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, stage = $('stage'), story = $('story'), nav = $('nav');
const LAST = 6, texts = [...document.querySelectorAll('.t')], objects = [...document.querySelectorAll('.o')];

// The result a visitor can type
const card = $('card'), input = $('v');
input.addEventListener('input', () => {
  const v = parseFloat(input.value), ok = Number.isFinite(v) && v >= 0, x = ok ? clamp(35 + ((v - 0.7) / 0.6) * 30, 0, 100) : 50, off = !ok ? 0 : v > 1.3 ? v - 1.3 : v < 0.7 ? 0.7 - v : 0;
  card.classList.toggle('high', off > 0.0001); $('dot').style.cssText = `left:${x}%;opacity:${ok ? 1 : 0}`;
  $('bar').style.cssText = off > 0 ? `left:${Math.min(x, 65)}%;width:${x > 65 ? x - 65 : 35 - x}%` : 'width:0'; if (off > 0 && x < 35) $('bar').style.left = x + '%';
  $('verdict').innerHTML = !ok ? 'Type a number' : off < 0.0001 ? 'Normal' : `${v > 1.3 ? 'High' : 'Low'}<br>${+off.toFixed(2)} ${v > 1.3 ? 'above' : 'below'} normal`;
});
input.dispatchEvent(new Event('input'));

const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NeutralToneMapping; renderer.localClippingEnabled = true;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, 0.1, 60); camera.position.z = 15;
scene.environment = studio(renderer);
const key = new THREE.DirectionalLight('#ffffff', 1.7); key.position.set(3, 5, 6); scene.add(key);
const small = () => stage.clientWidth < 800;
await document.fonts.load('600 40px "Schibsted Grotesk"').catch(() => {});
const tube = makeTube(renderer, { clear: !small() }); scene.add(tube.group, tube.shadow);

// Photos: one full-screen sheet that also paints the paper. Depth is drawn by hand, so near things move more than far ones.
const depth = (shapes) => { const c = document.createElement('canvas'); c.width = 344; c.height = 192; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 344, 192); g.filter = 'blur(7px)'; g.scale(0.25, 0.25); for (const [grey, ...pts] of shapes) { g.fillStyle = `rgb(${grey},${grey},${grey})`; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); } return new THREE.CanvasTexture(c); };
const photo = (url) => new THREE.TextureLoader().loadAsync(url).then((t) => { t.colorSpace = THREE.SRGBColorSpace; return t; });
const [room, arm] = await Promise.all([photo('img/room.webp'), photo('img/arm.webp')]);
const uniforms = { a: { value: room }, b: { value: arm }, da: { value: depth([[120, [660, 250], [730, 140], [900, 120], [960, 330], [1060, 768], [640, 768]], [190, [1040, 260], [1150, 160], [1290, 190], [1376, 500], [1376, 768], [930, 768], [900, 520]], [255, [330, 430], [770, 430], [780, 768], [330, 768]]]) }, db: { value: depth([[150, [460, 0], [1260, 0], [900, 330], [460, 330]], [200, [0, 170], [500, 330], [1376, 440], [1376, 768], [0, 768]], [255, [440, 270], [1250, 270], [1250, 410], [440, 410]]]) },
  viewA: { value: new THREE.Vector4() }, viewB: { value: new THREE.Vector4() }, rect: { value: new THREE.Vector4() }, size: { value: new THREE.Vector2() }, radius: { value: 0 }, blend: { value: 0 }, paper: { value: 0 }, pan: { value: new THREE.Vector2() }, color: { value: new THREE.Color('#eef3f3') } };
const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, toneMapped: false,
  vertexShader: 'varying vec2 s; void main(){ s = uv; gl_Position = vec4(position.xy, 1., 1.); }',
  fragmentShader: `varying vec2 s; uniform sampler2D a, b, da, db; uniform vec4 viewA, viewB, rect; uniform vec2 size, pan; uniform float radius, blend, paper; uniform vec3 color;
    vec3 look(sampler2D t, sampler2D d, vec4 v){ vec2 u = v.xy + (vec2(s.x, 1. - s.y) * size - v.zw * 0.) / v.zw; float z = texture2D(d, vec2(u.x, 1. - u.y)).r; u += pan * (z - .35); return texture2D(t, vec2(u.x, 1. - u.y)).rgb; }
    void main(){ vec2 px = vec2(s.x, 1. - s.y) * size, h = rect.zw * .5, q = abs(px - rect.xy - h) - h + radius; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius;
      vec3 c = mix(look(a, da, viewA), look(b, db, viewB), blend); gl_FragColor = vec4(mix(color, c, (1. - smoothstep(-.7, .7, d)) * (1. - paper)), 1.); #include <colorspace_fragment>
    }`.replace('gl_FragColor', '\n gl_FragColor').replace('#include', '\n#include') }));
sheet.frustumCulled = false; sheet.renderOrder = -10; scene.add(sheet);

let W, H, unit; // unit: world units in one pixel at the tube
const size = () => { W = stage.clientWidth; H = stage.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.5 : 1.75)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); unit = (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z) / H; uniforms.size.value.set(W, H); };
addEventListener('resize', size); size();

// A view of a 1376 x 768 photo inside a box: `cx, cy` is the point of the photo in the middle, `zoom` 1 just fills the box
const view = (out, box, cx, cy, zoom) => { const k = Math.max(box.w / 1376, box.h / 768) * zoom, w = 1376 * k, h = 768 * k, hx = box.w / w / 2, hy = box.h / h / 2; cx = clamp(cx, hx, 1 - hx); cy = clamp(cy, hy, 1 - hy); const ox = box.x + box.w / 2 - cx * w, oy = box.y + box.h / 2 - cy * h; out.set(-ox / w, -oy / h, w, h); return { ox, oy, k }; };
const full = () => ({ x: 0, y: 0, w: W, h: H });

/** Where the tube stands in every scene. x and y are parts of the screen, k is its length as a part of the screen's height. */
const poses = () => { const m = small(), at = view(new THREE.Vector4(), full(), m ? 0.62 : 0.5, 0.45, 1), px = (x) => (at.ox + x * at.k) / W, py = (y) => (at.oy + y * at.k) / H, inPhoto = { x: px(968), y: py(337), z: Math.PI / 2 + 0.012, turn: 0, k: (553 * at.k) / H };
  return [inPhoto, inPhoto, inPhoto, ...(m ? [{ x: .56, y: .37, z: -.16, turn: -.1, k: .54 }, { x: .84, y: .56, z: -.3, turn: .5, k: .4 }, { x: .9, y: .6, z: .24, turn: 1.1, k: .36 }, { x: .88, y: .42, z: .16, turn: .15, k: .46 }]
    : [{ x: .72, y: .53, z: -.2, turn: -.1, k: .8 }, { x: .505, y: .56, z: .13, turn: .5, k: .74 }, { x: .5, y: .55, z: -.12, turn: 1.4, k: .7 }, { x: .86, y: .56, z: .1, turn: .12, k: .74 }])]; };

let p = 0, last = 0, lag = 0, lastTilt = 0; const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
if (matchMedia('(hover: hover)').matches && !calm) addEventListener('pointermove', (e) => { mouse.tx = e.clientX / W - .5; mouse.ty = e.clientY / H - .5; });
const target = () => clamp(-story.getBoundingClientRect().top / (story.offsetHeight - H)) * (LAST + .35);
p = target();

function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  if (story.getBoundingClientRect().bottom < 0) { nav.classList.remove('on-photo', 'links-on-photo'); nav.classList.add('solid'); return; }
  const goal = target(); p = calm ? Math.round(goal) : p + (goal - p) * (1 - Math.exp(-dt * 6.5)); // the same calm follow on every screen speed
  mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 3)); mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 3));
  const m = small(), g = Math.max(W * .05, 20), open = smooth(.12, .85, p), start = m ? { x: g, y: 84, w: W - 2 * g, h: Math.max(120, Math.min(H * .44, H * .95 - 108 - texts[0].offsetHeight)) } : { x: W * .47, y: 92, w: W * .53 - g, h: H - 128 };
  const box = { x: mix(start.x, 0, open), y: mix(start.y, 0, open), w: mix(start.w, W, open), h: mix(start.h, H, open) };
  const K = poses(), shut = smooth(2.12, 2.6, p), t0 = K[2], len = t0.k * H, thin = len * .1, cut = { x: mix(box.x, t0.x * W - len * .46, shut), y: mix(box.y, t0.y * H - thin / 2, shut), w: mix(box.w, len * .92, shut), h: mix(box.h, thin, shut) };
  uniforms.rect.value.set(cut.x, cut.y, cut.w, cut.h); uniforms.radius.value = shut > 0 ? Math.min(cut.h / 2, shut * 260) : mix(26, 0, open);
  const push = smooth(.95, 1.95, p); view(uniforms.viewA.value, box, mix(mix(.78, m ? .74 : .5, open), .775, push), mix(.5, .47, push), 1 + p * .06 + push * 2.1);
  view(uniforms.viewB.value, full(), m ? .62 : .5, .45, 1 + (1 - smooth(1.4, 1.98, p)) * .35);
  uniforms.blend.value = smooth(1.5, 1.74, p); uniforms.paper.value = p > 2.6 ? 1 : 0; const quiet = 1 - smooth(1.5, 1.9, p);
  uniforms.pan.value.set((mouse.x * .02 + Math.sin(p * 2.4) * .012) * quiet, (mouse.y * .014) * quiet);
  sheet.visible = true;

  const i = clamp(Math.floor(p), 0, LAST - 1), f = smooth(i === 2 ? .56 : .3, 1, p - i), a = K[i], b = K[i + 1], v = (n) => mix(a[n], b[n], f), free = smooth(2.56, 3, p), k = (v('k') * H * unit) / tube.length;
  const idle = calm ? 0 : free, tilt = v('z') + (Math.sin(now / 2300) * .012 + mouse.x * .05) * idle, G = tube.group;
  G.position.set((v('x') - .5) * W * unit, (.5 - v('y')) * H * unit + Math.sin(now / 1900) * .035 * idle, 0); G.scale.setScalar(k);
  G.rotation.set(Math.sin(f * Math.PI) * .16 * free + mouse.y * .06 * idle, 0, tilt); tube.spin.rotation.y = v('turn') + (p - 3) * .16 * free + mouse.x * .25 * idle;
  tube.show(calm ? +(p >= 3) : smooth(2.0, 2.12, p)); tube.label(calm ? 1 : smooth(2.8, 3.06, p));
  lag += ((tilt - lastTilt) / dt * .1 - lag) * (1 - Math.exp(-dt * 5)); lastTilt = tilt; tube.liquid(clamp(lag, -.3, .3) + Math.sin(now / 900) * .006 * idle);
  tube.shadow.position.set(G.position.x + .42 * k, G.position.y - .3 * k, -1.2); tube.shadow.rotation.z = tilt; tube.shadow.scale.setScalar(k); tube.shadow.material.opacity = .3 * smooth(2.6, 2.95, p);

  texts.forEach((el, n) => { const d = p - n, o = n === 1 && d < 0 ? smooth(-.16, -.04, d) : n === 2 && d > 0 ? 1 - smooth(.06, .2, d) : 1 - smooth(.24, .46, Math.abs(d)); el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.opacity = o; el.style.transform = `translateY(calc(${el.classList.contains('w') || m ? '0%' : '-50%'} + ${(-d * 70).toFixed(1)}px))`; });
  objects.forEach((el) => { const n = +el.dataset.at, d = p - n, away = d < 0 ? smooth(.12, .72, -d) : n === LAST ? 0 : smooth(.28, .8, d), o = 1 - smooth(.72, 1, away); el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.opacity = o; const x = el.id === 'ph' ? '-50%' : '0px', y = el.id === 'a4' || (m && el.id === 'card') ? '0%' : '-50%'; el.style.transform = `perspective(1600px) translate(${x},${y}) translate3d(0,${(Math.sign(-d) * away * H * .5).toFixed(1)}px,${(-away * 160).toFixed(1)}px) rotateX(${(Math.sign(-d) * away * -16).toFixed(2)}deg)`; });
  nav.classList.toggle('on-photo', p > .72 && p < 2.24); nav.classList.toggle('links-on-photo', p > .4 && p < 2.24); nav.classList.toggle('solid', p > 2.7); renderer.render(scene, camera);
}
// Draw everything once before the first scroll, so nothing has to be prepared in the middle of the story
sheet.visible = false; tube.show(.6); tube.label(1); tube.liquid(0); renderer.render(scene, camera); tube.show(1); renderer.render(scene, camera); sheet.visible = true;
await Promise.all(objects.map((el) => el.decode?.().catch(() => {})));
requestAnimationFrame(frame);
