import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string | null;
  role?: 'ADMIN' | 'USER';
  email?: string; // optional if backend sends it
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private baseUrl = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient) {}

  login(payload: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, payload)
      .pipe(
        tap(res => {
          if (res.success) {
            // Use email from request if backend doesn't return it
            const email = payload.email.trim().toLowerCase();
            const role = res.role || 'USER';

            localStorage.setItem('email', email);
            localStorage.setItem('role', role);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify({ email, role }));
          }
        })
      );
  }

  register(payload: { name: string; email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, payload);
  }

  forgotPassword(payload: { email: string; newPassword: string; confirmPassword: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/forgot-password`, payload);
  }

  getEmail(): string { return localStorage.getItem('email') || ''; }
  getRole(): 'ADMIN' | 'USER' | '' {
    const role = localStorage.getItem('role'); 
    return role === 'ADMIN' || role === 'USER' ? role : '';
  }

  isAdmin(): boolean { return this.getRole() === 'ADMIN'; }
  isUser(): boolean { return this.getRole() === 'USER'; }
  isLoggedIn(): boolean { return localStorage.getItem('isLoggedIn') === 'true'; }
  logout(): void { localStorage.clear(); }
}
