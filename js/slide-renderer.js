/* Phase 4A — DOM slide renderer.
 * Builds slide section elements only. Navigation, active index, controls,
 * editing decorators, animation, fitting, and persistence remain in app.js.
 */
(function (global) {
  "use strict";

  function renderSlides(options) {
    const {
      stage, slides, slideIds, visualMeta, activeIndex,
      escapeHtml, renderBody, renderExtraTables
    } = options || {};

    if (!stage || !Array.isArray(slides) || !Array.isArray(slideIds) ||
        slides.length !== slideIds.length ||
        typeof escapeHtml !== "function" ||
        typeof renderBody !== "function" ||
        typeof renderExtraTables !== "function") {
      throw new TypeError("Invalid slide renderer inputs.");
    }

    const fragment = document.createDocumentFragment();
    slides.forEach((slide, index) => {
      const element = document.createElement("section");
      const id = slideIds[index];
      const meta = visualMeta[id] || { brand: null, stepFill: false, target: false };

      element.dataset.slideIndex = String(index);
      element.dataset.originalSlideNumber = String(id || "").replace("slide-", "");
      element.className =
        "slide " +
        (slide.kind === "cover" ? "dark " : "") +
        (meta.brand ? "brandmotion altformula " + meta.brand[2] + " " : "") +
        (meta.stepFill ? "stepfill " : "") +
        (meta.target ? "target-card-layout " : "") +
        (index === activeIndex ? "active" : "");

      if (meta.brand) {
        element.style.setProperty("--accent", meta.brand[0]);
        element.style.setProperty("--tint", meta.brand[1]);
      }

      const heading = slide.kind === "cover"
        ? ""
        : '<div class="head"><span data-edit-path="title">' +
          escapeHtml(slide.title) +
          '</span><small data-edit-path="sec">' +
          escapeHtml(slide.sec) +
          "</small></div>";

      element.innerHTML =
        heading +
        '<div class="content">' +
        renderBody(slide) +
        renderExtraTables(slide, index) +
        "</div>";

      fragment.appendChild(element);
    });

    stage.replaceChildren(fragment);
    return stage.children.length;
  }

  global.PresentationSlideRenderer = Object.freeze({ renderSlides });
})(window);
