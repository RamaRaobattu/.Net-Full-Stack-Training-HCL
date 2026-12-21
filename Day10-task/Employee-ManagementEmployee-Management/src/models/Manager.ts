import { Employee, EmploymentType, EmployeeDetails } from './Employee';

export class Manager extends Employee {

    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        department: string,
        isActive: boolean,
        employmentType: EmploymentType,
        details: EmployeeDetails,
        teamSize: number
    ) {
        super(
            id,
            name,
            email,
            salary,
            department,
            isActive,
            employmentType,
            details
        );

        this.teamSize = teamSize;
    }

    displayManager(): void {

        this.displayEmployee();

        console.log("Team Size:", this.teamSize);

    }
}