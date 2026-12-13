"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        if ((0, Required_1.validate)(employee)) {
            this.employees.push(employee);
            console.log("Employee added successfully");
            return true;
        }
        else {
            console.log("Failed to add employee");
            return false;
        }
    }
    updateSalary(id, salary) {
        let employee = this.employees.find(emp => emp.id === id);
        if (employee) {
            employee.salary = salary;
            console.log("Salary updated successfully");
        }
        else {
            console.log("Employee not found");
        }
    }
    displayEmployees() {
        for (let employee of this.employees) {
            employee.display();
            console.log("--------------------");
        }
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
