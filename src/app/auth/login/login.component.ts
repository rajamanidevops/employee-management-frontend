import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  login(): void {
    if (this.loading) return;

    if (!this.email || !this.password) {
      this.openSnack('Email and password are required');
      return;
    }

    this.loading = true;

    this.auth.login({
      email: this.email.trim().toLowerCase(),
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (!res?.success) {
          this.openSnack(res?.message || 'Invalid email or password');
          return;
        }

        // Use backend role and email
        const role = res.role || 'USER';
        const email = this.email.trim().toLowerCase();

        // Save to localStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('email', email);
        localStorage.setItem('role', role);
        localStorage.setItem('user', JSON.stringify({ email, role }));

        this.openSnack('Login successful');

        // Navigate based on role
        setTimeout(() => {
          if (role === 'ADMIN') {
            this.router.navigate(['/app/dashboard']);
          } else {
            this.router.navigate(['/app/profile']);
          }
        });
      },
      error: (err) => {
        this.loading = false;
        this.openSnack(err?.error?.message || 'Server error. Please try again');
      }
    });
  }

  private openSnack(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 2500,
      verticalPosition: 'top'
    });
  }
}
