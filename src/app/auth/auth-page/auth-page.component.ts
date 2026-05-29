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

  // LOGIN
  email = '';
  password = '';

  // REGISTER
  name = '';
  regEmail = '';
  regPassword = '';

  // FORGOT
  forgotEmail = '';
  newPassword = '';
  confirmPassword = '';

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef // ✅ Inject ChangeDetectorRef
  ) {}

  switchMode(mode: Mode) {
    this.mode = mode;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges(); // ✅ Fix NG0100
  }

  login() {
    if (this.loading) return;

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges(); // ✅ Fix NG0100

    this.auth.login({
      email: this.email.trim().toLowerCase(),
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res.success) {
          const role = res.role || 'USER';
          const email = this.email.trim().toLowerCase();

          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('email', email);
          localStorage.setItem('role', role);

          this.successMessage = 'Login successful';
          this.cdr.detectChanges(); // ✅ Fix NG0100
          this.snackBar.open(this.successMessage, 'Close', { duration: 2000, verticalPosition: 'top' });

          setTimeout(() => {
            if (role === 'ADMIN') this.router.navigate(['/app/dashboard']);
            else this.router.navigate(['/app/profile']);
          }, 0);
        } else {
          this.errorMessage = res.message || 'Invalid credentials';
          this.cdr.detectChanges(); // ✅ Fix NG0100
          this.snackBar.open(this.errorMessage, 'Close', { duration: 2500, verticalPosition: 'top' });
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Server error';
        this.cdr.detectChanges(); // ✅ Fix NG0100
        this.snackBar.open(this.errorMessage, 'Close', { duration: 2500, verticalPosition: 'top' });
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
    this.cdr.detectChanges(); // ✅ Fix NG0100

    this.auth.register({
      name: this.name,
      email: this.regEmail,
      password: this.regPassword
    }).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.cdr.detectChanges(); // ✅ Fix NG0100
        this.snackBar.open(res.message || 'Registration successful', 'Close', { duration: 2500 });
        this.switchMode('login');
      },
      error: (err) => {
        this.loading = false;
        this.cdr.detectChanges(); // ✅ Fix NG0100
        this.showError(err?.error?.message || 'Registration failed');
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
    this.cdr.detectChanges(); // ✅ Fix NG0100

    this.auth.forgotPassword({
      email: this.forgotEmail,
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.cdr.detectChanges(); // ✅ Fix NG0100
        this.snackBar.open(res.message || 'Password updated', 'Close', { duration: 2500 });
        this.switchMode('login');
      },
      error: (err) => {
        this.loading = false;
        this.cdr.detectChanges(); // ✅ Fix NG0100
        this.showError(err?.error?.message || 'Reset failed');
      }
    });
  }

  private showError(msg: string) {
    this.errorMessage = msg;
    this.cdr.detectChanges(); // ✅ Fix NG0100
    this.snackBar.open(msg, 'Close', { duration: 2500, verticalPosition: 'top' });
  }
}
