export abstract class Shape{
    constructor(private _x:number,private _y:number){

    }
    get x():number{
        return this._x;
    }

    get y():number{
        return this._y;
    }

    set x(valuex:number){
        this._x=valuex;
    }

    set y(valuey:number){
        this._y=valuey;
    }

    getInfo():string{
        return `x=${this._x} , y=${this._y}`
    }

    abstract CalculateArea():number;
}