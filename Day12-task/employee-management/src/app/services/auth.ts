import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(email: string, password: string): boolean {

    let user: User;

    if (email === 'admin@gmail.com' && password === 'Admin@123') {
      user = {
        email: email,
        role: 'ADMIN'
      };
    }
    else if (email === 'employee@gmail.com' && password === 'Employee@123') {
      user = {
        email: email,
        role: 'EMPLOYEE'
      };
    }
    else {
      return false;
    }

    localStorage.setItem('user', JSON.stringify(user));

    return true;
  }

  getUser(): User | null {
    const user = localStorage.getItem('user');

    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  getRole(): string | null {
    return this.getUser()?.role ?? null;
  }

  logout(): void {
    localStorage.removeItem('user');
  }
}