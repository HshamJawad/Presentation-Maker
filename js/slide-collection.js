/* Phase 3E — slide collection operations.
 * Operates on the existing slide and ID arrays; rendering, persistence,
 * history snapshots, and visual metadata remain application responsibilities.
 */
(function (global) {
  "use strict";

  function assertAligned(slides, ids) {
    if (!Array.isArray(slides) || !Array.isArray(ids) || slides.length !== ids.length) {
      throw new TypeError("Slide collection and identity arrays must be aligned.");
    }
  }

  function insert(slides, ids, index, slide, id) {
    assertAligned(slides, ids);
    if (!Number.isInteger(index) || index < 0 || index > slides.length) throw new RangeError("Invalid slide insertion index.");
    if (typeof id !== "string" || !id || ids.includes(id)) throw new TypeError("Slide ID must be unique and non-empty.");
    slides.splice(index, 0, slide);
    ids.splice(index, 0, id);
    return index;
  }

  function remove(slides, ids, index) {
    assertAligned(slides, ids);
    if (!Number.isInteger(index) || index < 0 || index >= slides.length) throw new RangeError("Invalid slide removal index.");
    if (slides.length <= 1) throw new Error("At least one slide must remain.");
    const [slide] = slides.splice(index, 1);
    const [id] = ids.splice(index, 1);
    return { slide, id, index };
  }

  function duplicate(slides, ids, index, clone, id) {
    assertAligned(slides, ids);
    if (!Number.isInteger(index) || index < 0 || index >= slides.length) throw new RangeError("Invalid slide duplication index.");
    if (typeof clone !== "function") throw new TypeError("A slide clone function is required.");
    return insert(slides, ids, index + 1, clone(slides[index]), id);
  }

  function reorder(slides, ids, from, to) {
    assertAligned(slides, ids);
    if (!Number.isInteger(from) || !Number.isInteger(to) ||
        from < 0 || to < 0 || from >= slides.length || to >= slides.length) return false;
    if (from === to) return false;
    const [slide] = slides.splice(from, 1);
    const [id] = ids.splice(from, 1);
    slides.splice(to, 0, slide);
    ids.splice(to, 0, id);
    return true;
  }

  global.PresentationSlideCollection = Object.freeze({ insert, remove, duplicate, reorder });
})(window);
