import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminAttendanceService {

  private adminUrl = 'http://localhost:8081/api/admin';

  constructor(private http: HttpClient) {}

  /* ===================== ATTENDANCE ===================== */

  getAttendance(params: any): Observable<any> {
    return this.http.get<any>(
      `${this.adminUrl}/attendance/list`,
      { params }
    );
  }

 exportCsv(email: string, month: number, year: number): Observable<Blob> {
  const params = new HttpParams()
    .set('email', email)
    .set('month', month)
    .set('year', year);

  return this.http.get(
    `${this.adminUrl}/attendance/monthly/export`,
    {
      params,
      responseType: 'blob'
    }
  );
}
  /* ===================== DASHBOARD ===================== */

  getDashboardCards(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/dashboard/cards`);
  }

  getDonut(): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/dashboard/donut`);
  }

  /* ===================== DEPARTMENTS ===================== */

 getDepartments(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8081/api/departments');
  }


  /* ===================== LEAVE (ADMIN) ===================== */



  /* ===================== BULK UPLOAD ===================== */

  bulkUpload(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(
      `${this.adminUrl}/attendance/bulk-upload`,
      formData
    );
  }

  /* ===================== HOLIDAYS ===================== */

  getHolidays(): Observable<any[]> {
    return this.http.get<any[]>(`${this.adminUrl}/holidays`);
  }

  addHoliday(holiday: any): Observable<any> {
    return this.http.post(`${this.adminUrl}/holidays`, holiday);
  }
  updateAttendance(id: number, data: any): Observable<any> {
  return this.http.put(
    `${this.adminUrl}/attendance/${id}`,
    data
  );
}
}