'use strict'

//1
function pipe(...fns) {
    for (const fn of fns) {
        if (typeof fn !== 'function') {
            throw new TypeError('Аргумент не функціонального типу')
        }
    }
    return function (x) {
        let res = x
        for (const fn of fns) {
            res = fn(res)
        }
        return res
    }
}

function inc(x) {
    return ++x
}

function twice(x) {
    return x * 2
}

function cube(x) {
    return x ** 3
}

const f1 = pipe(inc, twice, cube)
console.log(f1(5))

const f2 = pipe(inc, inc)
console.log(f2(7))

try {
    const f3 = pipe(inc, 7, cube)
} catch (error) {
    console.error(error.name + ':', error.message)
}


//2
function compose(...fns) {
    const errorFns = []
    function f(x) {
        let res = x
        try {
            for (let i = fns.length - 1; i >= 0; i--){
                res = fns[i](res)
            }
            return res
        } catch (error) {
            for (const fn of errorFns) {
                fn(error)
            }
            return undefined
        }
    }
    f.on = function(name, fn) {
        if (name === "error" && typeof fn === "function") {
            errorFns.push(fn)
        }
    }
    return f
}

const f4 = compose(inc, twice, cube)
console.log(f4(5))
function fail() {
    throw new Error("Помилка всередині функції")
}
const f5 = compose(inc, fail, cube)
f5.on("error", function(error) {
    console.log("ПОмилка:", error.message)
})
console.log(f5(5))
