'use strict'

//1
function iterate(object, callback) {
    const keys = Object.keys(object)
    for (const key of keys) {
        callback(key, object[key], object)
    }
}
const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
  console.log({ key, value });
});

//2
function store(value) {
    return function() {
        return value
    }
}
const read = store(5);
const value = read();
console.log(value); 

//3
function contract(fn, ...types) {
    return function(...args) {
        for (let i = 0; i < types.length - 1; i++) {
            const arg = args[i]
            const expectedType = types[i].name.toLowerCase()
            if (typeof arg !== expectedType) {
                throw new TypeError("Аргумент має бути типом " + expectedType)
            }
        }

        const res = fn(...args)
        const expectedReturnType = types[types.length -1].name.toLowerCase()
        if (typeof res !== expectedReturnType) {
            throw new TypeError("Результат має бути типом " + expectedReturnType)
        }
        return res
    }
}
const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1); // Output: 5
  
const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2); // Output: Hello world!