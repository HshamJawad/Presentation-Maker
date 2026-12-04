# Regression checklist

Compare the Vite application with `reference/original-v112.html`.

## Core presentation
- [ ] Initial load and all original slides render
- [ ] Slide navigation and index
- [ ] Branding and design settings render correctly
- [ ] Responsive layout on desktop, tablet, and mobile

## Editing
- [ ] Inline editing and automatic save
- [ ] Add, duplicate, reorder, paste, and delete slides
- [ ] Undo and redo
- [ ] Cards, bullets, steps, and editable blocks
- [ ] Tables: add/edit/delete rows and columns
- [ ] Images: add, resize, delete, persistence

## Visuals and flowcharts
- [ ] Visuals: progress, counter, comparison, gauge
- [ ] Flowchart modal: add/edit/save/delete
- [ ] Flowchart SVG drag, node selection, links, branches, colors
- [ ] Flowchart auto-layout and edge controls

## Persistence and backup
- [ ] Existing `siyb-cost-content-edits-v1` data loads without migration or loss
- [ ] Slide edits and slide structure persist after reload
- [ ] Branding settings persist after reload
- [ ] Design settings persist after reload
- [ ] Export JSON and import JSON backup
- [ ] Removing/resetting content still uses the existing storage key
- [ ] Application remains usable if browser storage is unavailable or quota is exceeded

## Deployment
- [ ] `npm run build` completes
- [ ] GitHub Actions deployment succeeds
- [ ] Published GitHub Pages site loads CSS, Cairo font, storage adapter, and app script
- [ ] Production site passes the core presentation, editing, and persistence checks
