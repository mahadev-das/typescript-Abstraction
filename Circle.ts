import { Shape } from "./Shape.js"

export class Circle extends Shape{

    CalculateArea():number{
        return Math.PI* Math.pow(this._radius,2)
    }
    
    constructor(thex:number,they:number,private _radius:number){
        super(thex,they);
    }
    

    get radius():number{
        return this._radius;
    }

    // set thex(valuex:number){
    //     this.thex=valuex;
    // }
    // set they(valuey:number){
    //     this.they=valuey;
    // }

    set radius(valueradius:number){
        this._radius=valueradius;
    }

    getInfo(): string {
        return super.getInfo()+` radius=${this._radius}`
    };
}