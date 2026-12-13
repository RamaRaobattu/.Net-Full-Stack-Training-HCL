"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, key, descriptor) {
    let originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Method name: " + key);
        console.log("Method execution started");
        let result = originalMethod.apply(this, args);
        console.log("Method execution commpiled");
        return result;
    };
}
