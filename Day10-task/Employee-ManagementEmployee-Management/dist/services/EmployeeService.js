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
    employees = [];
    addEmployee(employee) {
        if ((0, Required_1.validate)(employee)) {
            this.employees.push(employee);
            console.log("Employee added successfully");
        }
        else {
            console.log("Employee validation failed");
        }
    }
    updateSalary(id, salary) {
        const employee = this.employees.find(emp => emp.id === id);
        if (employee) {
            employee.salary = salary;
            console.log("Salary updated successfully");
        }
        else {
            console.log("Employee not found");
        }
    }
    searchEmployee(id) {
        return this.employees.find(emp => emp.id === id);
    }
    displayEmployees() {
        console.log("\n--- Employee List ---");
        for (const employee of this.employees) {
            employee.displayEmployee();
            console.log("------------------------");
        }
    }
    deleteEmployee(id) {
        const index = this.employees.findIndex(emp => emp.id === id);
        if (index !== -1) {
            this.employees.splice(index, 1);
            console.log("Employee deleted successfully");
        }
        else {
            console.log("Employee not found");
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
