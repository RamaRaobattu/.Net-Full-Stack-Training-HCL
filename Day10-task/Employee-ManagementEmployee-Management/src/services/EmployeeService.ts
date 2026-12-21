import { Employee } from '../models/Employee';
import { LogMethod } from '../decorators/LogMethod';
import { validate } from '../decorators/Required';

export class EmployeeService {

    employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {

        if (validate(employee)) {

            this.employees.push(employee);

            console.log("Employee added successfully");

        } else {

            console.log("Employee validation failed");

        }
    }

    @LogMethod
    updateSalary(id: number, salary: number): void {

        const employee = this.employees.find(
            emp => emp.id === id
        );

        if (employee) {

            employee.salary = salary;

            console.log("Salary updated successfully");

        } else {

            console.log("Employee not found");

        }
    }

    searchEmployee(id: number): Employee | undefined {

        return this.employees.find(emp => emp.id === id);

    }

    displayEmployees(): void {

        console.log("\n--- Employee List ---");

        for (const employee of this.employees) {

            employee.displayEmployee();

            console.log("------------------------");

        }
    }

    deleteEmployee(id: number): void {

        const index = this.employees.findIndex(
            emp => emp.id === id
        );

        if (index !== -1) {

            this.employees.splice(index, 1);

            console.log("Employee deleted successfully");

        } else {

            console.log("Employee not found");

        }
    }
}