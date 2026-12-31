import * as THREE from 'three';
import { makeTube, studio } from './tube2.js';
import { loadFilm } from './film.js';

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

// Film: one full-screen sheet that also paints the paper. Every place in it is given in pixels of the 1920 x 1080 clip.
const film = await loadFilm(small() ? 'tall' : 'wide'), [chair, filling, lift] = film.parts;
const vec4 = () => ({ value: new THREE.Vector4() });
const uniforms = { a: { value: film.slot() }, b: { value: film.slot() }, viewA: vec4(), viewB: vec4(), rect: vec4(), size: { value: new THREE.Vector2() }, radius: { value: 0 }, blend: { value: 0 }, paper: { value: 0 }, shade: { value: 0 }, color: { value: new THREE.Color('#eef3f3') }, dark: { value: new THREE.Color('#06323a') } };
const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, toneMapped: false,
  vertexShader: 'varying vec2 s; void main(){ s = uv; gl_Position = vec4(position.xy, 1., 1.); }',
  fragmentShader: `varying vec2 s; uniform sampler2D a, b; uniform vec4 viewA, viewB, rect; uniform vec2 size; uniform float radius, blend, paper, shade; uniform vec3 color, dark;
    void main(){ vec2 at = vec2(s.x, 1. - s.y), px = at * size, h = rect.zw * .5, q = abs(px - rect.xy - h) - h + radius; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius;
      vec3 c = mix(texture2D(a, (px - viewA.xy) / viewA.zw).rgb, texture2D(b, (px - viewB.xy) / viewB.zw).rgb, blend);
      float low = smoothstep(.2, .8, at.y) * (size.x > size.y ? 1. - smoothstep(.3, .85, at.x) : 1.); c = mix(c, dark, low * shade);
      gl_FragColor = vec4(mix(color, c, (1. - smoothstep(-.7, .7, d)) * (1. - paper)), 1.);
      #include <colorspace_fragment>
    }` }));
sheet.frustumCulled = false; sheet.renderOrder = -10; scene.add(sheet);

let W, H, unit; // unit: world units in one pixel at the tube
const size = () => { W = stage.clientWidth; H = stage.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.5 : 1.75)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); unit = (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z) / H; uniforms.size.value.set(W, H); };
addEventListener('resize', size); size();

// Lays a part of the film over a box: `cx, cy` is the point of the clip in the middle, `zoom` 1 just fills the box
const view = (out, box, [x, y, w, h], cx, cy, zoom) => {
  const k = Math.max(box.w / w, box.h / h) * zoom, hx = box.w / k / 2, hy = box.h / k / 2; cx = clamp(cx, x + hx, x + w - hx); cy = clamp(cy, y + hy, y + h - hy);
  const ox = box.x + box.w / 2 - cx * k, oy = box.y + box.h / 2 - cy * k; out.set(ox + x * k, oy + y * k, w * k, h * k); return { ox, oy, k };
};
const full = () => ({ x: 0, y: 0, w: W, h: H });

// The camera and the time in each part. `from` and `to` are places in the story; the parts overlap while one fades into the next.
const CUT = .05, HAND = 2.24, shots = [
  { part: chair, from: 0, to: 1.46, look: (box, t, out, open) => { const m = W < H, near = smooth(m ? .66 : .35, 1, t); view(out, box, chair.crop, mix(mix(m ? 600 : 800, m ? 690 : 960, open), m ? 1010 : 1080, near), mix(540, 640, near), 1 + near * .28); } },
  { part: filling, from: 1.46 - CUT, to: 1.9, look: (box, t, out) => view(out, box, filling.crop, small() ? 1390 : mix(1210, 1290, t), mix(545, 580, t), 1 + t * .14) },
  { part: lift, from: 1.9 - CUT, to: HAND, look: (box, t, out) => view(out, box, lift.crop, small() ? 1147 : 1160, mix(400, 320, smooth(.2, 1, t)), small() ? 1 : 1 + smooth(.1, 1, t) * .36) },
];
// In the last frame the real tube has its middle at 1147, 293, is 356 pixels long and leans 16.7 degrees
const TUBE = { x: 1147, y: 293, long: 356, z: Math.PI / 2 - .291 };

/** Where the tube stands in every scene. x and y are parts of the screen, k is its length as a part of the screen's height. */
const poses = () => { const m = small(), spot = shots[2].look(full(), 1, new THREE.Vector4()), inPhoto = { x: (spot.ox + TUBE.x * spot.k) / W, y: (spot.oy + TUBE.y * spot.k) / H, z: TUBE.z, turn: 0, k: (TUBE.long * spot.k) / H };
  return [inPhoto, inPhoto, inPhoto, ...(m ? [{ x: .56, y: .37, z: -.16, turn: -.1, k: .54 }, { x: .84, y: .56, z: -.3, turn: .5, k: .4 }, { x: .9, y: .6, z: .24, turn: 1.1, k: .36 }, { x: .88, y: .42, z: .16, turn: .15, k: .46 }]
    : [{ x: .72, y: .53, z: -.2, turn: -.1, k: .8 }, { x: .505, y: .56, z: .13, turn: .5, k: .74 }, { x: .5, y: .55, z: -.12, turn: 1.4, k: .7 }, { x: .86, y: .56, z: .1, turn: .12, k: .74 }])]; };

let p = 0, last = 0, lag = 0, lastTilt = 0; const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
if (matchMedia('(hover: hover)').matches && !calm) addEventListener('pointermove', (e) => { mouse.tx = e.clientX / W - .5; mouse.ty = e.clientY / H - .5; });
// The film gets 45% of the way, because it needs more scroll than a scene that only moves the tube
const target = () => { const q = clamp(-story.getBoundingClientRect().top / (story.offsetHeight - H)); return q < .45 ? (q / .45) * 2.6 : 2.6 + ((q - .45) / .55) * (LAST + .35 - 2.6); };
let opening = calm ? 1 : 0; // the film starts by itself, so nobody takes the first view for a photo
p = target();

const clock = (s) => clamp((p - s.from) / (s.to - s.from));
function playFilm(box, open, dt) {
  opening = Math.min(1, opening + dt / 3.2);
  const at = (s) => { const t = clock(s), start = s === shots[0] ? .24 * (1 - (1 - opening) ** 2) : 0; return s.part.first + mix(start, 1, t) * (s.part.last - s.part.first); };
  const now = shots.findLast((s) => p >= s.from) ?? shots[0], before = shots[shots.indexOf(now) - 1], fade = before && p < before.to;
  if (fade) { // one part fades into the next while both keep moving
    const i = Math.round(at(before)), j = Math.round(at(now)); film.show(0, i); film.show(1, j); film.tidy([i, j]); uniforms.blend.value = smooth(now.from, before.to, p);
    before.look(box, clock(before), uniforms.viewA.value, open); now.look(box, clock(now), uniforms.viewB.value, open);
  } else { // between two frames, mix them: this keeps slow scrolling smooth
    const f = at(now), i = Math.floor(f), j = Math.min(i + 1, now.part.last); film.show(0, i); film.show(1, j); film.tidy([i]); uniforms.blend.value = smooth(.25, .75, f - i);
    now.look(box, clock(now), uniforms.viewA.value, open); uniforms.viewB.value.copy(uniforms.viewA.value);
  }
}

function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  if (story.getBoundingClientRect().bottom < 0) { nav.classList.add('solid'); return; }
  const goal = target(); p = calm ? Math.round(goal) : p + (goal - p) * (1 - Math.exp(-dt * 6.5)); // the same calm follow on every screen speed
  mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 3)); mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 3));
  const m = small(), g = Math.max(W * .05, 20), open = smooth(.12, .85, p), start = m ? { x: g, y: 84, w: W - 2 * g, h: Math.max(120, Math.min(H * .44, H * .95 - 108 - texts[0].offsetHeight)) } : { x: W * .47, y: 92, w: W * .53 - g, h: H - 128 };
  const box = { x: mix(start.x, 0, open), y: mix(start.y, 0, open), w: mix(start.w, W, open), h: mix(start.h, H, open) };
  const K = poses(), done = smooth(HAND + .06, 2.6, p);
  uniforms.rect.value.set(box.x, box.y, box.w, box.h); uniforms.radius.value = mix(26, 0, open);
  uniforms.paper.value = done; uniforms.shade.value = .82 * Math.max(smooth(.66, .82, p) * (1 - smooth(1.26, 1.46, p)), smooth(1.78, 1.92, p) * (1 - done));
  if (done < 1) playFilm(box, open, dt);
  sheet.visible = true;

  const i = clamp(Math.floor(p), 0, LAST - 1), f = smooth(i === 2 ? .56 : .3, 1, p - i), a = K[i], b = K[i + 1], v = (n) => mix(a[n], b[n], f), free = smooth(2.56, 3, p), k = (v('k') * H * unit) / tube.length;
  const idle = calm ? 0 : free, tilt = v('z') + (Math.sin(now / 2300) * .012 + mouse.x * .05) * idle, G = tube.group;
  G.position.set((v('x') - .5) * W * unit, (.5 - v('y')) * H * unit + Math.sin(now / 1900) * .035 * idle, 0); G.scale.setScalar(k);
  G.rotation.set(Math.sin(f * Math.PI) * .16 * free + mouse.y * .06 * idle, 0, tilt); tube.spin.rotation.y = v('turn') + (p - 3) * .16 * free + mouse.x * .25 * idle;
  tube.show(calm ? +(p >= 3) : film.ended() || done === 1 ? smooth(HAND, HAND + .07, p) : 0); tube.label(calm ? 1 : smooth(2.8, 3.06, p));
  lag += ((tilt - lastTilt) / dt * .1 - lag) * (1 - Math.exp(-dt * 5)); lastTilt = tilt; tube.liquid(clamp(lag, -.3, .3) + Math.sin(now / 900) * .006 * idle);
  tube.shadow.position.set(G.position.x + .42 * k, G.position.y - .3 * k, -1.2); tube.shadow.rotation.z = tilt; tube.shadow.scale.setScalar(k); tube.shadow.material.opacity = .3 * smooth(2.6, 2.95, p);

  texts.forEach((el, n) => { const d = p - n, o = n === 1 && d < 0 ? smooth(-.16, -.04, d) : n === 2 && d < 0 ? smooth(-.16, -.05, d) : n === 2 && d > 0 ? 1 - smooth(.06, .2, d) : 1 - smooth(.24, .46, Math.abs(d)); el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.opacity = o; el.style.transform = `translateY(calc(${el.classList.contains('w') || m ? '0%' : '-50%'} + ${(-d * 70).toFixed(1)}px))`; });
  objects.forEach((el) => { const n = +el.dataset.at, d = p - n, away = d < 0 ? smooth(.12, .72, -d) : n === LAST ? 0 : smooth(.28, .8, d), o = 1 - smooth(.72, 1, away); el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.opacity = o; const x = el.id === 'ph' ? '-50%' : '0px', y = el.id === 'a4' || (m && el.id === 'card') ? '0%' : '-50%'; el.style.transform = `perspective(1600px) translate(${x},${y}) translate3d(0,${(Math.sign(-d) * away * H * .5).toFixed(1)}px,${(-away * 160).toFixed(1)}px) rotateX(${(Math.sign(-d) * away * -16).toFixed(2)}deg)`; });
  nav.classList.toggle('solid', p > 2.7); renderer.render(scene, camera);
}
// Draw everything once before the first scroll, so nothing has to be prepared in the middle of the story
sheet.visible = false; tube.show(.6); tube.label(1); tube.liquid(0); renderer.render(scene, camera); tube.show(1); renderer.render(scene, camera); sheet.visible = true;
await Promise.all(objects.map((el) => el.decode?.().catch(() => {})));
requestAnimationFrame(frame);
