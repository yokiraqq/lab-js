'use strict'

//1
function removeElement(array, item) {
    const index = array.indexOf(item)
    if (index !== -1) {
        array.splice(index, 1)
    }
}

const array1 = [1, 2, 3, 4, 5, 6, 7];
removeElement(array1, 5);
console.log(array1);

const array2 = ['Kyiv', 'Beijing', 'Lima', 'Warsaw'];
removeElement(array2, 'Lima');
removeElement(array2, 'Berlin');
console.log(array2);

//2
function removeElements(array, ...items) {
    for (const item of items) {
        const index = array.indexOf(item) 
        if (index !== -1) {
            array.splice(index, 1)
        }
    }
}
const array3 = [1, 2, 3, 4, 5, 6, 7];
removeElements(array3, 5, 1, 6);
console.log(array3);

const array4 = ['Kyiv', 'Beijing', 'Lima', 'Warsaw'];
removeElements(array4, 'Lima', 'Berlin', 'Kyiv');
console.log(array4);

//3
function unique(array) {
    const res = []
    for (const item of array) {
        if (!res.includes(item)) {
            res.push(item)
        }
    }
    return res
}
const result1 = unique([2, 1, 1, 3, 2]);
console.log(result1);

const result2 = unique(['top', 'bottom', 'top', 'left']);
console.log(result2);

//4
function difference(array1, array2) {
    const res = []
    for (const item of array1) {
        if(!array2.includes(item)) {
            res.push(item)
        }
    }
    return res
}
const array5 = [7, -2, 10, 5, 0];
const array6 = [0, 10];
const result3 = difference(array5, array6);
console.log(result3);

const array7 = ['Beijing', 'Kyiv'];
const array8 = ['Kyiv', 'London', 'Baghdad'];
const result4 = difference(array7, array8);
console.log(result4);