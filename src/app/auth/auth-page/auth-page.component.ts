import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

type Mode = 'login' | 'register' | 'forgot';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth-page.component.html',
  styleUrls: ['./auth-page.component.css']
})
export class AuthPageComponent {

  mode: Mode = 'login';

  // Login
  email = '';
  password = '';

  // Register
  name = '';
  regEmail = '';
  regPassword = '';

  // Forgot
  forgotEmail = '';
  newPassword = '';
  confirmPassword = '';

  loading = false;

  constructor(
    private auth: AuthService,
    private snackBar: MatSnackBar,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  switchMode(mode: Mode) {
    this.mode = mode;
  }

  // ================= LOGIN =================
    login() {
  if (this.loading) return;

  this.loading = true;

  this.auth.login({
    email: this.email.trim().toLowerCase(),
    password: this.password
  }).subscribe({
    next: (res: any) => {
      this.loading = false;

      if (res?.success) {
        this.snackBar.open('Login successful', 'Close', {
          duration: 2000,
          verticalPosition: 'top'
        });

        localStorage.setItem('isLoggedIn', 'true');

        // ✅ KEEP EXISTING (DO NOT REMOVE)
       

        // ✅ ADD THIS LINE (PROFILE NEEDS THIS)
        localStorage.setItem('email', this.email.trim().toLowerCase());

        localStorage.setItem('user', JSON.stringify({
           email: this.email.trim().toLowerCase()
        }));


        this.router.navigateByUrl('/app/dashboard');
      } else {
        this.showError(res?.message || 'Invalid credentials');
      }
    },
    error: (err) => {
      this.loading = false;
      this.showError(err?.error?.message || 'Server error');
    }
  });
}
  // ================= REGISTER =================
  register() {
    if (!this.name || !this.regEmail || !this.regPassword) {
      this.showError('All fields are required');
      return;
    }

    this.loading = true;

    this.auth.register({
      name: this.name,
      email: this.regEmail,
      password: this.regPassword
    }).subscribe({
      next: (res: any) => {
        setTimeout(() => {
          this.loading = false;

          this.snackBar.open(res.message || 'Registration successful', 'Close', {
            duration: 2500,
            verticalPosition: 'top'
          });

          this.switchMode('login');
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        setTimeout(() => {
          this.loading = false;
          this.showError(err?.error?.message || 'Registration failed');
          this.cdr.detectChanges();
        });
      }
    });
  }

  // ================= FORGOT PASSWORD =================
  forgotPassword() {
    if (!this.forgotEmail || !this.newPassword || !this.confirmPassword) {
      this.showError('All fields are required');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.showError('Passwords do not match');
      return;
    }

    this.loading = true;

    this.auth.forgotPassword({
      email: this.forgotEmail,
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (res: any) => {
        setTimeout(() => {
          this.loading = false;

          this.snackBar.open(res.message || 'Password updated', 'Close', {
            duration: 2500,
            verticalPosition: 'top'
          });

          this.switchMode('login');
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        setTimeout(() => {
          this.loading = false;
          this.showError(err?.error?.message || 'Reset failed');
          this.cdr.detectChanges();
        });
      }
    });
  }

  // ================= COMMON =================
  private showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }
}
