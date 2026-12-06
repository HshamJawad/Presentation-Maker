import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");
const scriptOrder = [
  "storage.js", "slide-data.js", "history.js", "slide-state.js",
  "slide-identity.js", "slide-collection.js", "slide-renderer.js",
  "navigation.js", "toc.js", "editor-zoom.js", "edit-mode.js",
  "floating-tools.js", "flowchart-model.js", "flowchart-svg.js",
  "flowchart-editor.js", "transfer-backup.js", "calculation-engine.js", "app.js", "projects.js", "sidebar.js", "pptx-export.js"
];

async function runtime() {
  const window = {};
  const context = vm.createContext({ window, console });
  for (const file of scriptOrder.filter((name) => !["app.js", "projects.js", "sidebar.js", "pptx-export.js"].includes(name))) {
    vm.runInContext(await read(`js/${file}`), context, { filename: file });
  }
  return window;
}

test("classic runtime dependencies are ordered before app.js", async () => {
  const html = await read("index.html");
  const tags = [...html.matchAll(/<script\b[^>]*src=["']\.\/js\/([^"']+)["'][^>]*>/g)].map((m) => m[1]);
  assert.deepEqual(tags, scriptOrder);
  assert.equal((html.match(/<script\b[^>]*src=["']\.\/js\/app\.js["']/g) || []).length, 1);
});

test("source and public runtime mirrors are byte-identical", async () => {
  for (const file of scriptOrder) assert.equal(await read(`js/${file}`), await read(`public/js/${file}`), file);
});


test("PPTX exporter is loaded after the local PptxGenJS vendor bundle", async () => {
  const html = await read("index.html");
  const vendorIndex = html.indexOf('./vendor/pptxgen.bundle.js');
  const exporterIndex = html.indexOf('./js/pptx-export.js');
  assert.ok(vendorIndex !== -1 && exporterIndex > vendorIndex, "vendor must load before the exporter");
  assert.match(html, /id="pptxExportBtn"/);
  const exporter = await read("js/pptx-export.js");
  assert.doesNotThrow(() => new vm.Script(exporter));
  assert.match(exporter, /visibility:visible;opacity:0/);
  assert.equal(exporter, await read("public/js/pptx-export.js"));
  const vendor = await read("vendor/pptxgen.bundle.js");
  assert.match(vendor, /PptxGenJS 3\.12\.0/);
  assert.match(vendor, /PptxGenJS=function/);
  assert.match(await read("vendor/LICENSE.txt"), /MIT License/);
});

test("bundled PptxGenJS creates a valid editable PowerPoint archive", async () => {
  const vendor = await read("vendor/pptxgen.bundle.js");
  const sandbox = vm.createContext({
    console,
    setTimeout,
    clearTimeout,
    Blob,
    TextEncoder,
    TextDecoder
  });
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.runInContext(vendor, sandbox, { filename: "pptxgen.bundle.js", timeout: 15000 });

  assert.equal(typeof sandbox.PptxGenJS, "function");
  const pptx = new sandbox.PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  const slide = pptx.addSlide();
  slide.addText("اختبار تصدير PowerPoint", {
    x: 1, y: 1, w: 5, h: 1, rtlMode: true, fontFace: "Arial"
  });
  slide.addShape("rect", {
    x: 1, y: 2, w: 3, h: 1,
    fill: { color: "32ADDB" },
    line: { color: "32ADDB" }
  });

  const archive = await pptx.write({ outputType: "arraybuffer" });
  assert.ok(archive.byteLength > 10000, "PPTX archive should contain slide and theme data");
  const zip = await sandbox.JSZip.loadAsync(archive);
  const files = Object.keys(zip.files);
  assert.ok(files.includes("[Content_Types].xml"));
  assert.ok(files.includes("ppt/presentation.xml"));
  assert.ok(files.includes("ppt/slides/slide1.xml"));
  const slideXml = await zip.file("ppt/slides/slide1.xml").async("string");
  assert.match(slideXml, /اختبار تصدير PowerPoint/);
});

test("sidebar runtime script is valid JavaScript and loads after app.js", async () => {
  const html = await read("index.html");
  const appIndex = html.indexOf('./js/app.js');
  const sidebarIndex = html.indexOf('./js/sidebar.js');
  assert.notEqual(sidebarIndex, -1, "sidebar.js must be included in index.html");
  assert.ok(sidebarIndex > appIndex, "sidebar.js must load after app.js");
  const sidebar = await read("js/sidebar.js");
  assert.doesNotThrow(() => new vm.Script(sidebar));
});

test("project manager migrates the current presentation and isolates project snapshots", async () => {
  const memory = new Map([["siyb-cost-content-edits-v1", "legacy-data"]]);
  const state = { value: "existing presentation" };
  const window = {
    localStorage: {
      getItem: (key) => memory.has(key) ? memory.get(key) : null,
      setItem: (key, value) => memory.set(key, String(value))
    },
    dispatchEvent: () => true,
    CustomEvent: class CustomEvent { constructor(type, options) { this.type = type; this.detail = options?.detail; } },
    PresentationProjectAdapter: {
      capture: () => ({ backup: JSON.stringify({ value: state.value }) }),
      createBlankSnapshot: () => ({ backup: JSON.stringify({ value: "blank" }) }),
      restore: (snapshot) => { state.value = JSON.parse(snapshot.backup).value; },
      slideCount: () => state.value === "blank" ? 1 : 39
    }
  };
  const context = vm.createContext({ window, console, Date, Math, JSON });
  vm.runInContext(await read("js/projects.js"), context, { filename: "projects.js" });
  const manager = window.PresentationProjects;
  assert.equal(manager.getProjects()[0].name, "حساب التكاليف SYIB");
  assert.equal(memory.get("siyb-cost-content-edits-v1"), "legacy-data");
  const created = manager.createProject("عرض جديد");
  assert.equal(state.value, "blank");
  state.value = "new project edits";
  manager.syncActiveSnapshot();
  manager.switchProject("project-siyb-costing");
  assert.equal(state.value, "existing presentation");
  manager.switchProject(created.id);
  assert.equal(state.value, "new project edits");
  manager.renameProject(created.id, "عرض تدريبي");
  assert.equal(manager.getProjects().find((p) => p.id === created.id).name, "عرض تدريبي");
});

test("project manager safely deletes projects and restores another active project", async () => {
  const memory = new Map();
  const state = { value: "initial project" };
  const window = {
    localStorage: {
      getItem: (key) => memory.has(key) ? memory.get(key) : null,
      setItem: (key, value) => memory.set(key, String(value))
    },
    dispatchEvent: () => true,
    CustomEvent: class CustomEvent { constructor(type, options) { this.type = type; this.detail = options?.detail; } },
    PresentationProjectAdapter: {
      capture: () => ({ backup: JSON.stringify({ value: state.value }) }),
      createBlankSnapshot: () => ({ backup: JSON.stringify({ value: "blank" }) }),
      restore: (snapshot) => { state.value = JSON.parse(snapshot.backup).value; },
      slideCount: () => 1
    }
  };
  const context = vm.createContext({ window, console, Date, Math, JSON });
  vm.runInContext(await read("js/projects.js"), context, { filename: "projects.js" });
  const manager = window.PresentationProjects;
  const original = manager.getProjects()[0];
  const second = manager.createProject("مشروع ثانٍ");
  assert.equal(state.value, "blank");
  assert.equal(manager.deleteProject(second.id), true);
  assert.equal(manager.getActiveProjectId(), original.id);
  assert.equal(state.value, "initial project");
  assert.equal(manager.getProjects().length, 1);
  assert.throws(() => manager.deleteProject(original.id), /المشروع الوحيد/);
  assert.equal(manager.getProjects().length, 1);
});

test("project manager restores the previously active project on startup", async () => {
  const saved = {
    version: 1,
    activeProjectId: "project-saved",
    projects: [
      { id: "project-saved", name: "عرض محفوظ", createdAt: "2026-01-01", updatedAt: "2026-01-01", slideCount: 2, snapshot: { backup: JSON.stringify({ value: "saved active project" }) } }
    ]
  };
  const memory = new Map([["presentation-maker-projects-v1", JSON.stringify(saved)]]);
  const state = { value: "stale legacy state" };
  const window = {
    localStorage: {
      getItem: (key) => memory.has(key) ? memory.get(key) : null,
      setItem: (key, value) => memory.set(key, String(value))
    },
    dispatchEvent: () => true,
    CustomEvent: class CustomEvent { constructor(type, options) { this.type = type; this.detail = options?.detail; } },
    PresentationProjectAdapter: {
      capture: () => ({ backup: JSON.stringify({ value: state.value }) }),
      createBlankSnapshot: () => ({ backup: JSON.stringify({ value: "blank" }) }),
      restore: (snapshot) => { state.value = JSON.parse(snapshot.backup).value; },
      slideCount: () => 1
    }
  };
  const context = vm.createContext({ window, console, Date, Math, JSON });
  vm.runInContext(await read("js/projects.js"), context, { filename: "projects.js" });
  assert.equal(state.value, "saved active project");
  assert.equal(window.PresentationProjects.getActiveProjectId(), "project-saved");
});

test("help center is linked from the sidebar and documents core workflows", async () => {
  const sidebar = await read("js/sidebar.js");
  const help = await read("help.html");
  assert.match(sidebar, /href="\.\/help\.html"/);
  assert.match(sidebar, /مركز المساعدة/);
  for (const section of ["overview", "projects", "slides", "editing", "flowchart", "design", "transfer", "troubleshooting"]) {
    assert.match(help, new RegExp('id="' + section + '"'));
    assert.match(help, new RegExp('href="#' + section + '"'));
  }
  assert.match(help, /id="helpSearch"/);
  assert.match(help, /IntersectionObserver/);
});

test("protected original reference retains its expected Git blob hash", async () => {
  const content = await read("reference/original-v112.html");
  const blob = createHash("sha1").update(`blob ${Buffer.byteLength(content)}\0`).update(content).digest("hex");
  assert.equal(blob, "dfbc8a2f38cff70c7c0bcb030c00336bfa145715");
});

test("baseline slide data and identity helpers preserve the 39-slide baseline", async () => {
  const w = await runtime();
  assert.equal(w.PresentationSlideData.length, 39);
  assert.equal(w.PresentationSlideData[0].kind, "cover");
  assert.deepEqual(Array.from(w.PresentationSlideIdentity.createInitialIds(3)), ["slide-1", "slide-2", "slide-3"]);
  assert.equal(w.PresentationSlideIdentity.nextAfter(["slide-1", "slide-9"], 40), 40);
  assert.equal(w.PresentationSlideIdentity.isAligned(["slide-1"], 1), true);
});

test("slide collection operations keep IDs aligned and prevent removing the final slide", async () => {
  const w = await runtime(), slides = [{ title: "A" }, { title: "B" }], ids = ["slide-1", "slide-2"];
  w.PresentationSlideCollection.reorder(slides, ids, 0, 1);
  assert.deepEqual(slides.map((s) => s.title), ["B", "A"]);
  assert.deepEqual(ids, ["slide-2", "slide-1"]);
  assert.throws(() => w.PresentationSlideCollection.remove(slides, ids, 9), (error) => error?.name === "RangeError");
  w.PresentationSlideCollection.remove(slides, ids, 0);
  assert.throws(() => w.PresentationSlideCollection.remove(slides, ids, 0), /At least one slide/);
});

test("history undo and redo preserve snapshots and configured limit", async () => {
  const w = await runtime(); let value = 1;
  const history = w.PresentationHistory.create({ limit: 2, capture: () => value, restore: (next) => { value = next; } });
  history.remember(); value = 2;
  assert.equal(history.undo(), true); assert.equal(value, 1);
  assert.equal(history.redo(), true); assert.equal(value, 2);
  assert.equal(history.getState().limit, 2);
});

test("slide-state codec preserves version-2 persistence and version-3 backup formats", async () => {
  const w = await runtime(), state = { slides: [{ title: "A" }], slideIds: ["slide-1"], nextSlideId: 2 };
  const persisted = JSON.parse(w.PresentationSlideStateCodec.encodePersisted(state));
  assert.equal(persisted.version, 2);
  assert.equal(w.PresentationSlideStateCodec.decodePersisted(JSON.stringify(persisted)).kind, "current");
  const backup = JSON.parse(w.PresentationSlideStateCodec.encodeBackup(state, { logo: "x" }));
  assert.equal(backup.version, 3);
  assert.equal(backup.format, "SIYB-CONTENT-EDITS");
  assert.equal(w.PresentationSlideStateCodec.validateBackup(backup), true);
});

test("navigation rejects invalid destinations and runs valid lifecycle callbacks", async () => {
  const w = await runtime(); let index = 0; const calls = [];
  const nav = w.PresentationNavigation.create({
    getSlideCount: () => 3, getActiveIndex: () => index, setActiveIndex: (n) => { index = n; },
    beforeNavigate: (e) => calls.push(["before", e.from, e.to]),
    afterNavigate: (e) => calls.push(["after", e.from, e.to]),
    onBoundary: (e) => calls.push(["boundary", e.from, e.to, e.direction, e.count])
  });
  assert.equal(nav.go(-1), false); assert.equal(index, 0);
  assert.equal(nav.go(2), true); assert.equal(index, 2);
  assert.equal(nav.go(3), false); assert.equal(index, 2);
  assert.deepEqual(calls, [["boundary", 0, -1, -1, 3], ["before", 0, 2], ["after", 0, 2], ["boundary", 2, 3, 1, 3]]);
});

test("flowchart normalization and SVG rendering retain node and edge markup", async () => {
  const w = await runtime();
  const model = w.PresentationFlowchartModel.clean({
    title: "Flow", nodes: [{ id: "a", type: "decision", text: "Proceed?", x: 20, y: 900 }, { id: "b", text: "Done" }],
    edges: [{ from: "a", to: "b", label: "Yes" }, { from: "a", to: "missing" }]
  });
  assert.equal(model.nodes[0].x, 70); assert.equal(model.nodes[0].y, 900); assert.equal(model.edges.length, 1);
  const svg = w.PresentationFlowchartSvg.create({ escapeHtml: (v) => String(v) }).renderSvg(model, true);
  assert.match(svg, /flowchart-preview-svg/); assert.match(svg, /marker-end=/); assert.match(svg, /Proceed\?/); assert.match(svg, /viewBox="0 0 1100 1060"/); assert.match(svg, /width="200" height="78"/);
});

test("calculation engine preserves arithmetic, rounding, and public API", async () => {
  const w = await runtime();
  assert.equal(typeof w.SIYBCalculationEngine.unitCost, "function");
  const result = w.SIYBCalculationEngine.unitCost("100", "15");
  assert.equal(result.direct, 100); assert.equal(result.indirect, 15); assert.equal(result.total, 115);
  assert.match(result.formula, /100\.00 × 15\.00% = 15\.00/);
  assert.equal(w.SIYBCalculationEngine.round2(1.005), 1.01);
  assert.throws(() => w.SIYBCalculationEngine.unitCost(-1, 10), /غير سالبة/);
});

test("legacy app retains SIYBContent and delegates calculation to the extracted engine", async () => {
  const app = await read("js/app.js");
  assert.match(app, /window\.SIYBContent\s*=/);
  assert.match(app, /window\.SIYBCalculationEngine\.unitCost/);
  assert.doesNotMatch(app, /const SIYBCalculationEngine\s*=/);
  assert.doesNotMatch(app, /function calculate\(\)\{let a=/);
});


test("project sidebar exposes guarded delete controls and immersive view uses a taller slide with compact navigation", async () => {
  const sidebar = await read("js/sidebar.js");
  const css = await read("src/styles/main.css");
  assert.match(sidebar, /pm-delete-project/);
  assert.match(sidebar, /window\.confirm/);
  assert.match(sidebar, /projects\.deleteProject\(project\.id\)/);
  assert.match(css, /body\.immersive-presentation \.slide\{[\s\S]*?height:calc\(100dvh - 88px\)!important/);
  assert.match(css, /body\.immersive-presentation #app>footer\{[\s\S]*?height:60px!important/);
  assert.match(css, /body\.immersive-presentation #stage\{bottom:54px!important\}/);
});

test("responsive layout covers tablet, mobile safe areas, and compact phones", async () => {
  const css = await read("src/styles/main.css");
  const html = await read("index.html");
  assert.match(css, /@media\s*\(min-width:\s*761px\)\s*and\s*\(max-width:\s*1024px\)/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
  assert.match(css, /@media\s*\(max-width:\s*360px\)/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /overscroll-behavior:\s*contain/);
  assert.match(html, /name="viewport"[^>]*width=device-width/);
});

test("sidebar toggle is available from its own header and supports Escape dismissal on mobile", async () => {
  const sidebar = await read("js/sidebar.js");
  assert.match(sidebar, /id="pmCollapse"/);
  assert.match(sidebar, /aria-expanded/);
  assert.match(sidebar, /إغلاق القائمة الجانبية/);
  assert.match(sidebar, /event\.key==="Escape"/);
  assert.match(sidebar, /sidebar\.classList\.contains\("is-mobile-open"\)/);
  assert.match(sidebar, /pmSidebarOverlay/);
  assert.doesNotMatch(sidebar, /pmHamburger|pm-hamburger|header\.insertBefore\(hamburger/);
});

test("project dialog and help shortcut remain usable in constrained layouts", async () => {
  const css = await read("src/styles/main.css");
  const sidebar = await read("js/sidebar.js");
  assert.match(css, /width:min\(420px,calc\(100vw - 32px\)\)/);
  assert.match(css, /\.pm-project-dialog-card\{max-height:100%;overflow-y:auto\}/);
  assert.match(css, /body\.pm-sidebar-collapsed \.pm-help-link/);
  assert.match(sidebar, /href="\.\/help\.html"/);
});

test("sidebar source contains no escaped newline outside JavaScript strings", async () => {
  const sidebar = await read("js/sidebar.js");
  assert.doesNotMatch(sidebar, /\\\\n\\s*collapseButton\\.setAttribute/);
  assert.equal(sidebar, await read("public/js/sidebar.js"));
});


test("project dialog keyboard input cannot trigger presentation navigation", async () => {
  const app = await read("js/app.js");
  assert.match(app, /const typingTarget=target\?\.closest\?\.\('input,textarea,select,button,a,\[contenteditable="true"\],\[role="textbox"\]'\)/);
  assert.match(app, /const projectDialogOpen=!!document\.querySelector\('\.pm-project-dialog:not\(\[hidden\]\)'\)/);
  assert.match(app, /if\(typingTarget\|\|projectDialogOpen\|\|modalOpen\)return/);
  assert.doesNotMatch(app, /if\(inlineEditing&&editingTarget\)return/);
});

test("sidebar-aware chrome keeps the fullscreen button and management toolbar in bounds", async () => {
  const css = await read("src/styles/main.css");
  assert.match(css, /--pm-sidebar-width:272px/);
  assert.match(css, /body\.pm-sidebar-collapsed\{--pm-sidebar-width:68px\}/);
  assert.match(css, /right:calc\(var\(--pm-sidebar-width,272px\) \+ 12px\)!important/);
  assert.match(css, /\.inline-editor-bar\{[\s\S]*?z-index:20!important/);
  assert.match(css, /body\.edit-mode #fullBtn\{display:inline-flex!important/);
});


test("single start-presentation action enters fullscreen and restores the previous editing state on exit", async () => {
  const app = await read("js/app.js");
  const html = await read("index.html");
  const css = await read("src/styles/main.css");
  assert.doesNotMatch(html, /id="presentationModeBtn"/);
  assert.match(html, /id="fullBtn"[^>]*aria-label="بدء العرض بملء الشاشة"/);
  assert.match(app, /presentationWasInlineEditing=inlineEditing/);
  assert.match(app, /document\.documentElement\.requestFullscreen\(\)/);
  assert.match(app, /document\.addEventListener\('fullscreenchange'/);
  assert.match(app, /e\.key==='Escape'&&exitImmersivePresentation\(\)/);
  assert.match(app, /setInlineMode\(presentationWasInlineEditing\)/);
  assert.match(css, /body\.immersive-presentation #app>header/);
  assert.match(css, /body\.immersive-presentation #pmSidebar/);
  assert.match(css, /body\.immersive-presentation #stage\{[\s\S]*?bottom:60px!important/);
  assert.match(css, /body\.immersive-presentation #app>footer\{[\s\S]*?display:flex!important/);
  assert.match(css, /body\.immersive-presentation #pmSidebarOverlay/);
});

test("presentation navigation remains visible with previous, next, counter and progress in fullscreen", async () => {
  const html = await read("index.html");
  const css = await read("src/styles/main.css");
  assert.match(html, /<footer>[\s\S]*?id="prev"[\s\S]*?id="progressWrap"[\s\S]*?id="counter"[\s\S]*?id="next"[\s\S]*?<\/footer>/);
  assert.match(css, /body\.immersive-presentation #app>footer \.nav/);
  assert.match(css, /body\.immersive-presentation #app>footer #progressWrap/);
  assert.match(css, /body\.immersive-presentation #app>footer #counter/);
});

test("start-presentation control stays in the centered header and is hidden with the header during presentation", async () => {
  const css = await read("src/styles/main.css");
  const html = await read("index.html");
  const groupStart = html.indexOf('id="headerActions"');
  const buttonAt = html.indexOf('id="fullBtn"');
  const headerEnd = html.indexOf("</header>");
  assert.ok(buttonAt > groupStart && buttonAt < headerEnd);
  assert.match(css, /#fullBtn\.fullscreen-top\{[\s\S]*?position:relative!important/);
  assert.match(css, /body\.immersive-presentation #app>header/);
});

test("start-presentation control is in the centered header and invokes the unified presentation flow", async () => {
  const css = await read("src/styles/main.css");
  const app = await read("js/app.js");
  const html = await read("index.html");
  const headerStart = html.indexOf("<header>");
  const headerEnd = html.indexOf("</header>");
  const groupStart = html.indexOf('id="headerActions"');
  const buttonAt = html.indexOf('id="fullBtn"');
  assert.ok(groupStart > headerStart && buttonAt > groupStart && buttonAt < headerEnd,
    "start-presentation button must be inside the centered header action group");
  assert.match(css, /#fullBtn\.fullscreen-top\{[\s\S]*?position:relative!important/);
  assert.match(css, /#fullBtn::before\{[\s\S]*?linear-gradient\(#fff,#fff\)/);
  assert.match(css, /body\.immersive-presentation #app>header/);
  assert.match(app, /document\.getElementById\('fullBtn'\)\.addEventListener\('click',startImmersivePresentation\)/);
  assert.match(app, /document\.documentElement\.requestFullscreen\(\)/);
});
test("header actions stay centered as one responsive group and fullscreen is inside the header", async () => {
  const html = await read("index.html");
  const css = await read("src/styles/main.css");
  const groupAt = html.indexOf('id="headerActions"');
  const fullAt = html.indexOf('id="fullBtn"');
  const headerEnd = html.indexOf("</header>");
  assert.ok(groupAt > 0 && fullAt > groupAt && fullAt < headerEnd,
    "fullscreen must be part of the centered header action group");
  for (const id of ["tocBtn", "editorBtn", "fullBtn"]) {
    const at = html.indexOf('id="' + id + '"');
    assert.ok(at > groupAt && at < headerEnd, id + " must be in headerActions");
  }
  assert.match(css, /#app>header\{display:grid!important;grid-template-columns:minmax\(0,1fr\) auto minmax\(0,1fr\)!important/);
  assert.match(css, /#headerActions\{grid-column:2/);
  assert.match(css, /#fullBtn\.fullscreen-top\{[\s\S]*?position:relative!important/);
  assert.match(css, /@media \(max-width:760px\)[\s\S]*?#headerActions\{[\s\S]*?justify-content:center!important/);
});

test("slide navigation remains visible in regular presentation mode and fullscreen hides chrome only in immersive mode", async () => {
  const html = await read("index.html");
  const css = await read("src/styles/main.css");
  assert.match(html, /<footer>[\s\S]*?id="prev"[\s\S]*?id="next"[\s\S]*?<\/footer>/);
  assert.match(css, /body\.immersive-presentation #app>footer/);
  assert.match(css, /body\.immersive-presentation #headerActions\{display:none!important\}/);
});


test("editor zoom toolbar stays in the left header grid column and does not use sidebar-sensitive absolute centering", async () => {
  const css = await read("src/styles/main.css");
  const html = await read("index.html");
  assert.match(html, /id="editorZoomHost"/);
  assert.match(css, /body\.inline-editing #editorZoomHost\{[\s\S]*?position:relative!important[\s\S]*?grid-column:1!important[\s\S]*?justify-self:start!important/);
  assert.match(css, /body\.inline-editing #brand\{display:none!important\}/);
  assert.match(css, /body\.inline-editing #editorZoomHost \.editor-zoom-toolbar button\{[\s\S]*?flex:0 0 32px!important/);
  assert.match(css, /body\.inline-editing #editorZoomHost \.editor-zoom-toolbar input\[type=range\]\{[\s\S]*?min-width:48px!important/);
  assert.match(css, /@media \(min-width:761px\) and \(max-width:1100px\)[\s\S]*?body\.inline-editing #editorZoomHost\{[\s\S]*?display:flex!important/);
});


test("sidebar omits the redundant P brand mark", async () => {
  const sidebar = await read("js/sidebar.js");
  assert.doesNotMatch(sidebar, /pm-brand-mark/);
  assert.doesNotMatch(await read("src/styles/main.css"), /pm-brand-mark/);
});

test("sidebar uses only its built-in collapse control without duplicate header hamburger", async () => {
  const css = await read("src/styles/main.css");
  const sidebar = await read("js/sidebar.js");
  assert.match(sidebar, /id="pmCollapse"/);
  assert.match(sidebar, /collapseButton\.addEventListener\("click",toggle\)/);
  assert.doesNotMatch(sidebar, /pmHamburger|pm-hamburger|header\.insertBefore\(hamburger/);
  assert.doesNotMatch(css, /\\.pm-hamburger|#pmHamburger/);
});

test("compact header uses an icon-only start-presentation button without overlapping its label", async () => {
  const css = await read("src/styles/main.css");
  const html = await read("index.html");
  assert.match(html, /id="fullBtn"[^>]*aria-label="بدء العرض بملء الشاشة"/);
  assert.match(css, /@media \(max-width:760px\)[\s\S]*?#fullBtn\.fullscreen-top\{[^}]*width:38px!important/);
  assert.match(css, /@media \(max-width:380px\)[\s\S]*?#fullBtn\.fullscreen-top\{[^}]*width:34px!important/);
});




test("compact start-presentation button remains icon-only when edit mode is active", async () => {
  const css = await read("src/styles/main.css");
  assert.match(css, /#headerActions>#fullBtn\.fullscreen-top\{[^}]*font-size:0!important/);
  assert.match(css, /#headerActions>#fullBtn\.fullscreen-top::before\{[^}]*width:20px!important/);
});

test("floating editor toolbars are clipped to the usable stage width before the sidebar", async () => {
  const source = await read("js/floating-tools.js");
  assert.match(source, /const sidebar=document\.getElementById\('pmSidebar'\)/);
  assert.match(source, /const sidebarLeft=sidebarCoversStage&&sidebarRect\?\.width>0\?sidebarRect\.left:window\.innerWidth/);
  assert.match(source, /const clipRight=Math\.min\(window\.innerWidth,stageRect\.right,sidebarLeft-8\)/);
  assert.match(source, /bar\.style\.setProperty\('max-width',Math\.min\(310,availableWidth\)\+'px','important'\)/);
});
