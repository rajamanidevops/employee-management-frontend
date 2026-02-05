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
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userEmail', this.email.trim().toLowerCase()); // IMPORTANT
          localStorage.setItem('user', JSON.stringify(res.data));

          this.router.navigateByUrl('/app/dashboard');
        } else {
          this.openSnack(res?.message || 'Login failed');
        }
      },
      error: () => {
        this.loading = false;
        this.openSnack('Server error');
      }
    });
  }

  private openSnack(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 2500,
      verticalPosition: 'top'
    });
  }
}
