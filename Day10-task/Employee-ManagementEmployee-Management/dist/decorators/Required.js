"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validate = validate;
const requiredProperties = new Map();
function Required(target, key) {
    const properties = requiredProperties.get(target) || [];
    properties.push(key);
    requiredProperties.set(target, properties);
}
function validate(obj) {
    const properties = requiredProperties.get(Object.getPrototypeOf(obj)) || [];
    let isValid = true;
    for (const key of properties) {
        const value = obj[key];
        if (value === undefined || value === null || value === "") {
            console.log("Validation Failed: " + key + " is required");
            isValid = false;
        }
        else {
            console.log("Validation Successful: " + key);
        }
    }
    return isValid;
}
