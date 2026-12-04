/* Phase 3C — slide-state serialization and validation boundary.
 * This module does not own live application state; it preserves the existing
 * version-2 localStorage and version-3 backup formats.
 */
(function (global) {
  "use strict";

  function isRecord(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function decodePersisted(raw) {
    if (!raw) return { kind: "empty" };
    const parsed = JSON.parse(raw);

    if (parsed?.version === 2) {
      const valid =
        Array.isArray(parsed.slides) &&
        Array.isArray(parsed.slideIds) &&
        parsed.slides.length > 0 &&
        parsed.slides.length === parsed.slideIds.length &&
        parsed.slides.every(isRecord) &&
        parsed.slideIds.every(id => typeof id === "string" && id.length > 0);

      return valid
        ? { kind: "current", state: parsed }
        : { kind: "invalid", state: parsed };
    }

    if (parsed?.version === 1 && isRecord(parsed.edits)) {
      return { kind: "legacy", state: parsed };
    }

    return { kind: "unsupported", state: parsed };
  }

  function encodePersisted(state) {
    if (!state || !Array.isArray(state.slides) || !Array.isArray(state.slideIds)) {
      throw new TypeError("Cannot persist an invalid slide state.");
    }
    return JSON.stringify({
      version: 2,
      slides: state.slides,
      slideIds: state.slideIds,
      nextSlideId: state.nextSlideId
    });
  }

  function validateBackup(data) {
    return !!data &&
      data.format === "SIYB-CONTENT-EDITS" &&
      Array.isArray(data.slides) &&
      Array.isArray(data.slideIds) &&
      data.slides.length === data.slideIds.length &&
      data.slides.length >= 1 &&
      data.slides.length <= 200;
  }

  function encodeBackup(state, branding) {
    return JSON.stringify({
      format: "SIYB-CONTENT-EDITS",
      version: 3,
      slides: state.slides,
      slideIds: state.slideIds,
      nextSlideId: state.nextSlideId,
      branding
    }, null, 2);
  }

  global.PresentationSlideStateCodec = Object.freeze({
    decodePersisted,
    encodePersisted,
    validateBackup,
    encodeBackup
  });
})(window);
