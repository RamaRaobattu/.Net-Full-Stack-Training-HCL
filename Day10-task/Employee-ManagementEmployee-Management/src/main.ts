import { Employee } from './models/Employee';
import Department from './models/Department';
import { Manager } from './models/Manager';
import { EmployeeService } from './services/EmployeeService';

// Create Department

const department = new Department(
    101,
    "Information Technology",
    "Hyderabad"
);

department.displayDepartment();

// Create Employees

const emp1 = new Employee(
    1,
    "Sai",
    "sai@gmail.com",
    35000,
    "IT",
    true,
    "Full-Time",
    {
        phone: "9876543210",
        address: "Vijayawada"
    }
);

const emp2 = new Employee(
    2,
    "Ravi",
    "ravi@gmail.com",
    30000,
    "HR",
    true,
    "Part-Time",
    {
        phone: "9876543211"
    }
);

// Invalid Employee

const emp3 = new Employee(
    3,
    "",
    "",
    25000,
    "IT",
    true,
    "Full-Time",
    {
        phone: "9876543212"
    }
);

// Create Manager

const manager = new Manager(
    4,
    "Arjun",
    "arjun@gmail.com",
    75000,
    "IT",
    true,
    "Full-Time",
    {
        phone: "9876543213"
    },
    10
);

// Create Employee Service

const service = new EmployeeService();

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
} else {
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