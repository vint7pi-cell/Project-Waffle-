const l = console.log

export default function def() {
    const Luboy:Array<number> = [1, 2, 3, 15, 71, 123];
    let arr:Array<number> = [];
    // Вызвать каллбэк к каждому элементу массива
    Luboy.forEach((v,i,a)=>{
        //console.log('Значение',v, 'под номером', i, 'массива', a)
        arr.push(v)
    });
    // l(arr);

    // Создаёт новый массив на основе данных заданного
    // l(Luboy.map((v,i)=>{
    //     return v*2
    // }))

    // Создаёт массив из элементов удовлетворяющих условию
    let FilteredArr = Luboy.filter((v,i,a)=>{
        if ( v % 2 === 1) {
            return true
        }
        else {
            return false
        }
    })
    // l(FilteredArr)

    // • pop - удалить с конца
    // • shift - удалить с начала
    // • at(number) - возвращает чистый элемент массива, в отличие от []

    // • find(cb) — возвращает первый подходящий элемент или undefined.
    // • findLast(cb) — возвращает последний подходящий элемент или undefined.
    // • findIndex(cb) — возвращает индекс первого подходящего элемента или -1.
    // • findLastIndex(cb) — возвращает индекс последнего подходящего элемента или -1.

    // • some(cb) — возвращает true, если подходит хотя бы один элемент.
    // • every(cb) — возвращает true, если подходят все элементы.

    // T2
    // • splice(start, count, ...items) — вырезает часть массива с момента start длинной count, возвращая вырезанный кусок, мутирует исходный массив.
    // • includes(item) - Ищет этот(item) элемент в массиве, возвращает true/false

    l(Luboy.splice(1, 2, ...[1, 5, 7]))
    l(Luboy)

    l(Luboy.at(-2))
    Luboy.includes(1)
}


// Сделлать класс с двумя полями функция и массив, 
// Функция задаётся только при создании и не доступна извне
// Класс должен иметь метод add добавляющий значение в массив, и вызывает callback передавя ему сам массив значение которые мы поменяли и номер на который был добавлен элемент

type CallbackNikita = (a:Array<number>, value:number, position:number)=>void


export class Nikita {
    private callback:CallbackNikita
    public arr:Array<number>
    
    public constructor(A:Array<number>, c:CallbackNikita){
        this.callback = c
        this.arr = A
    }

    add(NewNumber:number):Array<number> {        
        const h = this.arr.push(NewNumber)

        this.callback(this.arr, NewNumber, h-1)

        return this.arr
    }

    perebor(cb:(v:number,i:number,a:Array<number>)=>void):undefined {
        for (let index=0; index < this.arr.length; index++) {
            cb(this.arr[index], index, this.arr)
        }
        return undefined
    }

    myFilter(cb:(v:number,i:number,a:Array<number>)=>boolean):Array<number> {
        let FilteredArray:Array<number> = []
        for (let index=0; index < this.arr.length; index++) {
            if (cb(this.arr[index], index, this.arr)) {
                FilteredArray.push(this.arr[index])
            }
        }
        return FilteredArray
    }

    
}


// Сделать функцию которая проверит все чётные и если да вернуть все что кратны 5
export function Dobriy(AnalizArray:Array<number>) {
    
    if (AnalizArray.some((valueAA, indexAA)=>{
        if (valueAA % 2 === 0){
            return true
        }
        else{
            return false
        }
    }) === false){
        return false
    }
    
    return AnalizArray.filter ((valueAA, indexAA)=>{
        if (valueAA % 5 === 0){
        return true
        }
        else{
            false
        }
    })

    NaN*NaN/NaN%NaN
}