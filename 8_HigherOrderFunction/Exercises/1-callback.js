'use strict';

const iterate = (object, callback) => {
    const keys = Object.keys(object);
    for (const key of keys) {
        const value = object[key];
        callback(key, value, object);
    }
};

module.exports = { iterate };
