"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = require("./models/Employee");
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = require("./models/Manager");
const EmployeeService_1 = require("./services/EmployeeService");
console.log("===== Employee Management Application =====");
// Creating employee objects
let emp1 = new Employee_1.Employee(101, "Sai", "sai@gmail.com", 35000, "Full-Time");
let emp2 = new Employee_1.Employee(102, "Ravi", "ravi@gmail.com", 25000, "Part-Time");
// Invalid employee
let emp3 = new Employee_1.Employee(103, "", "", 30000, "Full-Time");
// Creating manager object
let manager = new Manager_1.Manager(201, "Kiran", "kiran@gmail.com", 75000, "Full-Time", "IT", 10);
// Creating service object
let service = new EmployeeService_1.EmployeeService();
// Adding employees
console.log("\n===== Adding Employees =====");
service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(emp3);
service.addEmployee(manager);
// Updating salary
console.log("\n===== Updating Salary =====");
service.updateSalary(101, 45000);
// Displaying employees
console.log("\n===== Employee Details =====");
service.displayEmployees();
// Creating department
console.log("\n===== Department Details =====");
let department = new Department_1.default(1, "IT");
department.addEmployee(emp1);
department.addEmployee(emp2);
department.addEmployee(manager);
department.displayDepartment();
// Displaying manager details
console.log("\n===== Manager Details =====");
manager.displayManager();
