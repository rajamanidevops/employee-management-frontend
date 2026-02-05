import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {

    if (this.loading) return;

    this.successMessage = '';
    this.errorMessage = '';

    if (!this.name || !this.email || !this.password) {
      this.errorMessage = 'All fields are required';
      return;
    }

    this.loading = true;

    this.auth.register({
      name: this.name.trim(),
      email: this.email.trim().toLowerCase(),
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res.success) {
          this.successMessage = 'Registration successful. Please login.';
          setTimeout(() => {
            this.router.navigate(['/auth']);
          }, 1200);
        } else {
          this.errorMessage = res.message;
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Registration failed';
      }
    });
  }
}
