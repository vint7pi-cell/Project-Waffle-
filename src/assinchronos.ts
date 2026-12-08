//Ассинхронные процессы

export function asichronos(){
    //Макро-таски
    const start = Date.now()                                       // Время от 1970 года в мс


    const timer = setTimeout(()=>{
        console.log(Date.now() - start,'ender')
    }, 5_000)

    const timer2 = setTimeout(()=>{                              // Таймер - вызов в конкретное время
        console.log(Date.now() - start,'vint')
        clearTimeout(timer) // Убить таймер
    }, 200)

//   setImmediate(()=>{                                          // setTimeout всегда в 0 мс
//      console.log(Date.now() - start,'ABB')
//   })


    process.nextTick(()=>{                                          // Выполняется всегда в -1 мс. Микротаск, после синхорного кода
        console.log(Date.now() - start,'ABB')
    })
        
    const interval = setInterval(()=>{                              // Таймер - вызов раз в какаоето время
        console.log(Date.now() - start, 'ХАХА')
    }, 10)
    
    console.log(Date.now() - start, 'gay')
}


export default function TimeExperement(){
    const start = Date.now()         

       
    setInterval(()=>{

            setTimeout(()=>{
                console.log(Date.now() - start,'Таймер')
            }, 200)

            process.nextTick(()=>{
                console.log(Date.now() - start,'Тик')
            })

            setInterval(()=>{ 
                console.log(Date.now() - start, 'Интервал - 2')
                setInterval(()=>{ 
                    console.log(Date.now() - start, 'Интервал - 3')
            }, 2_000)
            }, 2_000)
            
            console.log(Date.now() - start, 'И - 1')
    }, 1_000)
}




