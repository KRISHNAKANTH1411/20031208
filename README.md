# Project Doramii — The Little Universe

A mobile-friendly birthday webpage for Papaoww. The design uses a dreamy sky-blue, lavender and pink galaxy palette.

## Run locally
1. Open this folder in VS Code.
2. Run `npm install`, then `npm run dev` in the terminal.
3. Open the local URL Vite prints. Draw and release the bow; after the birthday film finishes, the page continues into the Little Universe.

## Add your own media
- Music: the page uses `assets/audio/hbd.mp3`.
- Video phase: the page plays these files from `assets/videos/` in order:
  1. `1 heart throw.mp4`
  2. `2 desion never regert.mp4`
  3. `3 unna vida pala neram.mp4`
  4. `4 ethana thanima.mp4`
  5. `5 velli kolusu.mp4`
  6. `6 annana thalatum.mp4`
- After completing the video phase, the Back button reveals `Tap Here`, which opens a separate, interactive and silent fireworks experience.
- Music starts only after the visitor taps Sound off/on because browsers generally block autoplay.

## Personalise
Edit `index.html` to change the sample letter and wishes. Add only real shared memories; replace generic copy with your own words. Do not publish private or sensitive information.

## Add stickers
Place sticker image files in `assets/stickers/`. The reusable styles in `css/stickers.css` provide responsive sizing, corner/custom positioning, non-interactive pointer behavior, and optional gentle floating. Add a sticker only after specifying its filename, section, position, size, and animation.

## Publish with GitHub Pages
Create a GitHub repository, upload the contents of this folder, then open Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Structure
```text
Project-Doramii/
├── index.html
├── css/style.css
├── js/galaxy.js
├── js/main.js
├── birthday-gift/      (interactive opening film)
├── assets/audio/       (hbd.mp3)
├── assets/videos/     (six ordered personal MP4s)
└── assets/images/      (optional photos)
```
Fonts load from Google Fonts; fallback fonts are provided. The page supports reduced-motion preferences.
