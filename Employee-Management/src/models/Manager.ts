import { Employee, employementType } from "./Employee";

export class Manager extends Employee {

    department: string;
    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        employmentType: employementType,
        department: string,
        teamSize: number
    ) {
        super(id, name, email, salary, employmentType);

        this.department = department;
        this.teamSize = teamSize;
    }

    displayManager(): void {
        this.display();

        console.log("Department:", this.department);
        console.log("Team Size:", this.teamSize);
    }
}