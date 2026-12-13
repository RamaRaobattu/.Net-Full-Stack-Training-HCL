import { Employee } from "./models/Employee";
import Department from "./models/Department";
import { Manager } from "./models/Manager";
import { EmployeeService } from "./services/EmployeeService";

console.log("===== Employee Management Application =====");

// Creating employee objects

let emp1 = new Employee(
    101, "Sai", "sai@gmail.com", 35000, "Full-Time"
);

let emp2 = new Employee(
    102, "Ravi", "ravi@gmail.com", 25000, "Part-Time"
);

// Invalid employee

let emp3 = new Employee(
    103, "", "", 30000, "Full-Time"
);

// Creating manager object

let manager = new Manager(
    201, "Kiran", "kiran@gmail.com",
    75000, "Full-Time", "IT", 10
);

// Creating service object

let service = new EmployeeService();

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

let department = new Department(1, "IT");

department.addEmployee(emp1);
department.addEmployee(emp2);
department.addEmployee(manager);

department.displayDepartment();

// Displaying manager details

console.log("\n===== Manager Details =====");

manager.displayManager();