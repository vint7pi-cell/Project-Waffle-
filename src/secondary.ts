'Я' + 'гей' // Неудобно (конкотинация)



// === Интерполяция ===

export function interpolation() {
    const num:number = 0
    const str:string = 'Я'

    console.log(`Hello I am ${str}, I like number ${num*2+5}`) // удобно (Интерполяция)
}

// === Тернарный оператор ===

export function ternaryOperator(num:number) {
    // let res
    // if (num > 5) {
    //     res = true
    // }
    // else {
    //     res = 'Плохо'
    // }

    let res2 = (num > 5 || num < 3) ? true : 'Плохо' // Тернарный оператор

    return res2
}

export function ternaryinterpolation(formal:number) {
    console.log(`Hello I am !^@*&#$^*!@&, I like number ${(formal > 5 || formal < 3) ? true : 'Плохо'}`)  // УДОБНО (Интерполяция+Тернарный оператор)
}

// === Урожай ===
// yield - Детский return.
// Требует *
// Выполнение сегмента функции. 

export function* urozhi() {
    yield 1
    yield 2
    yield 3
    return 4
}


// import {urozhi} from "./src/secondary.ts"
// const gen = urozhi() //генератор

// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())

// // { value: 1, done: false }
// // { value: 2, done: false }
// // { value: 3, done: false }
// // { value: 4, done: true }
// // { value: undefined, done: true }