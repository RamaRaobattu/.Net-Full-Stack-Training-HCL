"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    departmentId;
    departmentName;
    location;
    constructor(departmentId, departmentName, location) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
    }
    displayDepartment() {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.location);
    }
}
exports.default = Department;
