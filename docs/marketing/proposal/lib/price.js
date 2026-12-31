import * as THREE from 'three';
import { makeTube, studio } from './tube2.js';

const $ = (id) => document.getElementById(id), rupees = (n, d = 0) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: d, maximumFractionDigits: d });
const STEPS = [5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 100, 150, 200, 250, 300, 350, 400], DAYS = 25;
const PLANS = [
  { name: 'Starter', month: 499, year: 4990, people: 2, samples: 1250, adds: 'Samples, stickers, results, signing, reports, bills and your doctors' },
  { name: 'Growth', month: 999, year: 9990, people: 6, samples: 2000, adds: 'Everything in Starter, tests you send to other labs, and what the lab spends' },
  { name: 'Scale', month: 1999, year: 19990, people: 20, samples: 10000, adds: 'Everything in Growth, and home visits from booking to the lab' },
];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, slider = $('s'), zones = [...document.querySelectorAll('.zone')];
let people = 2, shown;

$('rows').innerHTML = PLANS.map((p) => `<li><h3>${p.name}</h3><p class="quiet">Up to ${p.people} people<br>${p.samples.toLocaleString('en-IN')} samples a month</p><p class="adds">${p.adds}</p><p><b></b><span class="quiet"></span></p><span class="tag">Fits you</span></li>`).join('');

function update() {
  const daily = STEPS[slider.valueAsNumber], monthly = daily * DAYS, year = $('year').checked;
  // The smallest plan for each thing the lab told us; the biggest of them decides, and we say why
  const needs = [
    [PLANS.findIndex((p) => monthly <= p.samples), `${daily} samples a day fit in it.`],
    [PLANS.findIndex((p) => people <= p.people), `It has room for ${people} people.`],
    [$('out').checked ? 1 : 0, 'It has the tests you send to other labs.'],
    [$('home').checked ? 2 : 0, 'It has home visits.'],
  ];
  const at = Math.max(...needs.map(([i]) => i)), plan = PLANS[at], reason = needs.find(([i]) => i === at)[1], price = year ? plan.year : plan.month;
  slider.style.setProperty('--at', `${(slider.valueAsNumber / 16) * 100}%`); slider.setAttribute('aria-valuetext', `${daily} samples a day`);
  $('count').textContent = daily; $('people').textContent = people; $('less').disabled = people === 1; $('plus').disabled = people === 20;
  $('name').textContent = plan.name; $('per').textContent = year ? 'a year. You pay for 10 months, not 12' : 'a month';
  $('why').textContent = `${reason} About ${rupees((year ? price / 12 : price) / monthly, 2)} for each sample.`;
  if (shown !== price) { $('n').textContent = rupees(price); if (shown && !calm) $('n').animate([{ opacity: 0, transform: 'translateY(.18em)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); shown = price; }
  zones.forEach((z, i) => z.classList.toggle('on', i === at));
  [...$('rows').children].forEach((li, i) => { li.classList.toggle('on', i === at); li.querySelector('b').textContent = rupees(year ? PLANS[i].year : PLANS[i].month); li.querySelector('b + span').textContent = year ? 'a year' : 'a month'; });
}
document.addEventListener('input', update);
for (const [id, by] of [['less', -1], ['plus', 1]]) $(id).addEventListener('click', () => { people += by; update(); });
update();

// The white part starts narrower and grows while it slides over the scene
const over = $('over'), grow = () => { const t = Math.min(1, Math.max(0, 1 - over.getBoundingClientRect().top / innerHeight)); const s = calm || innerWidth <= 900 ? 1 : .86 + .14 * Math.min(1, t * 1.25); over.style.transform = s === 1 ? '' : `scale(${s})`; over.style.borderRadius = s === 1 ? '0' : '36px 36px 0 0'; };
const every = document.querySelector('.every'), tint = () => document.querySelector('.nav').classList.toggle('white', over.getBoundingClientRect().top < 40 && every.getBoundingClientRect().bottom > 40);
addEventListener('scroll', tint, { passive: true }); addEventListener('scroll', grow, { passive: true }); addEventListener('resize', grow); grow();

// The tube of the story, standing still. Its level is the number of samples.
const canvas = $('c'), box = canvas.parentElement, renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.toneMapping = THREE.NeutralToneMapping; renderer.localClippingEnabled = true;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, .1, 60); camera.position.z = 15; scene.background = new THREE.Color('#eef3f3'); scene.environment = studio(renderer);
const key = new THREE.DirectionalLight('#ffffff', 1.7); key.position.set(3, 5, 6); scene.add(key);
const tube = makeTube(renderer, { clear: innerWidth > 900 }); scene.add(tube.group, tube.shadow); tube.label(0);
const TALL = .85, level = (step) => .07 + .88 * (step / 16); // part of the inside that is full
let W, H, k;
const size = () => { W = box.clientWidth; H = box.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  const unit = (2 * Math.tan((camera.fov * Math.PI) / 360) * 15) / H; k = Math.min((H * TALL * unit) / tube.length, (W * .62 * unit) / 1.24); tube.group.scale.setScalar(k);
  tube.shadow.scale.setScalar(k); tube.shadow.position.set(.36 * k, -.28 * k, -1.2); tube.shadow.material.opacity = .3;
  const y = (fill) => H / 2 - ((-2.7 + 4.27 * fill) * k) / unit, ends = [0, level(6.5), level(9.5), 1]; // where the plans end on the glass
  zones.forEach((z, i) => { z.style.top = `${y(ends[i + 1]) + 3}px`; z.style.height = `${y(ends[i]) - y(ends[i + 1]) - 6}px`; z.style.left = `${W / 2 + (.86 * k) / unit}px`; }); };
new ResizeObserver(size).observe(box); size();

// With a mouse the blood itself can be pulled up and down
const pull = (e) => { const r = box.getBoundingClientRect(), part = 1 - (e.clientY - r.top - H * .27) / (H * .67); slider.value = Math.round(part * 16); update(); };
canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { canvas.setPointerCapture(e.pointerId); pull(e); } }); canvas.addEventListener('pointermove', (e) => { if (canvas.hasPointerCapture(e.pointerId)) pull(e); });

let fill = calm ? level(4) : 0, speed = 0, last = 0;
renderer.setAnimationLoop((now) => {
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (over.getBoundingClientRect().top <= 0) return;
  const goal = level(slider.valueAsNumber), before = fill; fill = calm ? goal : fill + (goal - fill) * (1 - Math.exp(-dt * 5)); speed += ((fill - before) / dt - speed) * (1 - Math.exp(-dt * 6));
  tube.spin.rotation.y = calm ? 0 : now / 9000; tube.liquid(calm ? 0 : Math.sin(now / 170) * Math.min(.16, Math.abs(speed) * .35) + Math.sin(now / 900) * .008, Math.min(.98, Math.max(.01, fill)));
  renderer.render(scene, camera);
});
