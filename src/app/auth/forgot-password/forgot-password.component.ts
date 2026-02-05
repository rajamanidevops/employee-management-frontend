import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.component.html'
})
export class ForgotPasswordComponent {

  email = '';
  newPassword = '';
  confirmPassword = '';

  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  resetPassword() {

    if (this.loading) return;

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email || !this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'All fields are required';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.loading = true;

    this.auth.forgotPassword({
      email: this.email.trim(),
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res?.success) {
          this.successMessage = 'Password reset successful';
          this.router.navigate(['/auth']);
        } else {
          this.errorMessage = res?.message || 'User not found';
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err?.error?.message || 'Invalid request';
      }
    });
  }

  // ✅ ADD THIS FUNCTION
  backToLogin() {
    this.router.navigate(['/auth']);
  }
}
