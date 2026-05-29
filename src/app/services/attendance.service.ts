import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AttendanceService {

  private baseUrl = 'http://localhost:8081/api/attendance';

  constructor(private http: HttpClient) {}

  // ================= CHECK-IN / OUT =================

  checkIn(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/check-in/${email}`, {});
  }

  checkOut(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/check-out/${email}`, {});
  }

  // ================= DASHBOARD =================

  getPresent(email: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/present/${email}`);
  }

  getLate(email: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/late/${email}`);
  }

  getAbsent(email: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/absent/${email}`);
  }

  getLeaveCount(email: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/leave/${email}`);
  }

  // ================= MONTHLY =================

  getMonthly(email: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/monthly/${email}`);
  }

getCalendar(email: string, year: number, month: number): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.baseUrl}/calendar?email=${email}&year=${year}&month=${month}`
  );
}
}