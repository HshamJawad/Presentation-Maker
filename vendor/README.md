# Vendor libraries

- **PptxGenJS 3.12.0** is bundled locally as `pptxgen.bundle.js`.
- The bundled file was supplied for this project and is loaded locally before `js/pptx-export.js`.
- License: MIT; see [LICENSE.txt](./LICENSE.txt).
- Export is performed in the browser. No CDN or runtime network dependency is used for the PowerPoint library.

The export engine keeps text and simple shapes editable in PowerPoint. Images and complex SVG visualizations are embedded as graphics; CSS-only animation, transitions, and unsupported visual effects are intentionally omitted.
