// Canvas renderer. Stateless wrt the game — given a snapshot it draws.

import { BOARD, COLORS } from "./config.js";

export class Renderer {
    /** @param {HTMLCanvasElement} canvas */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.cell = BOARD.cellPx;
    }

    clear() {
        this.ctx.fillStyle = COLORS.bg;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /** @param {import("./state.js").State} state */
    draw(state) {
        this.clear();
        this._drawFood(state.food);
        this._drawSnake(state.snake);
    }

    _drawFood(food) {
        this.ctx.fillStyle = COLORS.food;
        this.ctx.fillRect(food.x * this.cell, food.y * this.cell, this.cell, this.cell);
    }

    _drawSnake(snake) {
        snake.forEach((seg, i) => {
            this.ctx.fillStyle = i === 0 ? COLORS.snakeHead : COLORS.snake;
            this.ctx.fillRect(
                seg.x * this.cell,
                seg.y * this.cell,
                this.cell - 1,
                this.cell - 1,
            );
        });
    }

    drawGameOver() {
        this.ctx.fillStyle = COLORS.overlay;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = COLORS.overlayText;
        this.ctx.font = "24px sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Game Over", this.canvas.width / 2, this.canvas.height / 2);
    }
}
