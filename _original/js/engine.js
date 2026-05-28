// Pure-ish game logic: one tick = one snake move.
// All side effects go through the `events` bus, so the renderer/HUD don't
// reach into state directly.

import { BOARD, SCORING } from "./config.js";
import { spawnFood } from "./food.js";
import { isOpposite } from "./direction.js";
import { emit } from "./events.js";

/**
 * Apply the pending direction to the current direction unless it would be a
 * 180° reversal (which would instantly collide with the neck).
 *
 * @param {import("./state.js").State} state
 */
function commitDirection(state) {
    if (!isOpposite(state.direction, state.pendingDir)) {
        state.direction = state.pendingDir;
    }
}

/**
 * Check whether `cell` is outside the board.
 */
function isOutOfBounds(cell) {
    return (
        cell.x < 0 ||
        cell.y < 0 ||
        cell.x >= BOARD.cols ||
        cell.y >= BOARD.rows
    );
}

/**
 * Advance the game by one tick. Mutates `state` in-place and emits events:
 *   - "ate"       when food is eaten (payload: { score })
 *   - "moved"     after every successful move
 *   - "gameOver"  when the snake dies (payload: { score, highScore })
 *
 * @param {import("./state.js").State} state
 */
export function tick(state) {
    if (!state.alive) return;

    commitDirection(state);

    const head = state.snake[0];
    const next = { x: head.x + state.direction.x, y: head.y + state.direction.y };

    // Wall collision.
    if (isOutOfBounds(next)) {
        return die(state);
    }

    // Self collision — must check BEFORE unshifting the new head, and we
    // should ignore the tail cell because it will move out of the way on
    // this same tick (unless we're growing).
    const willGrow = next.x === state.food.x && next.y === state.food.y;
    const bodyToCheck = willGrow ? state.snake : state.snake.slice(0, -1);
    if (bodyToCheck.some((c) => c.x === next.x && c.y === next.y)) {
        return die(state);
    }

    state.snake.unshift(next);

    if (willGrow) {
        // Increase score and respawn food.
        state.score = state.score + SCORING.foodPoints;
        state.food = spawnFood(state.snake);
        emit("ate", { score: state.score });
    } else {
        state.snake.pop();
    }

    emit("moved", undefined);
}

/** @param {import("./state.js").State} state */
function die(state) {
    state.alive = false;
    state.running = false;
    if (state.score > state.highScore) state.highScore = state.score;
    emit("gameOver", { score: state.score, highScore: state.highScore });
}
