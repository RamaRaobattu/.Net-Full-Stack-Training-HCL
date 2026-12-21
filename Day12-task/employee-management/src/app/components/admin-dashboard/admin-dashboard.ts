import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EMPLOYEES } from '../../data/employee-data';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  employees: Employee[] = EMPLOYEES;

}