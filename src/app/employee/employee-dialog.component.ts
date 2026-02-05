import { Component, OnInit, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';

@Component({
  selector: 'app-employee-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrls: ['./employee-dialog.component.css']
})
export class EmployeeDialogComponent implements OnInit {

  private dialogRef = inject(MatDialogRef<EmployeeDialogComponent>);
  private data = inject<any>(MAT_DIALOG_DATA);
  private departmentService = inject(DepartmentService);

  employee: {
    empNo: number;
    name: string;
    email: string;
    departmentId: number | null;
  } = {
    empNo: 0,
    name: '',
    email: '',
    departmentId: null
  };

  departments: Department[] = [];

  constructor() {
    if (this.data) {
      this.employee = {
        empNo: this.data.empNo ?? 0,
        name: this.data.name ?? '',
        email: this.data.email ?? '',
        departmentId: this.data.department?.deptId ?? null
      };
    }
  }

  ngOnInit(): void {
    this.departmentService.getAll().subscribe({
      next: (data: Department[]) => this.departments = data,
      error: () => alert('Failed to load departments')
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    const dept = this.departments.find(
      d => d.deptId === this.employee.departmentId
    );

    if (!dept) {
      alert('Please select a department');
      return;
    }

    const employeeToSend = {
      empNo: this.employee.empNo,
      name: this.employee.name,
      email: this.employee.email,
      department: {
        deptId: dept.deptId,
        name: dept.name,
        description: dept.description
      }
    };

    this.dialogRef.close(employeeToSend);
  }
}


 
 


