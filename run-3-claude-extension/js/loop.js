// Owns the single setInterval handle. Start/stop are idempotent so callers
// don't have to track whether the loop is already running.

import { TIMING } from "./config.js";

export class GameLoop {
    /** @param {() => void} onTick */
    constructor(onTick) {
        this.onTick = onTick;
        this._handle = null;
    }

    start() {
        if (this._handle !== null) return; // already running
        this._handle = setInterval(this.onTick, TIMING.tickMs);
    }

    stop() {
        if (this._handle === null) return;
        clearInterval(this._handle);
        this._handle = null;
    }

    get running() {
        return this._handle !== null;
    }
}
