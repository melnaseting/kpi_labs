'use strict';


const unique = (array) => {
    let res = []
    for( let i of array){
        if (!res.includes(i)) res.push(i);
    }
    return res;
};

module.exports = { unique };
