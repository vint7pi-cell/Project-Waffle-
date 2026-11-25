// // const NaprimerDog = {
// //     width: 100, 
// //     name: "Arcadiy", 
// // } 

// export default NaprimerDog 



export default class Dog {
    static count = 0

    public width: number
    public name: String
    public height: number
    public homosexuality: boolean
    public position: Vector
    
    
    public constructor(Nam:String, Wid: number, Hei:number, Hom:boolean, Dots:Array<number>) {
        if (Nam === "Кошка")
            throw new Error("♥")
        if (Dots.length !== 3)
            throw new Error("х(")
        if (Wid < 10)
            console.log("Могла бы быть и пишрше")
        if (Wid > 50)
            console.log("Могла бы быть и поуже")
        if (Hei > 30) 
            console.log("Ненизкая")
        if (Hei < 10)
            console.log("Невысокая")
        if (Hom === true)
            console.log("Настоящий мужчина")
        else
            console.log("Фембой соевый")
        
        //@ts-ignore
        this.position = new Vector(...Dots)
        this.width = Wid 
        this.name = Nam
        this.height = Hei
        this.homosexuality = Hom
        
        
        Dog.count++

    }

    public bark() {
         console.log("Привет меня зовут ", this.name)
    }

    public oriention() {
        if (this.homosexuality === true)
            console.log("Примвет я по мальчикам, мой рост", this.height, this.position.lengTHs(), "метров от вас")
        else
            console.log("Извините") 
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

