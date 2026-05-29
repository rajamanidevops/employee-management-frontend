import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagerService } from '../../services/manager.service';
import { FormsModule } from '@angular/forms'; 
@Component({
  selector: 'app-manager-attendance',
  standalone: true,
  imports: [CommonModule,  FormsModule ],
  templateUrl: './manager-attendance.component.html',
  styleUrls: ['./manager-attendance.component.css']
})
export class ManagerAttendanceComponent implements OnInit {

  attendanceList: any[] = [];

  selectedDate = '';
  fromDate = '';
  toDate = '';

  loading = false;
  error = '';

  constructor(private managerService: ManagerService) {}

  ngOnInit(): void {
    this.loadAttendance();
  }

  loadAttendance(): void {
    this.loading = true;
    this.error = '';

    this.managerService
      .getTeamAttendance(this.fromDate, this.toDate, this.selectedDate)
      .subscribe({
        next: (data) => {
          this.attendanceList = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load attendance';
          this.loading = false;
        }
      });
  }

  onDateChange(event: any): void {
    this.selectedDate = event.target.value;

    // clear range when single date used
    this.fromDate = '';
    this.toDate = '';

    this.loadAttendance();
  }

 onFromDateChange(event: any): void {
  this.fromDate = event.target.value;
  this.toDate = ''; // reset to-date when from-date changes
}

onToDateChange(event: any): void {
  this.toDate = event.target.value;

  if (this.fromDate && this.toDate && this.toDate < this.fromDate) {
    this.error = 'To date cannot be before From date';
    return;
  }

  this.error = '';
  this.loadAttendance();
}

  validateRange(): void {
    this.error = '';

    if (this.fromDate && this.toDate && this.fromDate > this.toDate) {
      this.error = 'From date cannot be greater than To date';
      return;
    }

    if (this.fromDate && this.toDate) {
      this.selectedDate = ''; // disable single date mode
      this.loadAttendance();
    }
  }
overrideStatus(a: any, status: string): void {
  this.managerService.overrideAttendance({
    employeeEmail: a.email,
    date: a.attendanceDate,
    status: status,
    workingMinutes: 0
  }).subscribe({
    next: () => {
      alert(`Attendance marked as ${status}`);
      this.loadAttendance();
    },
    error: (err) => {
      console.error(err);
      alert(err.error?.message || 'Override failed');
    }
  });
}


}