import { Shape } from "./Shape.js";
import { Circle } from "./Circle.js";
import { Rectangular } from "./Rectangle.js";


// let mySchape=new Shape(44,22);
let myCircle=new Circle(44,66,33);
let myRectangle=new Rectangular(444,555,3,7);


let myarr:Shape[]=[];
// myarr.push(mySchape);
myarr.push(myCircle)
myarr.push(myRectangle)

for(let tempshape of myarr){
    console.log(tempshape.getInfo())
    console.log(tempshape.CalculateArea());
    
}