import { Employee } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";
import { validate } from "../decorators/Required";

export class EmployeeService {

    employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): boolean {

        if (validate(employee)) {
            this.employees.push(employee);
            console.log("Employee added successfully");
            return true;
        } else {
            console.log("Failed to add employee");
            return false;
        }
    }

    @LogMethod
    updateSalary(id: number, salary: number): void {

        let employee = this.employees.find(
            emp => emp.id === id
        );

        if (employee) {
            employee.salary = salary;
            console.log("Salary updated successfully");
        } else {
            console.log("Employee not found");
        }
    }

    displayEmployees(): void {

        for (let employee of this.employees) {
            employee.display();
            console.log("--------------------");
        }
    }
}