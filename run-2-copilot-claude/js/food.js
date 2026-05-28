import { BOARD } from "./config.js";

/**
 * Pick a random cell that is not currently occupied by the snake body.
 * Falls back to a linear scan if the board is nearly full.
 *
 * @param {Array<{x:number,y:number}>} snake
 * @returns {{x:number,y:number}}
 */
export function spawnFood(snake) {
    const occupied = new Set(snake.map((c) => `${c.x},${c.y}`));
    const free = BOARD.cols * BOARD.rows - occupied.size;
    if (free <= 0) {
        // Board is full — snake "won". Return head as a no-op location.
        return { ...snake[0] };
    }

    // Try random first; cap attempts to avoid pathological loops.
    for (let i = 0; i < 50; i++) {
        const x = Math.floor(Math.random() * BOARD.cols);
        const y = Math.floor(Math.random() * BOARD.rows);
        if (!occupied.has(`${x},${y}`)) {
            return { x, y };
        }
    }

    // Deterministic fallback: walk the grid.
    for (let y = 0; y < BOARD.rows; y++) {
        for (let x = 0; x < BOARD.cols; x++) {
            if (!occupied.has(`${x},${y}`)) {
                return { x, y };
            }
        }
    }
    return { ...snake[0] };
}
