# Presentation Maker — gradual migration

## Current migration stage

- **Stage 1:** Transfer the original single-file application into a Vite project, preserve the original reference, and configure GitHub Pages deployment.
- **Stage 2:** Introduce an isolated browser-storage adapter while keeping the legacy application as a classic script.

This remains a gradual migration. The presentation/editor logic has not been split into modules yet.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite uses `base: "./"` for GitHub Pages project-site paths. The GitHub Actions workflow builds the app and deploys the `dist` directory.

## Fonts

Local Cairo Regular files are stored in `src/font/`:
- `Cairo-Regular.woff2` (preferred)
- `Cairo-Regular.ttf` (fallback)

Both supplied files identify as Cairo Regular (weight 400).

## Protected reference

`reference/original-v112.html` is an untouched copy of the uploaded v112 source. Do not edit it during migration.

## Compatibility safeguards

- Existing `window.SIYBContent` API is retained.
- Existing localStorage keys and serialized payloads are retained.
- `public/js/storage.js` wraps browser storage access; it does not rename keys or transform stored data.
- `public/js/app.js` remains a classic script to preserve legacy global behavior and avoid module-scope collisions.
- Flowchart, drag, undo/redo, backup, and editor logic remain in the legacy application file for now.

## Next stage

After regression checks, identify and isolate the slide data/state boundary before moving editor and flowchart features. Each extraction must preserve existing behavior and storage compatibility.
