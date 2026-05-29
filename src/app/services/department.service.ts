// src/app/services/department.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, NewDepartment } from '../models/department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private readonly apiUrl = 'http://localhost:8081/api/departments';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl);
  }

  create(dept: NewDepartment): Observable<Department> {
    return this.http.post<Department>(this.apiUrl, dept);
  }

  update(id: number, dept: NewDepartment): Observable<Department> {
    return this.http.put<Department>(`${this.apiUrl}/${id}`, dept);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 📥 EXPORT EXCEL
  exportExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export`, {
      responseType: 'blob'
    });
  }

  // 📤 IMPORT EXCEL
  importExcel(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.apiUrl}/import`, formData);
  }

}

