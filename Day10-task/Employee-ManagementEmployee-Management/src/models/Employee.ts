import { LogClass } from '../decorators/LogClass';
import { Required } from '../decorators/Required';

export type EmploymentType = "Full-Time" | "Part-Time";

export interface EmployeeDetails {
    phone: string;
    address?: string;
}

@LogClass
export class Employee {

    @Required
    id: number;

    @Required
    name: string;

    @Required
    email: string;

    salary: number;
    department: string;
    isActive: boolean;
    employmentType: EmploymentType;
    details: EmployeeDetails;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        department: string,
        isActive: boolean,
        employmentType: EmploymentType,
        details: EmployeeDetails
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.department = department;
        this.isActive = isActive;
        this.employmentType = employmentType;
        this.details = details;
    }

    displayEmployee(): void {

        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
        console.log("Active:", this.isActive);
        console.log("Employment Type:", this.employmentType);
        console.log("Contact Details:", this.details);

    }
}