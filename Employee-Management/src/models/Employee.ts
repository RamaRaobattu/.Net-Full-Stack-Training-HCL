import {LogClass} from "../decorators/LogClass";
import {Required} from "../decorators/Required";
export type employementType ="Full-Time" | "part timme";
export interface EmployeeDetails{
    id: number;
    name: string;
    email: string;
    salary: number;
    isActive: boolean;
    employementType: string;
    phone?: string;
}
@LogClass
export class Employee implements EmployeeDetails{
    @Required
    id: number;
    @Required
    name:string;
    @Required
    email: string;
    salary: number;
    isActive: boolean;
    employementType: string;
    phone?: string;
    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        employementType: string,
        phone?: string

    ){
        this.id=id;
        this.name=name;
        this.email = email;
        this.salary = salary;
        this.isActive = true;
        this.employementType = employementType;
        this.phone = phone;
    }
    display(): void {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Active:", this.isActive);
        console.log("Employment Type:", this.employementType);
        console.log("Phone:", this.phone);
    }

}
