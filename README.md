# Presentation Maker — Vite baseline

## Current migration stage

Stage 1 only: the original single-file application has been transferred into a Vite project.
The original application JavaScript and CSS are kept intact; this is not yet the modular refactor.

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

The Vite `base: "./"` setting is intended to support GitHub Pages project-site paths.

## Fonts

Local Cairo Regular files are stored in `src/font/`:
- `Cairo-Regular.woff2` (preferred)
- `Cairo-Regular.ttf` (fallback)

Both uploaded files identify as the Cairo Regular face (weight 400). The CSS uses the local font and no longer requests Cairo from Google Fonts.

## Protected reference

`reference/original-v112.html` is an untouched copy of the uploaded v112 source for comparison.
Do not edit it during migration.

## Compatibility safeguards

- Existing `window.SIYBContent` API is retained.
- Existing localStorage keys and serialized data formats are retained.
- Existing JavaScript logic is not split into modules yet.
- Flowchart, drag, undo/redo, backup, and editor logic are unchanged at this stage.

## Next stage

Run the baseline and compare it with the original before moving data, state, storage, editor, and flowchart code into separate modules.
