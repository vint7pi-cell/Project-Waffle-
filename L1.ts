const l = console.log
const t = console.timeLog
// var Fu; //Внутри области видимости на один уровень выше (плохо)
// let OK; //Внутри области видимости
// const pi = 3; //Не меняем никогда

// let chislo: number = 5 ;
// let Stroka: string = "♥♫";

// // console.log(typeof Stroka);

// Stroka = 15;

// console.log(typeof Stroka);
// console.log("===");

// let Arr: Array<string> = ["украина", "@@@", "твои деньги", "таблеточки"];
// // l(Arr[1]);

// for (let i=0; i < Arr.length; i++) {
//     l(Arr[i])
// }

// 2 массива, числовых
// Создать массив из этих 2, где каждый элемент сумма
// 1 Цикл, *Нельзя создавать 3й массив

// let Sum_1: Array<number> = [1, 2, 3, 4, 5];
// let Sum_2: Array<number> = [5, 4, 3, 2, 1];


// for (let i=0; i < Sum_1.length; i++) {
    
//     Sum_1[i] = Sum_1[i] + Sum_2[i]
//     // Sum_2[i] = (Sum_1[i]-Sum_2[i]) - Sum_2[i]

//     l(Sum_1[i])
// }

// l(Sum_1)
// // l(Sum_2)




// let R_1 = Math.floor(Math.random() * 10);
// let R_2 = Math.floor(Math.random() * 10);
// let R_3 = Math.floor(Math.random() * 10);
// let R_1 = Math.floor(Math.random() * 10);
// let R_2 = Math.floor(Math.random() * 10);
// let R_3 = Math.floor(Math.random() * 10);
// let input = 0;
// let R: Array<number> = [R_1, R_2, R_3];

// console.log(R);
// console.log(input);



//     if ((R_1 == R_2) || (R_1 == R_3) || (R_2 == R_3)){
//         input += 50;
//         console.log("Small Win!");
//         console.log(input);
//     }

//     if ((R_1 == R_2) && (R_1 == R_3)){
//         input += 100;
//         console.log("Win!");
//         console.log(input);
//     }
export const standart_MAX: number = 10

export function casic(Max: number) {           //MAX - НАШ ФОРМАЛЬНЫЙ(ЧТО ПАРТИЯ ХОЧЕТ ПОЛУЧИТЬ) ПАРАМЕТР
    if (typeof Max !== "number") {
        throw new Error("Max должен быть числом!!!")
    }
    
    let arr: Array<number> = [];        
    let count:number = 0;

    for (let i=0; i < Max; i++){
    arr.push(Math.floor(Math.random() * Max))
    }
    
    console.log(arr);

    for (let i=0; i<Max; i++){
        for (let j = i+1; j < Max; j++){
            if (arr[i] === arr[j]){
                count++    
            }
        }
    }
    return count    
}



export function executeL1() {
     l("Model L1", casic(100)*50)
}

//    [Данные удалены]
//    args. - это массив всех фактических(что мы дали) параметров переданных в функцию

// House robber
