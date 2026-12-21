"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = require("./models/Employee");
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = require("./models/Manager");
const EmployeeService_1 = require("./services/EmployeeService");
// Create Department
const department = new Department_1.default(101, "Information Technology", "Hyderabad");
department.displayDepartment();
// Create Employees
const emp1 = new Employee_1.Employee(1, "Sai", "sai@gmail.com", 35000, "IT", true, "Full-Time", {
    phone: "9876543210",
    address: "Vijayawada"
});
const emp2 = new Employee_1.Employee(2, "Ravi", "ravi@gmail.com", 30000, "HR", true, "Part-Time", {
    phone: "9876543211"
});
// Invalid Employee
const emp3 = new Employee_1.Employee(3, "", "", 25000, "IT", true, "Full-Time", {
    phone: "9876543212"
});
// Create Manager
const manager = new Manager_1.Manager(4, "Arjun", "arjun@gmail.com", 75000, "IT", true, "Full-Time", {
    phone: "9876543213"
}, 10);
// Create Employee Service
const service = new EmployeeService_1.EmployeeService();
// Add Employees
console.log("\n--- Adding Employees ---");
service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(emp3);
// Display Employees
service.displayEmployees();
// Update Salary
console.log("\n--- Updating Salary ---");
service.updateSalary(1, 45000);
// Search Employee
console.log("\n--- Searching Employee ---");
const result = service.searchEmployee(1);
if (result) {
    result.displayEmployee();
}
else {
    console.log("Employee not found");
}
// Display Manager
console.log("\n--- Manager Details ---");
manager.displayManager();
// Delete Employee
console.log("\n--- Deleting Employee ---");
service.deleteEmployee(2);
// Final Employee List
service.displayEmployees();
