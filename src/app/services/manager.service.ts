import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ManagerService {

  private attendanceApi = 'http://localhost:8081/api/manager/attendance';
  private leaveApi = 'http://localhost:8081/api/manager/leaves';

  constructor(private http: HttpClient) {}

  // ================= ATTENDANCE OVERRIDE =================

  overrideAttendance(payload: any): Observable<any> {
    return this.http.post(`${this.attendanceApi}/override`, payload);
  }

  // ✅ ADD THIS (TEAM ATTENDANCE)
getTeamAttendance(from?: string, to?: string, date?: string): Observable<any[]> {

  if (date) {
    return this.http.get<any[]>(
      `${this.attendanceApi}/team?date=${date}`
    );
  }

  if (from && to) {
    return this.http.get<any[]>(
      `${this.attendanceApi}/team?from=${from}&to=${to}`
    );
  }

  return this.http.get<any[]>(
    `${this.attendanceApi}/team`
  );
}

  // ================= LEAVE =================

  getPendingLeaves(): Observable<any[]> {
    return this.http.get<any[]>(`${this.leaveApi}/pending`);
  }

  approveLeave(id: number) {
    return this.http.put(`${this.leaveApi}/${id}/approve`, {});
  }

 rejectLeave(id: number, remarks: string) {
  return this.http.put(`${this.leaveApi}/${id}/reject`, {
    status: 'REJECTED',
    remarks: remarks
  });
}

isManager(): Observable<boolean> {
  return this.http.get<boolean>(
    'http://localhost:8081/api/manager/leaves/is-manager'
  );
}

// ALL LEAVES (important)
getAllLeaves(): Observable<any[]> {
  return this.http.get<any[]>(`${this.leaveApi}/all`);
}

// SUMMARY CARDS
getLeaveSummary(): Observable<any> {
  return this.http.get<any>(`${this.leaveApi}/summary`);
}
}