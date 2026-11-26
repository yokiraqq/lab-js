'use strict'

//1
function sum1(...num) {
    let res = 0
    for (let i = 0; i < num.length; i++) {
        res += num[i]
    }
    return res
}
const a = sum1(1, 2, 3)
console.log(a)

//2
function sum2(...num) {
    let res = 0
    for (const x of num) {
        res += x
    }
    return res
}
const b = sum2(0)
console.log(b)

//3
function sum3(...num) {
    let res = 0
    let i = 0
    while (i < num.length) {
        res += num[i]
        i++
    }
    return res
}
const c = sum3()
console.log(c)

//4
function sum4(...num) {
    let res = 0
    let i = 0
    if (num.length > 0) {
         do {  
            res += num[i]
            i++
          } while (i < num.length)
    }
    return res
}
const d = sum4(1, -1, 1)
console.log(d)

//5
function sum5(...num){
    return num.reduce((x, y) => x + y, 0)
}
const e = sum5(10, -1, -1, -1)
console.log(e)

//6
function max(array) {
    let res = array[0][0]
    for (let i =0; i < array.length; i++) {
        for (let j = 0; j < array[i].length; j++){
            if (array[i][j] > res) {
                res = array[i][j]
            }
        }
    }
    return res
}
const m = max([[1, 2, 3], [4, 15, 6], [7, 8, 9]]);
console.log(m); 

//7 
function ages(people) {
    const yearsOfLife = {}
    for (const name in people) {
        yearsOfLife[name] = people[name].died - people[name].born
    }
    return yearsOfLife
}
const persons = {
  leon: { born: 1977, died: 2026 },
  wesker: { born: 1960, died: 2009 },
  james: { born: 1965, died: 1994 },
  gerald: { born: 1168, died: 1268 },
};
console.log(ages(persons));