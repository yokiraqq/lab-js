'use strict'

//1
function seq(...args) {
    return function(arg) {
        if (typeof arg === 'number') {
            let res = arg
            for (let i = args.length - 1; i >= 0; i--) {
                res = args[i](res)
            }
            return res
        }
        return seq(...args, arg)
    }
}
console.log(
    seq(x => x + 7)
    (x => x * 2)(5)
)
console.log(
    seq(x => x * 2)
   (x => x + 7)(5)
)
console.log(
   seq(x => x + 1)
   (x => x * 2)
   (x => x / 3)
   (x => x - 4)(7)
)

//2
function array() {
    const massiv = []
    function get(i) {
        return massiv[i]
    }
    get.push = function(value) {
        return massiv.push(value)
    }
    get.pop = function() {
        return massiv.pop()
    }
    return get
}
const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // first
console.log(arr(1)); // second
console.log(arr(2)); // third

console.log(arr.pop()); // third
console.log(arr.pop()); // second
console.log(arr.pop()); // first

console.log(arr.pop()); // undefined
