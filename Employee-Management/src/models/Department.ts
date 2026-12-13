import { Employee } from "./Employee";

export default class Department {

    id: number;
    name: string;
    employees: Employee[] = [];

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    addEmployee(employee: Employee): void {
        this.employees.push(employee);
    }

    displayDepartment(): void {
        console.log("Department ID:", this.id);
        console.log("Department Name:", this.name);
        console.log("Total Employees:", this.employees.length);

        for (let employee of this.employees) {
            console.log(employee.name);
        }
    }
}