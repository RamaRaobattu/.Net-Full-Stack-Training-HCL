"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, key, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Method Name: " + key);
        console.log("Method Executed: " + key);
        return originalMethod.apply(this, args);
    };
}
