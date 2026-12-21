import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {

    const success = this.authService.login(
      this.email,
      this.password
    );

    if (success) {

      this.errorMessage = '';

      if (this.authService.getRole() === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      }
      else {
        this.router.navigate(['/employee/dashboard']);
      }

    }
    else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}