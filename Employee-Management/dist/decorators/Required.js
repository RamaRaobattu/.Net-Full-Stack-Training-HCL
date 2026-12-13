"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validate = validate;
const requiredProperties = [];
function Required(target, key) {
    requiredProperties.push(key);
}
function validate(employee) {
    let isValid = true;
    for (let key of requiredProperties) {
        if (employee[key] === undefined ||
            employee[key] === null ||
            employee[key] === "") {
            console.log(key + "  is required");
            isValid = false;
        }
    }
    if (isValid) {
        console.log("Employee validation sucessful");
    }
    return isValid;
}
