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

import { EmployeeDialogComponent } from './employee-dialog.component';
import { EmployeeService, Employee } from './employee.service';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';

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
    MatPaginatorModule
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit, AfterViewInit {

  displayedColumns = ['sno', 'empNo', 'name', 'email', 'department', 'actions'];

  dataSource = new MatTableDataSource<Employee>([]);
  departments: Department[] = [];

  searchText = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadDepartments();
  }

  ngAfterViewInit(): void {
    // connect paginator after view is initialized
    this.dataSource.paginator = this.paginator;
  }

  loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (data) => {
        this.departments = data;
      },
      error: () => {
        console.error('Failed to load departments');
      }
    });
  }

  loadEmployees(): void {
    this.employeeService.getAll().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  applySearch(): void {
    this.dataSource.filter = this.searchText.trim().toLowerCase();

    // Reset paginator to first page when searching
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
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
        department: { deptId: result.department.deptId }
      };

      this.employeeService.create(payload).subscribe(() => {
        this.showSuccess('Employee added');
        this.loadEmployees();
      });
    });
  }

  editEmployee(emp: Employee): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '450px',
      data: emp
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result || !emp.id) return;

      const payload = {
        empNo: result.empNo,
        name: result.name,
        email: result.email,
        department: { deptId: result.department.deptId }
      };

      this.employeeService.update(emp.id, payload).subscribe(() => {
        this.showSuccess('Employee updated');
        this.loadEmployees();
      });
    });
  }

  deleteEmployee(id: number): void {
    if (!confirm('Delete employee?')) return;

    this.employeeService.delete(id).subscribe(() => {
      this.showSuccess('Employee deleted');
      this.loadEmployees();
    });
  }

  showSuccess(msg: string): void {
    this.snackBar.open(msg, 'Close', { duration: 3000 });
  }
}
























































