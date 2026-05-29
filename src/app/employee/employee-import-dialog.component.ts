import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-import-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './employee-import-dialog.component.html',
  styleUrls: ['./employee-import-dialog.component.css']
})
export class EmployeeImportDialogComponent {

  private dialogRef = inject(MatDialogRef<EmployeeImportDialogComponent>);
  private employeeService = inject(EmployeeService);

  selectedFile: File | null = null;
  fileName = '';
  uploading = false;

onFileSelected(event: any) {
  const file = event.target.files[0];

  if (file) {
    this.selectedFile = file;
    this.fileName = file.name;
  }
}

 
upload() {
  if (!this.selectedFile) return;

  this.uploading = true;

  this.employeeService.importExcel(this.selectedFile).subscribe({
    next: () => {
      this.uploading = false;
      alert('Import successful');
      this.dialogRef.close(true);
    },
    error: () => {
      this.uploading = false;
      alert('Import failed');
    }
  });
}

  close() {
    this.dialogRef.close();
  }
}