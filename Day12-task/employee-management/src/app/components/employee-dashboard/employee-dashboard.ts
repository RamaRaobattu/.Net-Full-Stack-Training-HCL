import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EMPLOYEES } from '../../data/employee-data';
import { TASKS } from '../../data/task-data';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  tasks = TASKS;

  constructor(private authService: AuthService) {}

  get employee() {
    return EMPLOYEES.find(
      emp => emp.email === this.authService.getUser()?.email
    );
  }
}