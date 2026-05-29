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
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DepartmentService } from '../services/department.service';
import { Department, NewDepartment } from '../models/department';
import { DepartmentDialogComponent } from './department-dialog.component';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatInputModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css']
})
export class DepartmentComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['sno', 'deptId', 'name', 'description', 'actions'];
  dataSource = new MatTableDataSource<Department>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private departmentService: DepartmentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.dataSource.filterPredicate = (data: Department, filter: string) => {
      const value = `${data.deptId} ${data.name} ${data.description}`.toLowerCase();
      return value.includes(filter);
    };

    this.loadDepartments();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

 loadDepartments(): void {
  this.departmentService.getAll().subscribe({
    next: (data) => {
      // ✅ CREATE NEW DATASOURCE INSTANCE
      this.dataSource = new MatTableDataSource<Department>(data);

      // ✅ RE-ASSIGN paginator
      this.dataSource.paginator = this.paginator;

      // ✅ FILTER LOGIC AGAIN
      this.dataSource.filterPredicate = (dept: Department, filter: string) => {
        const value = `${dept.deptId} ${dept.name} ${dept.description}`.toLowerCase();
        return value.includes(filter);
      };
    },
    error: () => this.showError('Failed to load departments')
  });
}

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  // ➕ ADD
  openAddDepartment(): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '400px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe((result: NewDepartment | undefined) => {
      if (!result) return;

      this.departmentService.create(result).subscribe({
        next: () => {
          this.showSuccess('Department added successfully');
          this.loadDepartments();
        },
        error: () => this.showError('Failed to add department')
      });
    });
  }

  // ✏️ EDIT
  editDepartment(dept: Department): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '400px',
      disableClose: true,
      data: dept
    });

    dialogRef.afterClosed().subscribe((result: NewDepartment | undefined) => {
      if (!result) return;

      this.departmentService.update(dept.deptId, result).subscribe({
        next: () => {
          this.showSuccess('Department updated successfully');
          this.loadDepartments();
        },
        error: () => this.showError('Failed to update department')
      });
    });
  }

  // 🗑 DELETE
  deleteDepartment(deptId: number): void {
    if (!confirm('Are you sure you want to delete this department?')) return;

    this.departmentService.delete(deptId).subscribe({
      next: () => {
        this.showSuccess('Department deleted successfully');
        this.loadDepartments();
      },
      error: () => this.showError('Failed to delete department')
    });
  }

  // 🔔 SNACKBAR
  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', { duration: 3000 });
  }

selectedFile!: File;
onFileSelected(event: any): void {
  this.selectedFile = event.target.files[0];
}
importExcel(): void {
  if (!this.selectedFile) {
    this.showError('Please select a file first');
    return;
  }

  this.departmentService.importExcel(this.selectedFile).subscribe({
    next: (res) => {
      this.showSuccess(res);
      this.loadDepartments(); // refresh table
    },
    error: () => this.showError('Import failed')
  });
}
exportExcel(): void {
  this.departmentService.exportExcel().subscribe((data: Blob) => {

    const blob = new Blob([data], {
      type: 'application/octet-stream'
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'departments.xlsx';
    a.click();

    window.URL.revokeObjectURL(url);
  });
}

}

