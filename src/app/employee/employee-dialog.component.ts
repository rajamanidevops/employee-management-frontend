import { Component, OnInit, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DepartmentService } from '../services/department.service';
import { RoleService } from '../services/role.service';
import { Department } from '../models/department';
import { Role } from '../models/role';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { ViewEncapsulation } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee';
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
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrls: ['./employee-dialog.component.css'],
  encapsulation: ViewEncapsulation.None , 
  providers: [
  MatNativeDateModule,
  { provide: MAT_DATE_LOCALE, useValue: 'en-IN' }
]
})
export class EmployeeDialogComponent implements OnInit {

  private dialogRef = inject<MatDialogRef<EmployeeDialogComponent>>(MatDialogRef);
  private data = inject<any>(MAT_DIALOG_DATA, { optional: true });
  private departmentService = inject(DepartmentService);
  private roleService = inject(RoleService);
  private employeeService = inject(EmployeeService);
  private formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
}

employee = {
  empNo: '',
  name: '',
  email: '',
  departmentId: null as number | null,
  roleId: null as number | null,
  managerEmpNo: null as string | null,
  dateOfJoining: null as Date | null,
  dateOfLeaving: null as Date | null   // ✅ ADD
};

  departments: Department[] = [];
  roles: Role[] = [];
  employees: Employee[] = [];
constructor(private cdr: ChangeDetectorRef, ) {
  if (this.data) {
    this.employee = {
      empNo: this.data.empNo ?? '',
      name: this.data.name ?? '',
      email: this.data.email ?? '',

      // ✅ FIX: read IDs directly (THIS IS THE KEY)
      departmentId: this.data.departmentId ?? null,
      roleId: this.data.roleId ?? null,
        // ✅ FIX HERE
        // ✅ CORRECT FIX
      managerEmpNo: this.data.managerEmpNo ?? null,
       
       // ✅ EDIT MODE VALUE
      dateOfLeaving: this.data.dateOfLeaving
  ? new Date(this.data.dateOfLeaving + 'T00:00:00')
  : null,

      // ✅ Date fix stays
      dateOfJoining: this.data.dateOfJoining
        ? new Date(this.data.dateOfJoining + 'T00:00:00')
        : null
    };
  }
}
ngOnInit(): void {
  this.departmentService.getAll().subscribe({
    next: (data) => {
      this.departments = data;
      this.cdr.detectChanges(); // ✅ FIX HERE
    },
    error: () => alert('Failed to load departments')
  });

  this.roleService.getAll().subscribe({
    next: (data) => {
      this.roles = data;
      this.cdr.detectChanges(); // ✅ FIX HERE
    },
    error: () => alert('Failed to load roles')
  });
  this.employeeService.getAll().subscribe({
  next: data => {
    this.employees = data;
    this.cdr.detectChanges();
  }
});
}
  close(): void {
    this.dialogRef.close();
  }

save(): void {
  console.log('DIALOG SAVE DATA:', this.employee);

  if (!this.employee.departmentId) return alert('Please select a department');
  if (!this.employee.roleId) return alert('Please select a role');

this.dialogRef.close({
  empNo: this.employee.empNo,
  name: this.employee.name,
  email: this.employee.email,
  departmentId: this.employee.departmentId,
  roleId: this.employee.roleId,
  managerEmpNo: this.employee.managerEmpNo,
  dateOfJoining: this.employee.dateOfJoining
    ? this.formatLocalDate(this.employee.dateOfJoining)
    : null,
  dateOfLeaving: this.employee.dateOfLeaving
    ? this.formatLocalDate(this.employee.dateOfLeaving)
    : null
});
}
}



