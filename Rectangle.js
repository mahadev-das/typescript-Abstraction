"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangular = void 0;
var Shape_1 = require("./Shape");
var Rectangular = /** @class */ (function (_super) {
    __extends(Rectangular, _super);
    function Rectangular(thex, they, _width, _length) {
        var _this = _super.call(this, thex, they) || this;
        _this._width = _width;
        _this._length = _length;
        return _this;
    }
    Rectangular.prototype.CalculateArea = function () {
        return this._width * this._length;
    };
    Object.defineProperty(Rectangular.prototype, "width", {
        get: function () {
            return this._width;
        },
        set: function (valueWidth) {
            this._width = valueWidth;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rectangular.prototype, "length", {
        get: function () {
            return this._length;
        },
        set: function (valueLength) {
            this._length = valueLength;
        },
        enumerable: false,
        configurable: true
    });
    Rectangular.prototype.getInfo = function () {
        return _super.prototype.getInfo.call(this) + " width=".concat(this._width, " length=").concat(this._length);
    };
    return Rectangular;
}(Shape_1.Shape));
exports.Rectangular = Rectangular;
