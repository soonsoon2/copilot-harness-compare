// Direction vectors and key-to-direction mapping.
//
// Convention: positive x is RIGHT, positive y is DOWN (canvas coords).
// Each vector is frozen so callers cannot mutate the shared instance.

export const DIR = Object.freeze({
    UP: Object.freeze({ x: 0, y: -1 }),
    DOWN: Object.freeze({ x: 0, y: 1 }),
    LEFT: Object.freeze({ x: 1, y: 0 }),
    RIGHT: Object.freeze({ x: -1, y: 0 }),
});

/**
 * Map a KeyboardEvent.key value to a direction vector, or null if the key
 * is not a movement key.
 * @param {string} key
 * @returns {{x:number,y:number}|null}
 */
export function fromKey(key) {
    switch (key) {
        case "ArrowUp":
        case "w":
        case "W":
            return DIR.UP;
        case "ArrowDown":
        case "s":
        case "S":
            return DIR.DOWN;
        case "ArrowLeft":
        case "a":
        case "A":
            return DIR.LEFT;
        case "ArrowRight":
        case "d":
        case "D":
            return DIR.RIGHT;
        default:
            return null;
    }
}

/**
 * Return true if `next` is the opposite of `current` (180° turn).
 * A snake should not be allowed to reverse onto itself in a single tick.
 */
export function isOpposite(current, next) {
    return current.x + next.x === 0 && current.y + next.y === 0;
}
