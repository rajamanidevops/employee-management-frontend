import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id?: number;
  empNo: string; // your employee ID
  name: string;
  email: string;
  department: {
    deptId: number; // backend expects this field
    name?: string;
    description?: string;
  };
}


@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private api = 'http://localhost:8080/api/employees'; 

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.api);
  }

  create(emp: any): Observable<Employee> {
    return this.http.post<Employee>(this.api, emp);
  }

  update(id: number, emp: any): Observable<Employee> {
    return this.http.put<Employee>(`${this.api}/${id}`, emp);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}

 