/* Phase 3D — slide identity helpers.
 * Keeps slide IDs and allocation rules centralized without changing the
 * existing persisted ID strings or the application data model.
 */
(function (global) {
  "use strict";

  function createInitialIds(count) {
    const total = Math.max(0, Number(count) || 0);
    return Array.from({ length: total }, (_, index) => "slide-" + (index + 1));
  }

  function allocate(nextId) {
    const value = Math.max(1, Number(nextId) || 1);
    return Object.freeze({ id: "slide-" + value, nextId: value + 1 });
  }

  function nextAfter(ids, minimum) {
    const floor = Math.max(1, Number(minimum) || 1);
    const highest = Array.isArray(ids)
      ? ids.reduce((max, id) => {
          const match = /^slide-(\d+)$/.exec(String(id));
          return match ? Math.max(max, Number(match[1])) : max;
        }, 0)
      : 0;
    return Math.max(floor, highest + 1);
  }

  function isAligned(ids, count) {
    return Array.isArray(ids) &&
      ids.length === count &&
      ids.every(id => typeof id === "string" && id.length > 0);
  }

  global.PresentationSlideIdentity = Object.freeze({
    createInitialIds,
    allocate,
    nextAfter,
    isAligned
  });
})(window);
