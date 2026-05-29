import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Attendance } from '../models/attendance.model';
import { AdminAttendanceService } from './admin-attendance.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BaseChartDirective, provideCharts } from 'ng2-charts';
import { Chart, ArcElement, Tooltip, Legend, DoughnutController } from 'chart.js';
import { ChartEvent, ActiveElement } from 'chart.js';
Chart.register(DoughnutController, ArcElement, Tooltip, Legend);
import { ChangeDetectorRef } from '@angular/core';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { ChartConfiguration } from 'chart.js';
import { ViewChild } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { HolidayService, Holiday } from '../services/holiday.service';
@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSelectModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
     MatSnackBarModule,

    BaseChartDirective
  ],

  providers: [provideCharts()],

  templateUrl: './admin-attendance.component.html',
  styleUrls: ['./admin-attendance.component.css'],
  
})
export class AdminAttendanceComponent implements OnInit, AfterViewInit {
@ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  todayDate: Date = new Date();
  fromDate!: string;
  toDate!: string;
  department = 'ALL';
showEditModal = false;
selectedAttendance: any = {};
  departments: string[] = [];
  attendanceList: Attendance[] = [];
searchText: string = '';
statusFilter: string = 'ALL';
hoverLabel: string = '';

filteredAttendanceList: Attendance[] = [];
  page = 0;
  size = 10;
  totalElements = 0;

  summary = {
    totalEmployees: 0,
    totalDepartments: 0,
    present: 0,
    absent: 0,
    leave: 0,
    late: 0,
    halfDay: 0
  };

  
private chartReady = false;

ngAfterViewInit(): void {
  this.chartReady = true;
}

private updateChart(): void {
  if (this.chartReady && this.chart) {
    this.chart.update();
  }
}

donutChartData: ChartConfiguration<'doughnut'>['data'] = {
  labels: ['Present', 'Absent', 'Leave', 'Half Day'],
  datasets: [
    {
      data: [0, 0, 0, 0],
      backgroundColor: [
         '#22c55e',
    '#ef4444',
    '#3b82f6',
    '#f59e0b',
    '#8b5cf6'  //late
      ],
      hoverBackgroundColor: [
        '#16a34a',
        '#dc2626',
        '#2563eb',
        '#7c3aed',
        '#6b9cf6'
      ]
    }
  ]
};
donutChartOptions = {
  responsive: true,
  cutout: '70%',
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      backgroundColor: '#111827',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      padding: 10,
      displayColors: false,
      callbacks: {
        label: (context: any) => {
          const label = context.label || '';
          const value = context.parsed || 0;
          return `${label}: ${value}`;
        }
      }
    }
  }
};

private recalculateSummaryFromTable(): void {

  let present = 0;
  let leave = 0;
  let late = 0;
  let halfDay = 0;

  for (const e of this.attendanceList) {
    const status = this.getDisplayStatus(e);

    switch (status) {
      case 'PRESENT': present++; break;
      case 'LATE': late++; break;
      case 'LEAVE': leave++; break;
      case 'HALF_DAY': halfDay++; break;
    }
  }

  // ✅ CALCULATE ABSENT CORRECTLY
  const marked =
    present + late + leave + halfDay;

  const absent =
    Math.max(this.summary.totalEmployees - marked, 0);

  this.summary.present = present;
  this.summary.late = late;
  this.summary.leave = leave;
  this.summary.halfDay = halfDay;
  this.summary.absent = absent;

  this.syncDonutWithSummary();
}

private syncDonutWithSummary(): void {

  if (!this.donutChartData.datasets?.length) return;

  // ✅ UPDATE DATA IN-PLACE (VERY IMPORTANT)
  this.donutChartData.datasets[0].data = [
     this.summary.present,
  this.summary.absent,
  this.summary.leave,
  this.summary.late,
  this.summary.halfDay
  ];

  // ✅ FORCE CHART REPAINT
  setTimeout(() => {
    this.chart?.chart?.update();
  });
}

  constructor(
  private service: AdminAttendanceService,
  private holidayService: HolidayService,
  private snackBar: MatSnackBar,
  private cdr: ChangeDetectorRef   // ✅ ADD
) { this.todayDate = new Date();}

  ngOnInit(): void {
    const today = new Date().toISOString().substring(0, 10);

    this.fromDate = today;
    this.toDate = today;

    this.loadDepartments();
    this.loadDashboard();
    this.loadTable();
  }

  loadDepartments(): void {
    this.service.getDepartments().subscribe(res => {
      this.departments = res.map(d => d.name);
    });
  }

loadDashboard(): void {
  this.service.getDashboardCards().subscribe(res => {
    this.summary.totalEmployees = res.totalEmployees;
    this.summary.totalDepartments = res.totalDepartments;
  });
}
loadTable(): void {

  const params = {
    fromDate: this.fromDate,
    toDate: this.toDate,
    department: this.department,
    page: this.page,
    size: this.size
  };

  this.service.getAttendance(params).subscribe(res => {

    this.attendanceList = res.content || [];
    this.filteredAttendanceList = [...this.attendanceList];

    this.applyFilters();

    this.totalElements = res.totalElements || 0;

    // ✅ ADD THIS LINE
    this.recalculateSummaryFromTable();
  });
}

applyFilters(): void {

  const text = this.searchText.toLowerCase().trim();

  this.filteredAttendanceList = this.attendanceList.filter(e => {

    const name = this.getEmployeeName(e.email).toLowerCase();
    const email = (e.email || '').toLowerCase();
    const status = (e.status || '').toUpperCase();

    const matchesSearch =
      name.includes(text) ||
      email.includes(text);

    const matchesStatus =
      this.statusFilter === 'ALL' ||
      status === this.statusFilter;

    const matchesDept =
      this.department === 'ALL' ||
     (e.department || '').toLowerCase() === this.department.toLowerCase();

    return matchesSearch && matchesStatus && matchesDept;
  });
}

onSearchChange(): void {
  this.applyFilters();
}

onStatusChange(): void {
  this.applyFilters();
}



  search(): void {
    this.page = 0;
    this.loadTable();
    this.loadDashboard();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.size = event.pageSize;
    this.loadTable();
  }

exportExcel(): void {

  const data = this.filteredAttendanceList.map(e => ({

    Date: (e as any).attendanceDate ?? '-',
    Employee: e.employeeName ?? this.getEmployeeName(e.email),
    Email: e.email ?? '-',
    Status: e.status ?? '-',

    // ✅ FIXED
    CheckIn: this.formatTime(e.checkInTime),
    CheckOut: this.formatTime(e.checkOutTime),

    WorkingHours: e.workingMinutes != null
      ? `${Math.floor(e.workingMinutes / 60)}h ${e.workingMinutes % 60}m`
      : '0h 0m',

    LateMinutes: e.lateMinutes ?? 0
  }));

  const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);

  // =========================
  // 📌 COLUMN WIDTHS (HR LOOK)
  // =========================
  ws['!cols'] = [
    { wch: 15 }, // Date
    { wch: 22 }, // Employee
    { wch: 28 }, // Email
    { wch: 12 }, // Status
    { wch: 15 }, // CheckIn
    { wch: 15 }, // CheckOut
    { wch: 18 }, // Working Hours
    { wch: 12 }  // Late
  ];

  // =========================
  // 📌 FREEZE HEADER ROW
  // =========================
  ws['!freeze'] = { xSplit: 0, ySplit: 1 };

  // =========================
  // 📌 AUTO FILTER
  // =========================
  const range = XLSX.utils.decode_range(ws['!ref'] || 'A1:H1');
  ws['!autofilter'] = { ref: XLSX.utils.encode_range(range) };

  // =========================
  // 📌 HEADER STYLE (SIMULATED)
  // =========================
  const header = Object.keys(data[0] || {});
  header.forEach((_, i) => {
    const cell = XLSX.utils.encode_cell({ r: 0, c: i });
    if (!ws[cell]) return;

    ws[cell].s = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "4472C4" } }, // HR BLUE HEADER
      alignment: { horizontal: "center" }
    };
  });

  // =========================
  // 📌 STATUS COLOR HINT (TEXT STYLE)
  // =========================
  for (let r = 1; r <= data.length; r++) {

    const statusCell = ws[XLSX.utils.encode_cell({ r, c: 3 })];

    if (!statusCell) continue;

    const value = statusCell.v;

    let color = "000000";

    if (value === 'PRESENT') color = "00B050"; // green
    if (value === 'ABSENT') color = "C00000";  // red
    if (value === 'LEAVE') color = "7030A0";   // purple
    if (value === 'LATE') color = "E67E22";    // orange

    statusCell.s = {
      font: { bold: true, color: { rgb: color } }
    };
  }

  // =========================
  // 📌 WORKBOOK CREATE
  // =========================
  const wb: XLSX.WorkBook = {
    Sheets: { 'Attendance': ws },
    SheetNames: ['Attendance']
  };

  const buffer = XLSX.write(wb, {
    bookType: 'xlsx',
    type: 'array'
  });

  const blob = new Blob([buffer], {
    type: 'application/octet-stream'
  });

  saveAs(blob, `HR_Attendance_${new Date().toISOString().split('T')[0]}.xlsx`);
}

  // ADD BELOW YOUR EXISTING CODE (inside class)

getEmployeeName(email: string): string {
  if (!email) return '-';
  return email.split('@')[0]
    .replace('.', ' ')
    .replace('_', ' ')
    .toUpperCase();
}
getWorkingHours(
  inTime?: string | null,
  outTime?: string | null
): string {

  if (!inTime || !outTime) return '0h 0m';

  const inDate = new Date(`1970-01-01T${inTime}`);
  const outDate = new Date(`1970-01-01T${outTime}`);

  if (isNaN(inDate.getTime()) || isNaN(outDate.getTime())) {
    return '0h 0m';
  }

  const diffMs = outDate.getTime() - inDate.getTime();
  if (diffMs <= 0) return '0h 0m';

  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours}h ${minutes}m`;
}

isLate(checkInTime?: string | null): boolean {
  if (!checkInTime) return false;

  const time = checkInTime?.substring(0, 5);
  const [hh, mm] = time.split(':').map(Number);

  return hh * 60 + mm > 570;
}




showBulkModal = false;
selectedFile!: File;

openBulkModal() {
  this.showBulkModal = true;
}

closeBulkModal() {
  this.showBulkModal = false;
}

onFileSelect(event: any) {
  this.selectedFile = event.target.files[0];
}

uploadAttendance() {
  if (!this.selectedFile) return;
  this.service.bulkUpload(this.selectedFile).subscribe(() => {
    this.closeBulkModal();
    this.loadDashboard();
    this.loadTable();
  });
}

showHolidayModal = false;
holiday: Holiday = {
  holidayDate: '',
  name: ''
};
holidays: Holiday[] = [];
holidaysLoaded = false;
loadingHolidays = false;

openHolidayModal(): void {

  this.showHolidayModal = true;

  // 👉 If already loaded, DO NOT refetch
  if (this.holidaysLoaded) {
    return;
  }

  this.loadingHolidays = true;

  this.holidayService.getAllHolidays().subscribe({
    next: (res) => {
      this.holidays = res ?? [];
      this.loadingHolidays = false;
      this.holidaysLoaded = true; // ✅ cache flag
    },
    error: (err) => {
      console.error(err);
      this.holidays = [];
      this.loadingHolidays = false;
    }
  });
}

closeHolidayModal() {
  this.showHolidayModal = false;
  this.holiday = {
    holidayDate: '',
    name: ''
  };
}

addHoliday() {

  if (!this.holiday.holidayDate || !this.holiday.name) {
    this.snackBar.open('Please enter date & holiday name', 'OK', {
      duration: 3000
    });
    return;
  }

  const payload: Holiday = {
    holidayDate: this.holiday.holidayDate,
    name: this.holiday.name.trim()
  };

  console.log('HOLIDAY PAYLOAD 👉', payload); // ✅ DEBUG

  this.holidayService.addHoliday(payload).subscribe({
    
    next: () => {
      this.snackBar.open('Holiday added successfully', 'OK', {
        duration: 3000
      });

      // reset form
      this.holiday = { holidayDate: '', name: '' };

      // reload list
      this.holidaysLoaded = false; // force refresh next time
this.loadingHolidays = false;

this.holidayService.getAllHolidays().subscribe(res => {
  this.holidays = res ?? [];
});
    },
    error: (err) => {
      console.error('Holiday add failed', err);
      this.snackBar.open(
        err?.error?.message || 'Failed to add holiday',
        'ERROR',
        { duration: 3000 }
      );
    }
  });
}



formatTime(time?: string | null): string {
  if (!time) return '--';

  const [h, m] = time.split(':').map(Number);

  const hour12 = h % 12 || 12;
  const ampm = h >= 12 ? 'PM' : 'AM';

  return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

onDateChange(): void {
  this.page = 0;
  this.loadTable();
  this.loadDashboard();
}
onDonutHover(event: ChartEvent): void {
  if (!this.chart || !event?.native) {
    this.hoverLabel = '';
    return;
  }

  const activeElements: ActiveElement[] =
    this.chart.chart?.getElementsAtEventForMode(
      event.native,
      'nearest',
      { intersect: true },
      true
    ) || [];

  if (activeElements.length === 0) {
    this.hoverLabel = '';
    return;
  }

  const index = activeElements[0].index;

  const label = this.donutChartData.labels?.[index] ?? '';
  const value = this.donutChartData.datasets[0].data[index] ?? 0;

  this.hoverLabel = `${value} ${label}`;
}
openEditModal(item: any): void {
  this.selectedAttendance = {
    ...item,
    checkInTime: this.normalizeTime(item.checkInTime || item.checkIn),
    checkOutTime: this.normalizeTime(item.checkOutTime || item.checkOut),
    workingMinutes: this.getWorkingMinutes(
      this.normalizeTime(item.checkInTime || item.checkIn),
      this.normalizeTime(item.checkOutTime || item.checkOut)
    )
  };

  this.showEditModal = true;
}


onTimeChange(): void {
  const inTime = this.selectedAttendance.checkInTime;
  const outTime = this.selectedAttendance.checkOutTime;

  this.selectedAttendance.workingMinutes =
    this.getWorkingMinutes(inTime, outTime);
}

getWorkingMinutes(inTime?: string | null, outTime?: string | null): number {
  if (!inTime || !outTime) return 0;

  const inDate = new Date(`1970-01-01T${inTime}:00`);
  const outDate = new Date(`1970-01-01T${outTime}:00`);

  const diffMs = outDate.getTime() - inDate.getTime();
  if (diffMs <= 0) return 0;

  return Math.floor(diffMs / (1000 * 60));
}

saveAttendance(): void {

  const inTime = this.selectedAttendance.checkInTime;
  const outTime = this.selectedAttendance.checkOutTime;

  const workingMinutes = this.getWorkingMinutes(inTime, outTime);

  const updatedData = {
    checkIn: inTime || null,       // ✅ FIX
    checkOut: outTime || null,     // ✅ FIX
    workingMinutes: workingMinutes,
    status: this.isLate(inTime)
      ? 'LATE'
      : this.selectedAttendance.status
  };

  console.log('UPDATE PAYLOAD 👉', updatedData);

  this.service.updateAttendance(this.selectedAttendance.id, updatedData)
    .subscribe({
      next: () => {
        this.showEditModal = false;
        this.loadTable();
        this.snackBar.open(
          'Attendance updated successfully',
          'OK',
          { duration: 3000 }
        );
      },
      error: (err) => {
        console.error('Update failed', err);
        this.snackBar.open(
          err?.error?.message || 'Update failed',
          'ERROR',
          { duration: 3000 }
        );
      }
    });
}

normalizeTime(time?: string | null): string | null {
  if (!time) return null;
  return time.substring(0, 5); // HH:mm
}

formatWorkingTime(minutes?: number | null): string {
  if (!minutes || minutes <= 0) return '0h 0m';

  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${hrs}h ${mins}m`;
}

getDisplayStatus(e: any): string {
  if (e.status === 'PRESENT' && this.isLate(e.checkInTime)) {
    return 'LATE';
  }
  return e.status;
}
}