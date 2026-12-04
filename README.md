# Presentation Maker — gradual migration

## Migration stages

- **Stage 1:** Transfer the original single-file application into a Vite project, preserve the original reference, and configure GitHub Pages deployment.
- **Stage 2:** Introduce an isolated browser-storage adapter while keeping the legacy application as a classic script.
- **Stage 3A:** Extract the immutable 39-slide baseline dataset into `public/js/slide-data.js`, loaded before the legacy runtime.
- **Stage 3B:** Extract undo/redo stack management into `public/js/history.js`; application slide state and snapshot contents remain owned by `app.js`.
- **Stage 3C:** Extract slide-state validation and serialization into `public/js/slide-state.js`, preserving localStorage version 2 and backup version 3 formats.
- **Stage 3D:** Centralize slide ID creation, allocation, alignment checks, and next-ID calculation in `public/js/slide-identity.js` while preserving the existing `slide-N` ID format.
- **Stage 3E:** Extract aligned slide collection insertion, removal, duplication, and reordering into `public/js/slide-collection.js`; rendering, persistence, history, and visual metadata remain application responsibilities.
- **Stage 4A:** Extract DOM slide-section construction into `public/js/slide-renderer.js`; navigation, active-slide state, editing, animation, and fit behavior remain in `app.js`.
- **Stage 4B:** Extract destination validation and slide-change lifecycle into `public/js/navigation.js`; sequence progression, rendering, and UI controls remain application responsibilities.
- **Stage 4C:** Extract Table of Contents rendering and tile interactions into `public/js/toc.js`; slide state, navigation, reorder operations, and mutations remain application responsibilities.
- **Stage 4D:** Extract editor zoom state, toolbar markup, and zoom input/keyboard/wheel interactions into `public/js/editor-zoom.js`; slide rendering and floating-toolbar positioning remain application callbacks.
- **Stage 4E:** Extract edit-mode transitions and their UI lifecycle into `public/js/edit-mode.js`; the application retains the `inlineEditing` state, counter restoration, and sequence-timer ownership through injected callbacks.
- **Stage 4F:** Extract the floating editor-toolbar portal, viewport positioning, and scroll/resize/fullscreen refresh lifecycle into `public/js/floating-tools.js`; toolbar creation, editing actions, and application state remain in `app.js`.
- **Stage 4G1:** Extract the flowchart default data, node palette, and data normalization into `public/js/flowchart-model.js`; retain compatibility wrappers.
- **Stage 4G2:** Extract SVG node/edge markup and rendering into `public/js/flowchart-svg.js`; inject escaping and current editor selection/drag state while retaining the `renderFlowchartSvg()` application wrapper.
- **Stage 4G3:** Extract the interactive flowchart modal editor into `public/js/flowchart-editor.js` while preserving application compatibility functions.
- **Stage 4H:** Extract transfer, import, export, and backup UI lifecycle into `public/js/transfer-backup.js` while preserving the existing `window.SIYBContent` data API.
- **Stage 4I:** Extract the calculation engine, formalize classic-script dependency order, and add Node.js integration smoke tests.

This is a gradual migration. Mutable slide state, rendering, editing, history, and flowchart logic remain in `public/js/app.js` until their boundaries can be extracted safely.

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
- `public/js/storage.js` wraps browser storage access without renaming keys or transforming stored data.
- `public/js/slide-data.js` provides the original 39-slide baseline through `window.PresentationSlideData`.
- `public/js/app.js` remains a classic script to preserve legacy global behavior and avoid module-scope collisions.
- Mutable slide state, rendering, flowchart, drag, undo/redo, backup, and editor logic remain in the legacy application file for now.

## Phase 4G3 — Flowchart editor extraction

- `js/flowchart-editor.js` owns the interactive flowchart modal lifecycle, node/edge form editing, preview rendering, node dragging, automatic layout, and save validation.
- `js/app.js` retains compatibility entry points (`openFlowchartModal`, `closeFlowchartModal`, `saveFlowchartModal`) and supplies application callbacks for slide lookup and `SIYBContent` mutations.
- The editor controller is loaded after the flowchart model/SVG renderer and before the application script.
- The direct-on-slide flowchart interactions remain in the application layer in this stage to preserve their existing selection, branch, connector, drag, and toolbar behavior.

## Phase 4H — transfer, import, export, and backup extraction

- `public/js/transfer-backup.js` owns the user-triggered JSON export, file import, confirmation, status feedback, and file-input lifecycle.
- The controller delegates data validation and mutation to the unchanged `window.SIYBContent.exportJSON()` and `window.SIYBContent.importJSON()` APIs.
- `js/app.js` retains the application callbacks and all legacy content/state ownership; the original reference file remains untouched.
- `js/app.js` and `public/js/app.js` must remain byte-identical.

## Phase 4I — dependency review and integration checks

- `public/js/calculation-engine.js` exposes the existing `window.SIYBCalculationEngine` API before `app.js` loads.
- The redundant legacy calculator declaration was removed; the live calculator keeps the same calculation result and DOM feedback.
- `npm test` runs built-in Node.js integration smoke tests without adding runtime dependencies.
- GitHub Actions runs the smoke tests before the Vite production build.
- `js/app.js` and `public/js/app.js` remain byte-identical classic scripts; `reference/original-v112.html` remains protected.

## Final regression scope

Run `npm test` and `npm run build`. Then complete the manual checks in `tests/regression-checklist.md`, especially slide editing, undo/redo, flowchart interactions, import/export, and reload persistence. Automated smoke tests do not replace browser-level acceptance testing.
