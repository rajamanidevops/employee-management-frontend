import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Department, NewDepartment } from '../models/department';

@Component({
  selector: 'app-department-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './department-dialog.component.html',
  styleUrls: ['./department-dialog.component.css']
})
export class DepartmentDialogComponent {

  private dialogRef = inject(MatDialogRef<DepartmentDialogComponent>);
  private data = inject<Department | null>(MAT_DIALOG_DATA);

  department: NewDepartment = {
    deptId: 0,
    name: '',
    description: ''
  };

  constructor() {
    if (this.data) {
      // EDIT MODE → map existing department
      this.department = {
        deptId: this.data.deptId,
        name: this.data.name,
        description: this.data.description
      };
    }
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    // ✅ Validation
    if (!this.department.deptId || this.department.deptId <= 0) {
      alert('Dept-ID is required and must be greater than 0');
      return;
    }

    if (!this.department.name.trim()) {
      alert('Name is required');
      return;
    }

    this.dialogRef.close(this.department);
  }
}

 