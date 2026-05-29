/*import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ================= USER =================

  // Apply leave
  applyLeave(payload: {
    email: string;
    startDate: string;
    endDate: string;
    reason: string;
  }): Observable<any> {
    return this.http.post(`${this.baseUrl}/leave/apply`, payload);
  }

  // View my leaves
  getMyLeaves(email: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/leave/my/${email}`);
  }

  // ================= ADMIN =================

  // Get all pending leaves
  getPendingLeaves(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/leave/pending`);
  }

  // Approve leave
  approveLeave(leaveId: number): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/admin/leave/approve/${leaveId}`,
      {}
    );
  }

  // Reject leave
  rejectLeave(leaveId: number): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/admin/leave/reject/${leaveId}`,
      {}
    );
  }
}*/
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LeaveService {

  private employeeApi = 'http://localhost:8081/api/employee/leaves';
  private managerApi = 'http://localhost:8081/api/manager/leaves';

  constructor(private http: HttpClient) {}

  // ================= EMPLOYEE =================

  applyLeave(payload: any): Observable<any> {
    return this.http.post(this.employeeApi, payload);
  }

  getMyLeaves(): Observable<any[]> {
    return this.http.get<any[]>(this.employeeApi);
  }

  getLeaveBalance(): Observable<any> {
    return this.http.get<any>(`${this.employeeApi}/balance`);
  }
  getLeaveBalanceByEmail(email: string) {
  return this.http.get<any>(`http://localhost:8081/api/employee/leaves/balance/${email}`);
}

  // ================= MANAGER =================

  getPendingLeaves(): Observable<any[]> {
    return this.http.get<any[]>(`${this.managerApi}/pending`);
  }

  approveLeave(id: number): Observable<any> {
    return this.http.put(`${this.managerApi}/${id}/approve`, {});
  }

  rejectLeave(id: number): Observable<any> {
    return this.http.put(`${this.managerApi}/${id}/reject`, {});
  }
}