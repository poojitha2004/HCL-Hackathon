import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  login() {
    if (this.email === 'admin@test.com' && this.password === '1234') {
      localStorage.setItem('token', 'test-token');
      this.router.navigate(['/products']);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}