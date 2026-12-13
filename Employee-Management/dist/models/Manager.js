"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = require("./Employee");
class Manager extends Employee_1.Employee {
    constructor(id, name, email, salary, employmentType, department, teamSize) {
        super(id, name, email, salary, employmentType);
        this.department = department;
        this.teamSize = teamSize;
    }
    displayManager() {
        this.display();
        console.log("Department:", this.department);
        console.log("Team Size:", this.teamSize);
    }
}
exports.Manager = Manager;
