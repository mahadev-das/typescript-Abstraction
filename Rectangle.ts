import { Shape } from "./Shape";

export class Rectangular extends Shape{
    CalculateArea(): number {
        return this._width *this._length
    }
    
    
    constructor(thex:number,they:number,private _width:number,private _length:number){
        super(thex,they);
    }

    get width():number{
        return this._width;
    }
    get length():number{
        return this._length
    }

    set width(valueWidth:number){
        this._width=valueWidth;
    }
    set length(valueLength:number){
        this._length=valueLength;
    }

    getInfo(): string {
        return super.getInfo() + ` width=${this._width} length=${this._length}`
    }


}