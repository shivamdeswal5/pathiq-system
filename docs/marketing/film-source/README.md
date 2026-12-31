# Film for the opening of the website

Free clips from Pexels, all by Gustavo Fring, downloaded 2026-12-30 with the founder's yes; the three used clips again on 2026-12-31 in 3840×2160, because Full HD looked blurred. The `.mp4` files stay out of git (95 MB).
On another computer, download them again from these pages in 4K (3840×2160) and give them the same names.

| File | Length | What happens | Use |
|---|---|---|---|
| [6290533.mp4](https://www.pexels.com/video/nurse-collecting-patient-s-blood-6290533/) | 19 s | A woman sits; a masked nurse prepares her arm | Scene 1, about 0–12 s. At about 6 s the patient looks into the camera: check it |
| [6290525.mp4](https://www.pexels.com/video/blood-extraction-close-up-6290525/) | 32 s | Close on the arm; the tube fills | Scene 2, a short part, because the needle shows |
| [6290542.mp4](https://www.pexels.com/video/blood-being-collected-in-test-tube-6290542/) | 24 s | The nurse pulls the filled purple-top tube out and lifts it (about 6–8 s) | Scene 3: the lifted tube becomes our 3D tube |
| [6290537.mp4](https://www.pexels.com/video/a-medical-practitioner-drawing-blood-from-a-patient-6290537/) | 13 s | A finger prick, not an arm | Not planned |

**License** ([read 2026-12-30](https://www.pexels.com/license/)): free to use and edit, no credit needed. Never suggest that these people recommend us. A search summary of
Pexels' terms says promoting a product may need the person's consent: read the full terms before launch.
Later, a film from the brother's lab (with written permission) can replace them.

**The first sketch (2026-12-31, from the Full HD clips):** 126 still frames made with Chrome, without ffmpeg, in `../proposal/film/`: `wide` for computers (3.0 MB), `tall` for phones (1.7 MB). `film.json` holds the time and the crop of every part.
Used: 6290533 from 6.2 to 14.4 s (after the look into the camera), 6290525 from 13.4 to 22.8 s, 6290542 from 5.7 to 7.24 s. The player is `../proposal/lib/film.js`.
Phones get a smaller version; people who ask for less motion get one still picture. Nothing heavy loads before the headline shows.

**On the website:** `node scripts/cut-website-film.mjs` makes the 161 frames in `labOS-web/public/story` from these clips: `wide` 1920×1080 (8.2 MB), `tall` 960×1296 (5 MB). Most of them load only after the first scroll. The player is `labOS-web/src/app/(home)/_components/story/engine/`.
The pictures of the app and the sample report come from `node scripts/take-website-pictures.mjs`, beside a running `scripts/start-local-demo.sh`.
