import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { EmployeeService } from '../../../employee/employee.service';
import { ProfileService } from '../../../services/profile.service';
import { AttendanceService } from '../../../services/attendance.service';
import { LeaveService } from '../../../services/leave.service';
import { OnChanges, SimpleChanges } from '@angular/core';
@Component({
  selector: 'app-team-members-popup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-members-popup.component.html',
  styleUrls: ['./team-members-popup.component.css']
})
export class TeamMembersPopupComponent implements OnInit, OnChanges {

  @Input() managerEmail = '';
  @Input() allLeaves: any[] = [];
@Input() managerEmpNo = '';
 

  @Output() closePopup = new EventEmitter<void>();

  loading = false;
  error = '';
  teamMembers: any[] = [];

  constructor(
    private employeeService: EmployeeService,
    private profileService: ProfileService,
    private attendanceService: AttendanceService,
    private leaveService: LeaveService
  ) {}

ngOnInit(): void {
  
}
private loaded = false;
ngOnChanges(changes: SimpleChanges): void {
  if (this.managerEmpNo && !this.loaded) {
    this.loadTeamMembers();
    this.loaded = true;
  }
}
  close(): void {
    this.closePopup.emit();
  }
loadTeamMembers(): void {
  if (!this.managerEmpNo) return;

  this.loading = true;
  this.teamMembers = [];

  this.employeeService.getAll().subscribe({
    next: (employees) => {

      const team = employees.filter(e =>
        Number(e.managerEmpNo) === Number(this.managerEmpNo)
      );

      team.forEach(emp => this.buildMember(emp));

      this.loading = false;
    }
  });
}
private buildMember(emp: any): void {

  const member: any = {
    empNo: emp.empNo,
    email: emp.email,
    department: emp.departmentName || emp.department || '-',
    role: emp.role || '-',
    name: '-',
    designation: '-',
    attendance: 'ABSENT',

    clBalance: 0,
    slBalance: 0,
    elBalance: 0,

    approvedLeaves: 0,
    pendingLeaves: 0,
    rejectedLeaves: 0
  };

  forkJoin({
    profile: this.profileService.getProfile(emp.email),
    present: this.attendanceService.getPresent(emp.email),
    balance: this.leaveService.getLeaveBalanceByEmail(emp.email)  // 🔥 FIX HERE
  }).subscribe(res => {
     console.log("BALANCE API:", res.balance);

    const p = res.profile;

    member.name = p?.name || emp.name || 'Unknown';
    member.designation = p?.designation || '-';
    member.attendance = res.present > 0 ? 'PRESENT' : 'ABSENT';

    // ✅ LEAVE BALANCE
    member.clBalance = res.balance.clBalance;
    member.slBalance = res.balance.slBalance;
    member.elBalance = res.balance.elBalance;

const empLeaves = Array.isArray(this.allLeaves)
  ? this.allLeaves.filter(l => l.email === emp.email)
  : [];

    member.approvedLeaves = empLeaves.filter(l => l.status === 'APPROVED').length;
    member.pendingLeaves = empLeaves.filter(l => l.status === 'PENDING').length;
    member.rejectedLeaves = empLeaves.filter(l => l.status === 'REJECTED').length;

    this.teamMembers.push(member);
  });
}
private getEmployeeLeaves(email: string): Promise<any[]> {

  return new Promise(resolve => {

    this.employeeService.getAll().subscribe(() => {

      // ⚠️ fallback: if backend doesn't support per-user leave API
      this.leaveService.getMyLeaves().subscribe(allLeaves => {

        const filtered = allLeaves.filter(l => l.email === email);
        resolve(filtered);
      });

    });

  });
}
}