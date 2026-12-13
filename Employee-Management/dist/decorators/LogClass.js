"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(target) {
    console.log("Class decorator is executed");
    console.log("class Name: " + target.name);
}
