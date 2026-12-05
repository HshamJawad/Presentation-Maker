/* Phase 4B — slide navigation controller.
 * The controller validates destination indexes and delegates application
 * effects through callbacks; it does not own slide data or rendering.
 */
(function (global) {
  "use strict";

  function create(options) {
    if (!options ||
        typeof options.getSlideCount !== "function" ||
        typeof options.getActiveIndex !== "function" ||
        typeof options.setActiveIndex !== "function" ||
        typeof options.beforeNavigate !== "function" ||
        typeof options.afterNavigate !== "function") {
      throw new TypeError("Navigation controller requires state and lifecycle callbacks.");
    }

    function go(destination, settings) {
      const count = Number(options.getSlideCount()) || 0;
      const target = Number(destination);
      const current = Number(options.getActiveIndex()) || 0;
      if (!Number.isInteger(target) || target < 0 || target >= count) {
        if (typeof options.onBoundary === "function") {
          options.onBoundary({ from: current, to: target, direction: target < 0 ? -1 : 1, count });
        }
        return false;
      }

      const preserveSequence = !!(settings && settings.preserveSequence);
      options.beforeNavigate({ from: current, to: target, preserveSequence });
      options.setActiveIndex(target);
      options.afterNavigate({ from: current, to: target, preserveSequence });
      return true;
    }

    return Object.freeze({ go });
  }

  global.PresentationNavigation = Object.freeze({ create });
})(window);
