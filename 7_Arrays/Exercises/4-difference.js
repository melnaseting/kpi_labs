'use strict';

const difference = (array1, array2) => {
    let res = []
    for (let i of array1) {
        if(!array2.includes(i)) {
            res.push(i);
        }
    }

    return  res
}


module.exports = { difference };
