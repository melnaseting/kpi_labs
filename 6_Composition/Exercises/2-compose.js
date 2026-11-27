'use strict';

const compose = (...fns) => {
    for (const fn of fns) {
        if (typeof fn !== 'function') {
            throw new TypeError('All compose arguments should be functions');
        }
    }

    const errorListeners = new Set();

    const composed = (x) => {
        let value = x;

        try {
            for (let i = fns.length - 1; i >= 0; i--) {
                value = fns[i](value);
            }
            return value;
        } catch (err) {
            for (const listener of errorListeners) {
                listener(err);
            }
            return undefined;
        }
    };

    composed.on = (event, listener) => {
        if (event === 'error' && typeof listener === 'function') {
            errorListeners.add(listener);
        }
        return composed; // удобно для цепочек вызовов
    };

    return composed;
};

module.exports = {compose};
