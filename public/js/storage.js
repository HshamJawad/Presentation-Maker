/* Phase 2 — isolated browser storage adapter.
 * Keeps the existing localStorage keys and serialized payloads unchanged.
 * Loaded before app.js as a classic script to preserve the legacy runtime.
 */
(function (global) {
  "use strict";

  const storage = Object.freeze({
    getItem(key) {
      try {
        return global.localStorage.getItem(key);
      } catch (error) {
        console.warn("[PresentationStorage] Read failed:", error);
        return null;
      }
    },

    setItem(key, value) {
      try {
        global.localStorage.setItem(key, String(value));
        return true;
      } catch (error) {
        console.warn("[PresentationStorage] Write failed:", error);
        return false;
      }
    },

    removeItem(key) {
      try {
        global.localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.warn("[PresentationStorage] Remove failed:", error);
        return false;
      }
    }
  });

  global.PresentationStorage = storage;
})(window);
