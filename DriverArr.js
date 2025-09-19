"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Circle_js_1 = require("./Circle.js");
var Rectangle_js_1 = require("./Rectangle.js");
// let mySchape=new Shape(44,22);
var myCircle = new Circle_js_1.Circle(44, 66, 33);
var myRectangle = new Rectangle_js_1.Rectangular(444, 555, 3, 7);
var myarr = [];
// myarr.push(mySchape);
myarr.push(myCircle);
myarr.push(myRectangle);
for (var _i = 0, myarr_1 = myarr; _i < myarr_1.length; _i++) {
    var tempshape = myarr_1[_i];
    console.log(tempshape.getInfo());
    console.log(tempshape.CalculateArea());
}
