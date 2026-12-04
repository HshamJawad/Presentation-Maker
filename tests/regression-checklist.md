# Regression checklist

## Automated integration checks (`npm test`)
- [ ] Runtime dependencies load before `app.js` in the expected order
- [ ] Source and public copies of runtime scripts are byte-identical
- [ ] The protected original reference retains its expected Git blob hash
- [ ] Baseline slides, identity, collection, and history contracts pass
- [ ] Version-2 state and version-3 backup formats remain stable
- [ ] Navigation validates destinations and invokes lifecycle callbacks
- [ ] Flowchart normalization and SVG rendering contracts pass
- [ ] Calculation engine arithmetic and public API remain stable


Compare the Vite application with `reference/original-v112.html`.

## Core presentation
- [ ] Initial load and all 39 original slides render
- [ ] Slide 1 cover title and final slide title match the baseline
- [ ] Slide navigation and index
- [ ] Navigation rejects invalid destinations without changing the active slide
- [ ] TOC controller loads before app.js and exposes PresentationTOC.create
- [ ] Editor zoom controller loads before app.js and exposes PresentationEditorZoom.create
- [ ] Edit-mode controller loads before app.js and exposes PresentationEditMode.create
- [ ] Floating-tools controller loads before app.js and exposes PresentationFloatingTools.create
- [ ] Flowchart-model controller loads before app.js and exposes PresentationFlowchartModel with palettes, createDefault, and clean
- [ ] Flowchart SVG controller loads after the model and before app.js and exposes PresentationFlowchartSvg.create
- [ ] Flowchart SVG renderer preserves preview/slide classes, node and edge selection attributes, labels, arrow markers, inline editing, and drag alignment guides
- [ ] Floating sequence and element toolbars move into the shared body portal in edit mode
- [ ] Floating toolbars stay anchored above their elements and clipped to the visible stage viewport
- [ ] Floating toolbars hide when the TOC opens or their anchor leaves the visible stage
- [ ] Scroll, resize, visual viewport, and fullscreen changes reposition floating toolbars
- [ ] Floating toolbar buttons remain interactive and their original event handlers survive portal movement
- [ ] Edit/presentation mode buttons toggle the original body classes and toolbar visibility
- [ ] Entering edit mode restores final numeric counter values and cancels pending sequence timers
- [ ] Exiting edit mode closes the TOC and restores presentation-mode controls
- [ ] Inline editing state remains available to keyboard, TOC, zoom, and content-editing handlers
- [ ] Navigation clears pending sequence timers and resets destination sequence progress
- [ ] Same-slide navigation retains its refresh behavior
- [ ] Previous/Next buttons and sequence-step navigation remain functional
- [ ] Branding and design settings render correctly
- [ ] Responsive layout on desktop, tablet, and mobile

## Data and state
- [ ] `window.PresentationSlideData` is available before the app runtime
- [ ] Baseline slide count remains 39 and order is unchanged
- [ ] Existing `window.SIYBContent` API remains available
- [ ] Add, duplicate, reorder, paste, and delete slides
- [ ] Slide collection operations keep slide objects and IDs aligned
- [ ] Deleting the final remaining slide is prevented
- [ ] Invalid insertion/removal/duplication indexes are rejected safely
- [ ] Reordering preserves the identity attached to each slide
- [ ] Slide IDs remain stable through reorder and reload
- [ ] New and duplicated slides receive unique sequential `slide-N` IDs
- [ ] Invalid ID alignment is repaired without changing slide content
- [ ] Reset All restores the original `slide-1` through `slide-39` identities
- [ ] Undo and redo restore slide content and structure
- [ ] History limit remains 40 snapshots
- [ ] Undo and redo work after add, delete, reorder, content edits, tables, images, and flowchart changes
- [ ] Reset All clears both undo and redo history

## Editing
- [ ] Inline editing and automatic save
- [ ] Cards, bullets, steps, and editable blocks
- [ ] Tables: add/edit/delete rows and columns
- [ ] Images: add, resize, delete, persistence

## Visuals and flowcharts
- [ ] Visuals: progress, counter, comparison, gauge
- [ ] Flowchart model preserves default nodes, node types, colors, coordinate bounds, edge validation, and text limits
- [ ] Flowchart modal: add/edit/save/delete
- [ ] Flowchart SVG drag, node selection, links, branches, colors
- [ ] Flowchart auto-layout and edge controls

## Persistence and backup
- [ ] Existing `siyb-cost-content-edits-v1` data loads without migration or loss
- [ ] Version-2 saved slide state decodes and re-encodes without changing its schema
- [ ] Version-1 content-only edits remain supported
- [ ] Version-3 JSON backup export/import retains slides, IDs, next ID, and branding
- [ ] Invalid or empty version-2 state falls back to the baseline without deleting saved data
- [ ] GitHub Pages returns HTTP 200 for `/js/storage.js`, `/js/slide-data.js`, `/js/history.js`, and `/js/app.js`
- [ ] Navigation, index, edit mode, and Undo/Redo respond after a clean page reload
- [ ] Empty or malformed saved slide arrays are rejected without deleting the saved value
- [ ] If saved slide state is empty, the original 39-slide baseline renders instead of a blank stage
- [ ] Slide edits and slide structure persist after reload
- [ ] Branding and design settings persist after reload
- [ ] Export JSON and import JSON backup
- [ ] Removing/resetting content still uses the existing storage key
- [ ] Application remains usable if browser storage is unavailable or quota is exceeded

## Deployment
- [ ] `npm run build` completes
- [ ] GitHub Actions deployment succeeds
- [ ] Published GitHub Pages site loads CSS, Cairo font, storage adapter, slide data, and app script
- [ ] Production site passes the core presentation, editing, and persistence checks
