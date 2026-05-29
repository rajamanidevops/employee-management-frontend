import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-employee-export-dialog',
  standalone: true,
  
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './employee-export-dialog.component.html',
  styleUrls: ['./employee-export-dialog.component.css']
})
export class EmployeeExportDialogComponent {

  private dialogRef = inject(MatDialogRef<EmployeeExportDialogComponent>);
  private employeeService = inject(EmployeeService);

  active?: boolean;
  fromDate!: string;
  toDate!: string;
  quickFilter = '';

 setQuick(filter: string) {
  this.quickFilter = filter;

  // reset manual dates when quick filter used
  this.fromDate = '';
  this.toDate = '';
}
onFromDateChange() {
  if (this.fromDate && this.toDate && this.toDate < this.fromDate) {
    this.toDate = this.fromDate;
  }
}
 download() {

  // ❌ block invalid date range
  if (this.fromDate && this.toDate && this.toDate < this.fromDate) {
    alert('To Date cannot be earlier than From Date');
    return;
  }

  this.employeeService.exportExcel(
    this.active,
    this.quickFilter,
    this.fromDate,
    this.toDate
  ).subscribe(blob => {

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'employees.xlsx';
    a.click();

    window.URL.revokeObjectURL(url);
    this.dialogRef.close();
  });
}

  close() {
    this.dialogRef.close();
  }
}