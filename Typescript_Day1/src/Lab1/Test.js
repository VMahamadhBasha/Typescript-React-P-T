"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Test;
function Test() {
    var a = 10;
    console.log(a);
    //a="basha";
    console.log(a);
    //Cannot redeclare block-scoped variable 'a'.
    // node Test.js    10     basha  it won't show any erros
    // we Can't redeclare the number type of variable to string type in js.only we can assign similar type of data. 
}
Test();
