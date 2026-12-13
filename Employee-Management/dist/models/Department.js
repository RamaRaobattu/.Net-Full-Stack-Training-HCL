"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    constructor(id, name) {
        this.employees = [];
        this.id = id;
        this.name = name;
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    displayDepartment() {
        console.log("Department ID:", this.id);
        console.log("Department Name:", this.name);
        console.log("Total Employees:", this.employees.length);
        for (let employee of this.employees) {
            console.log(employee.name);
        }
    }
}
exports.default = Department;
