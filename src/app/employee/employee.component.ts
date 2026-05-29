import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { RoleService } from '../services/role.service';
import { Role } from '../models/role';
import { ChangeDetectorRef } from '@angular/core';

import { EmployeeDialogComponent } from './employee-dialog.component';
import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EmployeeImportDialogComponent } from './employee-import-dialog.component';
import { EmployeeExportDialogComponent } from './employee-export-dialog.component';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatMenuModule,
    MatDividerModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit, AfterViewInit {

  displayedColumns = [
    'sno',
    'empNo',
    'name',
    'email',
    'department',
    'role',
    'manager',
    'doj',
    'dol', 
    'status',
    'actions'
  ];

  dataSource = new MatTableDataSource<Employee>([]);
  departments: Department[] = [];
  roles: Role[] = [];
  searchText = '';
  employees: Employee[] = [];
  @ViewChild(MatPaginator) paginator!: MatPaginator;

 constructor(
  private dialog: MatDialog,
  private employeeService: EmployeeService,
  private departmentService: DepartmentService,
  private roleService: RoleService,   // ✅ ADD
  private snackBar: MatSnackBar,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
  this.loadEmployees();
  this.loadDepartments();
  this.loadRoles(); 
  this.dataSource.filterPredicate = (data: Employee, filter: string): boolean => {
    const search = filter.trim().toLowerCase();

    const empNo = data.empNo?.toLowerCase() || '';
    const name = data.name?.toLowerCase() || '';
    const email = data.email?.toLowerCase() || '';

    const department = data.departmentName?.toLowerCase() || '';
    const role = data.role?.toLowerCase() || '';

    return (
      empNo.includes(search) ||
      name.includes(search) ||
      email.includes(search) ||
      department.includes(search) ||
      role.includes(search)
    );
  };
}
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
    });
  }

  loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: data => this.departments = data,
      error: () => console.error('Failed to load departments')
    });
  }

loadRoles(): void {
  this.roleService.getAll().subscribe({
    next: data => this.roles = data,
    error: () => console.error('Failed to load roles')
  });
}

loadEmployees(): void {
  this.employeeService.getAll().subscribe({
    next: data => {
      this.employees = data;
      console.log("EMPLOYEES FROM BACKEND:", data);

 this.dataSource.data = data.map(e => ({
  ...e,
  managerName: e.managerName || '—'
}));
      this.cdr.detectChanges(); // ✅ FIX UI UPDATE ISSUE
    },
    error: err => {
      console.error(err);
    }
  });
}
  applySearch(): void {
    this.dataSource.filter = this.searchText.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

openAddEmployee(): void {
  const dialogRef = this.dialog.open(EmployeeDialogComponent, {
    width: '450px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(result => {
    if (!result) return;

    const payload = {
      empNo: result.empNo,
      name: result.name,
      email: result.email,

      department: { deptId: result.departmentId },
      role: { roleId: result.roleId },

      dateOfJoining: result.dateOfJoining,
      dateOfLeaving: result.dateOfLeaving ?? null, // ✅ ADD

      manager: result.managerEmpNo
        ? { empNo: result.managerEmpNo }
        : null
    };

    this.employeeService.create(payload).subscribe({
      next: () => {
        this.snackBar.open('Employee created', 'Close', { duration: 3000 });
        this.loadEmployees();
      },
      error: err => console.error(err)
    });
  });
}

editEmployee(emp: Employee): void {

  const departmentId =
    this.departments.find(d => d.name === emp.departmentName)?.deptId ?? null;

  const roleId =
    this.roles.find(r => r.role === emp.role)?.roleId ?? null;

  const dialogRef = this.dialog.open(EmployeeDialogComponent, {
    width: '450px',
    data: {
      ...emp,
      departmentId,
      roleId,
      managerEmpNo: emp.managerEmpNo
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (!result || !emp.id) return;

 const payload = {
  empNo: result.empNo,
  name: result.name,
  email: result.email,
  department: { deptId: result.departmentId },
  role: { roleId: result.roleId },
  dateOfJoining: result.dateOfJoining,
  dateOfLeaving: result.dateOfLeaving,
  manager: result.managerEmpNo ? { empNo: result.managerEmpNo } : null
};

    this.employeeService.update(emp.id, payload).subscribe({
      next: () => {
        this.snackBar.open('Employee updated', 'Close', { duration: 3000 });
        this.loadEmployees();
      },
      error: err => console.error(err)
    });
  });
}

 deleteEmployee(id?: number): void {
  if (!id || !confirm('Delete employee?')) return;

  this.employeeService.delete(id).subscribe({
    next: () => {
      // ✅ Reload from backend (source of truth)
      this.loadEmployees();

      this.snackBar.open('Employee deleted', 'Close', {
        duration: 3000
      });
    },
    error: () => {
      this.snackBar.open('Delete failed', 'Close', {
        duration: 3000
      });
    }
  });
}

  viewEmployee(emp: Employee): void {
    localStorage.setItem('viewEmployeeEmail', emp.email);
    window.dispatchEvent(new Event('storage'));
    this.router.navigate(['/app/profile']);
  }

getStatus(emp: Employee): 'Active' | 'Inactive' {
  return emp.dateOfLeaving ? 'Inactive' : 'Active';
}

  /*// EXPORT
  downloadExcel(): void {
    this.employeeService.exportExcel().subscribe(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'employees.xlsx';
      a.click();
      URL.revokeObjectURL(url);
    });
  }*/



  /*// IMPORT
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.employeeService.importExcel(file).subscribe(() => {
      this.snackBar.open('Import successful', 'Close', { duration: 3000 });
      this.loadEmployees();
    });
  }*/

openImportDialog() {
  const ref = this.dialog.open(EmployeeImportDialogComponent, {
    width: '600px',
    disableClose: true,
    autoFocus: false
  });

  ref.afterClosed().subscribe(res => {
    if (res) this.loadEmployees();
  });
}

openExportDialog() {
  this.dialog.open(EmployeeExportDialogComponent, {
    width: '520px'
  });
}

}