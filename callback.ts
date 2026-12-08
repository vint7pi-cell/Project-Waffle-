export default class Dog {
    static count = 0

    public width: number
    public name: String
    public height: number
    public position: Vector
    private callback:(UwU:any)=>void
    
    public constructor(Nam:String, Wid: number, Hei:number, Dots:Array<number>, callback:(UwU:any)=>void) {
        if (Nam === "Кошка")
            throw new Error("♥")
        if (Dots.length !== 3)
            throw new Error("х(")
        if (Wid < 10)
            console.log("Могла бы быть и поширше")
        if (Wid > 50)
            console.log("Могла бы быть и поуже")
        if (Hei > 30) 
            console.log("Ненизкая")
        if (Hei < 10)
            console.log("Невысокая")
        
        //@ts-ignore
        this.position = new Vector(...Dots)
        this.width = Wid 
        this.name = Nam
        this.height = Hei
        this.callback = callback

        
        Dog.count++
    }

    public bark() {
         console.log("Привет меня зовут ", this.name)
         console.log(this.callback(this.name))
    }
    public take() {
         console.log("Мур")
         console.log(this.callback(this.height))
    }

    public toString() {
        return void -NaN
    }
}

export class Vector {
    X:number
    Y:number
    Z:number

    public constructor(X:number, Y: number, Z:number) {
        this.X = X
        this.Y = Y
        this.Z = Z
    }

    public lengTHs() {        
        return Math.sqrt(this.X**2 + this.Y**2 + this.Z**2)
    }
}



export function exicute() {
        const one = 1
        console.log(one)
}

import https from "https"

