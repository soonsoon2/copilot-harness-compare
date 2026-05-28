// Tiny pub/sub bus so gameplay modules don't need to know about UI modules.

const listeners = new Map();

/**
 * @param {string} name
 * @param {(payload: any) => void} fn
 * @returns {() => void} unsubscribe
 */
export function on(name, fn) {
    if (!listeners.has(name)) listeners.set(name, new Set());
    listeners.get(name).add(fn);
    return () => listeners.get(name).delete(fn);
}

/** @param {string} name @param {any} [payload] */
export function emit(name, payload) {
    const set = listeners.get(name);
    if (!set) return;
    for (const fn of set) {
        try {
            fn(payload);
        } catch (err) {
            // Listeners must not break the game loop.
            console.error(`listener for ${name} threw`, err);
        }
    }
}

export function clearAll() {
    listeners.clear();
}
