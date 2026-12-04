/* Phase 3B — isolated undo/redo history manager.
 * The service owns history stacks only. Application state remains in app.js.
 */
(function (global) {
  "use strict";

  function createHistoryManager(options) {
    if (!options || typeof options.capture !== "function" || typeof options.restore !== "function") {
      throw new TypeError("History manager requires capture and restore callbacks.");
    }

    const limit = Math.max(1, Number(options.limit) || 40);
    const undoStack = [];
    const redoStack = [];

    function remember() {
      undoStack.push(options.capture());
      if (undoStack.length > limit) undoStack.shift();
      redoStack.length = 0;
      return true;
    }

    function undo() {
      if (!undoStack.length) return false;
      const current = options.capture();
      const previous = undoStack.pop();
      redoStack.push(current);
      options.restore(previous);
      return true;
    }

    function redo() {
      if (!redoStack.length) return false;
      const current = options.capture();
      const next = redoStack.pop();
      undoStack.push(current);
      if (undoStack.length > limit) undoStack.shift();
      options.restore(next);
      return true;
    }

    function clear() {
      undoStack.length = 0;
      redoStack.length = 0;
    }

    return Object.freeze({
      remember,
      undo,
      redo,
      clear,
      canUndo: () => undoStack.length > 0,
      canRedo: () => redoStack.length > 0,
      getState: () => Object.freeze({ undoCount: undoStack.length, redoCount: redoStack.length, limit })
    });
  }

  global.PresentationHistory = Object.freeze({ create: createHistoryManager });
})(window);
