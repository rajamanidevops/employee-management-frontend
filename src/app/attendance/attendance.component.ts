import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../services/attendance.service';
import { LeaveService } from '../services/leave.service'; 



@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css']
})
export class AttendanceComponent implements OnInit {

  email = localStorage.getItem('email') || '';
  todayDate = new Date();
  monthlyData: any[] = [];
  today: any = null;
  readonly LATE_CUTOFF = '09:30';
  // stats
  present = 0;
  absent = 0;
  late = 0;
  leaveCount = 0;
  halfDay = 0;

  // calendar
  currentDate = new Date();
  calendarDays: any[] = [];
  myLeaves: any[] = [];


toggleLeaveHistory() {
  console.log("open full history page");
}
  // side panel
  selectedDate: any = null;
  selectedRecord: any = null;

  // ✅ LEAVE UI STATE (MISSING BEFORE)
  showLeaveModal = false;
showHistoryPopup = false;
  leaveForm = {
    type: 'CL',
    from: '',
    to: '',
    reason: '',
    leaveSession: 'FULL' 
  };

  // ✅ LEAVE BALANCE (MISSING BEFORE)
  leaveBalance = {
    CL: { used: 0, total: 12 },
    SL: { used: 0, total: 10 },
    EL: { used: 0, total: 20 }
  };

  constructor(private service: AttendanceService,  private leaveService: LeaveService) {}

  ngOnInit(): void {
    if (!this.email) return;
    this.loadDashboard();
    this.loadLeaveBalance();
    this.loadMyLeaves(); 
  }

  /* ================= LOAD ================= */

 loadDashboard(): void {
  const y = this.currentDate.getFullYear();
  const m = this.currentDate.getMonth() + 1;

  this.service.getCalendar(this.email, y, m).subscribe(res => {
    this.monthlyData = res || [];
    this.resolveToday();
    this.calculateStats();
    this.generateCalendar();
  });
}


loadMyLeaves(): void {
  this.leaveService.getMyLeaves().subscribe(res => {
    this.myLeaves = res;
  });
}

  /* ================= TODAY ================= */
resolveToday(): void {
  const today = new Date();
  const todayStr = this.localDateString(today);

  const record = this.monthlyData.find(
    d => this.normalizeDate(d.attendanceDate) === todayStr
  );

  if (record) {
    this.today = record;
  } else if (this.isWeekOff(today)) {
    this.today = {
      attendanceDate: todayStr,
      status: 'WEEK_OFF'
    };
  } else {
    this.today = {
      attendanceDate: todayStr,
      status: 'ABSENT'
    };
  }
}
  checkIn(): void {
    if (this.today?.checkInTime) return;
    this.service.checkIn(this.email).subscribe(() => this.loadDashboard());
  }

  checkOut(): void {
    if (!this.today?.checkInTime || this.today?.checkOutTime) return;
    this.service.checkOut(this.email).subscribe(() => this.loadDashboard());
  }
canCheckIn(): boolean {
  if (!this.today) return false;
  return (
    !this.today.checkInTime &&
    !['WEEK_OFF', 'HOLIDAY', 'LEAVE'].includes(this.today.status)
  );
}

canCheckOut(): boolean {
  if (!this.today) return false;
  return !!this.today.checkInTime && !this.today.checkOutTime;
}
  /* ================= STATS ================= */
calculateStats(): void {
  this.present = this.absent = this.late = this.leaveCount = this.halfDay = 0;

  const today = new Date();

  this.monthlyData.forEach(d => {
    const date = new Date(this.normalizeDate(d.attendanceDate));

    // 🚫 SKIP FUTURE DATES completely
    if (date > today) return;

    switch (d.status) {
      case 'PRESENT':
        this.present++;
        if (d.lateMinutes > 0) this.late++;
        break;

      case 'ABSENT':
        this.absent++;
        break;

      case 'LEAVE':
        this.leaveCount++;
        break;

      case 'HALF_DAY':
        this.halfDay++;
        break;
    }
  });
} /* ================= CALENDAR ================= */

generateCalendar(): void {
  this.calendarDays = [];

  const year = this.currentDate.getFullYear();
  const month = this.currentDate.getMonth();
  const today = new Date();
  const todayStr = this.localDateString(today);

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    this.calendarDays.push({ empty: true });
  }

  for (let d = 1; d <= totalDays; d++) {
    const date = new Date(year, month, d);
    const dateStr = this.localDateString(date);

    const record = this.monthlyData.find(
      r => this.normalizeDate(r.attendanceDate) === dateStr
    );

    let status: string;

    if (record) {
      status = record.status;
    }
    else if (this.isWeekOff(date)) {
      status = 'WEEK_OFF';
    }
    else if (dateStr === todayStr) {
      status = 'ABSENT'; // only TODAY can default like this
    }
    else if (date > today) {
      status = 'FUTURE';
    }
    else {
      status = 'ABSENT';
    }

    const isFuture = date > today && dateStr !== todayStr;

    this.calendarDays.push({
      day: d,
      dateStr,
      status,
      isToday: dateStr === todayStr,
      disabled: isFuture || status === 'WEEK_OFF'
    });
  }
}

 selectDate(day: any): void {
  if (day.empty || day.disabled) return;

  this.selectedDate = day;
  this.selectedRecord =
  this.monthlyData.find(
    r => this.normalizeDate(r.attendanceDate) === day.dateStr
  ) || day;
}

  closePanel(): void {
    this.selectedDate = null;
    this.selectedRecord = null;
  }

prevMonth(): void {
  this.currentDate = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth() - 1,
    1
  );
  this.loadDashboard(); // ✅ IMPORTANT
}

nextMonth(): void {
  this.currentDate = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth() + 1,
    1
  );
  this.loadDashboard(); // ✅ IMPORTANT
}

  /* ================= LEAVE ================= */

openLeaveModal() {
  this.showLeaveModal = true;
  document.body.classList.add('modal-open');
}

closeLeaveModal() {
  this.showLeaveModal = false;
  document.body.classList.remove('modal-open');
}

submitLeave(): void {
  if (!this.leaveForm.from || !this.leaveForm.to) {
    alert('Please select dates');
    return;
  }

  const payload = {
    leaveType: this.leaveForm.type,
    fromDate: this.leaveForm.from,
    toDate: this.leaveForm.to,
    reason: this.leaveForm.reason,
     leaveSession: this.leaveForm.leaveSession  // ✅ IMPORTANT (FIXES BACKEND ERROR)
  };

  this.leaveService.applyLeave(payload).subscribe({
    next: () => {
      alert('Leave applied successfully ✅');

      this.closeLeaveModal();

      this.loadDashboard();     // refresh calendar
      this.loadLeaveBalance();  // refresh balance
    },
    error: (err) => {
      console.error(err);
      alert(err?.error?.message || 'Leave apply failed ❌');
    }
  });
}

  onFromDateChange(): void {
    if (this.leaveForm.to && this.leaveForm.to < this.leaveForm.from) {
      this.leaveForm.to = '';
    }
  }
loadLeaveBalance(): void {
  this.leaveService.getLeaveBalance().subscribe({
    next: (res) => {
      this.leaveBalance = {
        CL: {
          total: 12,
          used: 12 - res.clBalance
        },
        SL: {
          total: 8,
          used: 8 - res.slBalance
        },
        EL: {
          total: 15,
          used: 15 - res.elBalance
        }
      };
    },
    error: (err) => {
      console.error('Leave balance error', err);
    }
  });
}
  /* ================= UTIL ================= */

  localDateString(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  formatTime(time?: string): string {
    if (!time) return '--';
    const [h, m] = time.split(':').map(Number);
    const hr = h % 12 || 12;
    return `${hr}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
  }

  calculateWorkingHours(inTime?: string, outTime?: string): string {
    if (!inTime || !outTime) return '--';
    const diff =
      new Date(`1970-01-01T${outTime}`).getTime() -
      new Date(`1970-01-01T${inTime}`).getTime();
    if (diff <= 0) return '--';
    const mins = Math.floor(diff / 60000);
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  }

  getLateClass(min?: number): string {
    if (!min) return '';
    return min > 15 ? 'late-red' : 'late-normal';
  }

  calculateLateMinutes(checkIn?: string): number {
  if (!checkIn) return 0;
  const [h, m] = checkIn.split(':').map(Number);
  const inMin = h * 60 + m;
  const lateMin = 9 * 60 + 30;
  return Math.max(0, inMin - lateMin);
}
/* ================= WEEKOFF / HOLIDAY ================= */

isWeekOff(date: Date): boolean {
  const d = date.getDay();
  return d === 0 || d === 6; // Sunday / Saturday
}

isHolidayByStatus(status?: string): boolean {
  return status === 'HOLIDAY';
}

getTodayDate(): Date {
  return new Date();
}
normalizeDate(date: string): string {
  return date?.split('T')[0];
}


}