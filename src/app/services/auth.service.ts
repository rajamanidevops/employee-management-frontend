import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // 🔹 LOGIN
  login(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, data);
  }

  // 🔹 REGISTER
  register(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, data);
  }

  // 🔹 FORGOT PASSWORD
  forgotPassword(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/forgot-password`, data);
  }

  // 🔹 SAVE LOGGED-IN USER EMAIL
  saveEmail(email: string): void {
    localStorage.setItem('userEmail', email);
  }

  // 🔹 GET LOGGED-IN USER EMAIL
  getEmail(): string {
    return localStorage.getItem('userEmail') || '';
  }

  // 🔹 LOGOUT
  logout(): void {
    localStorage.removeItem('userEmail');
  }

  // 🔹 CHECK LOGIN STATUS
  isLoggedIn(): boolean {
    return !!localStorage.getItem('userEmail');
  }
}


