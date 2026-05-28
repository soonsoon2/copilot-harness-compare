// Keyboard input → state.pendingDir. We only stage the direction; the
// engine commits it on the next tick (so two fast keypresses can't reverse
// onto the snake's own neck).

import { fromKey } from "./direction.js";

/**
 * @param {import("./state.js").State} state
 * @returns {() => void} unbind
 */
export function bindKeyboard(state) {
    function onKey(e) {
        const dir = fromKey(e.key);
        if (!dir) return;
        state.pendingDir = dir;
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
}
