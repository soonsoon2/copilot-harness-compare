// Tiny module that binds the score/high-score DOM nodes to engine events.

import { on } from "./events.js";

/**
 * @param {import("./state.js").State} state
 */
export function bindHUD(state) {
    const scoreEl = document.getElementById("score");
    const highEl = document.getElementById("high");

    function render() {
        // NOTE: HUD pulls from state on every refresh so we don't have to
        // pass the score around through every event payload.
        scoreEl.textContent = String(state.score);
        highEl.textContent = String(state.highScore);
    }

    on("ate", render);
    on("gameOver", render);
    on("reset", render);

    render();
}
