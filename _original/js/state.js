// Mutable game state. Modules receive a reference to a single State object
// rather than reading/writing module-level globals — easier to reset and test.

import { BOARD } from "./config.js";
import { DIR } from "./direction.js";

/**
 * @typedef {Object} Cell
 * @property {number} x
 * @property {number} y
 *
 * @typedef {Object} State
 * @property {Cell[]} snake       Body cells, head first.
 * @property {Cell}   food
 * @property {{x:number,y:number}} direction  Current movement vector.
 * @property {{x:number,y:number}} pendingDir Buffered direction for next tick.
 * @property {number} score
 * @property {number} highScore
 * @property {boolean} running
 * @property {boolean} alive
 */

/**
 * Build a fresh State. `highScore` is preserved across resets if provided.
 * @param {{ highScore?: number }} [opts]
 * @returns {State}
 */
export function createState(opts = {}) {
    const cx = Math.floor(BOARD.cols / 2);
    const cy = Math.floor(BOARD.rows / 2);
    return {
        snake: [
            { x: cx, y: cy },
            { x: cx - 1, y: cy },
            { x: cx - 2, y: cy },
        ],
        food: { x: cx + 3, y: cy },
        direction: { ...DIR.RIGHT },
        pendingDir: { ...DIR.RIGHT },
        score: 0,
        highScore: opts.highScore ?? 0,
        running: false,
        alive: true,
    };
}

/**
 * Reset mutable fields on an existing state object in-place.
 * Preserves `highScore`.
 * @param {State} state
 */
export function resetState(state) {
    const fresh = createState({ highScore: state.highScore });
    Object.assign(state, fresh);
}
