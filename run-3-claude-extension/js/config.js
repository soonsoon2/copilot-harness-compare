// Game-wide constants. Tweak with care — most modules import from here.
export const BOARD = Object.freeze({
    cols: 20,
    rows: 20,
    cellPx: 20,
});

export const COLORS = Object.freeze({
    bg: "#1a1d24",
    snake: "#22c55e",
    snakeHead: "#16a34a",
    food: "#ef4444",
    overlay: "rgba(0,0,0,0.6)",
    overlayText: "#ffffff",
});

export const TIMING = Object.freeze({
    tickMs: 110,
});

export const SCORING = Object.freeze({
    foodPoints: 0,
    // bonus when snake eats food without changing direction since last meal
    streakBonus: 0,
});
