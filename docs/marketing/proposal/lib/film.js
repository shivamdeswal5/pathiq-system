import * as THREE from 'three';

/**
 * Film that follows the scroll, as still frames. The files stay packed in memory and only the frames near the
 * current one are unpacked, because all of them together would need hundreds of megabytes.
 */
export async function loadFilm(size) {
  const { count, parts } = await (await fetch('film/film.json')).json();
  const packed = new Array(count), open = new Map(), waiting = new Set(), slots = [];
  const fetchFrame = async (i) => { packed[i] ??= await (await fetch(`film/${size}/${String(i).padStart(3, '0')}.webp`)).blob(); };
  const unpack = async (i) => {
    if (!packed[i] || open.has(i) || waiting.has(i)) return;
    waiting.add(i); open.set(i, await createImageBitmap(packed[i])); waiting.delete(i);
  };
  await fetchFrame(0); await unpack(0);

  // The last frame first, because the 3D tube takes over from it. Then every 8th, and then the ones between, so an early scroll already has a rough film
  (async () => {
    const order = [8, 4, 2, 1].flatMap((step) => [...Array(count).keys()].filter((i) => i % step === 0)), queue = [...new Set([count - 1, ...order])];
    await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) await fetchFrame(queue.shift()).catch(() => {}); })); // a missing frame is skipped: the nearest one shows
  })();

  const nearest = (i) => { let best = 0, gap = Infinity; for (const k of open.keys()) if (Math.abs(k - i) < gap) { gap = Math.abs(k - i); best = k; } return best; };
  const slot = () => { const t = new THREE.Texture(open.get(0)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; slots.push({ t, shown: 0 }); return t; };

  return {
    parts: parts.map((p) => ({ ...p, crop: p[size], last: p.first + p.times.length - 1 })), slot,
    /** True once the frame that the 3D tube takes over from is on the screen. */
    ended: () => slots[0].shown === count - 1,
    /** Puts frame `i` (or the nearest one that is ready) into a slot. */
    show(n, i) {
      for (let d = 0; d <= 7; d++) { if (i + d < count) unpack(i + d); if (i - d >= 0) unpack(i - d); }
      const k = nearest(i), s = slots[n]; if (s.shown !== k) { s.t.image = open.get(k); s.t.needsUpdate = true; s.shown = k; }
    },
    tidy(wanted) { for (const k of open.keys()) if (k && !wanted.some((i) => Math.abs(i - k) < 14) && !slots.some((s) => s.shown === k)) { open.get(k).close(); open.delete(k); } },
  };
}
