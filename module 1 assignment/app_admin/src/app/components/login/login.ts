import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { User } from '../../models/user';
import { AuthenticationService } from '../../services/authentication';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  formError = '';
  submitting = false;

  constructor(
    private readonly authenticationService: AuthenticationService,
    private readonly router: Router
  ) {}

  onLoginSubmit(): void {
    this.formError = '';

    if (!this.email || !this.password) {
      this.formError = 'Email and password are required.';
      return;
    }

    this.submitting = true;

    const user: User = {
      name: '',
      email: this.email
    };

    this.authenticationService.login(user, this.password).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/trips']);
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.formError = 'Login failed. Check your email and password.';
        this.submitting = false;
      }
    });
  }
}
