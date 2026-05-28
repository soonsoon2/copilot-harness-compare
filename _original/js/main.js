// Entry point. Wires modules together; no game logic here.

import { createState, resetState } from "./state.js";
import { tick } from "./engine.js";
import { Renderer } from "./renderer.js";
import { GameLoop } from "./loop.js";
import { bindKeyboard } from "./input.js";
import { bindHUD } from "./hud.js";
import { on, emit } from "./events.js";

const canvas = document.getElementById("board");
const startBtn = document.getElementById("start");
const restartBtn = document.getElementById("restart");

const state = createState();
const renderer = new Renderer(canvas);
const loop = new GameLoop(() => {
    tick(state);
    renderer.draw(state);
});

bindKeyboard(state);
bindHUD(state);

on("gameOver", () => {
    loop.stop();
    renderer.drawGameOver();
});

startBtn.addEventListener("click", () => {
    if (!state.alive) return; // must restart first
    state.running = true;
    loop.start();
});

restartBtn.addEventListener("click", () => {
    loop.stop();
    resetState(state);
    emit("reset", undefined);
    renderer.draw(state);
    state.running = true;
    loop.start();
});

// Initial paint so the board isn't blank before the first Start.
renderer.draw(state);
