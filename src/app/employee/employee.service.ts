import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private api = 'http://localhost:8081/api/employees';

  constructor(private http: HttpClient) {}

  // GET ALL
  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.api);
  }

  // CREATE ✅ FIXED
  create(payload: any): Observable<Employee> {
    return this.http.post<Employee>(this.api, payload);
  }

  // UPDATE ✅ FIXED
  update(id: number, payload: any): Observable<Employee> {
    return this.http.put<Employee>(`${this.api}/${id}`, payload);
  }

  // DELETE
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  // EXPORT
  exportExcel(
    active?: boolean,
    quickFilter?: string,
    fromDate?: string,
    toDate?: string
  ): Observable<Blob> {
    return this.http.get(`${this.api}/export`, {
      params: {
        active: active ?? '',
        quickFilter: quickFilter ?? '',
        fromDate: fromDate ?? '',
        toDate: toDate ?? ''
      },
      responseType: 'blob'
    });
  }

  // IMPORT
  importExcel(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.api}/import`, formData, {
      responseType: 'text'
    });
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.api}/${id}`);
  }
}