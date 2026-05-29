import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ManagerService } from '../../services/manager.service';
import { TeamMembersPopupComponent } from './team-members-popup/team-members-popup.component';
import { EmployeeService } from '../../employee/employee.service';
@Component({
  selector: 'app-manager-approval',
  standalone: true,
  imports: [CommonModule, FormsModule, TeamMembersPopupComponent],
  templateUrl: './manager-approval.component.html',
  styleUrls: ['./manager-approval.component.css']
})
export class ManagerApprovalComponent implements OnInit {
  allLeaves: any[] = [];
  leaves: any[] = [];
  filteredLeaves: any[] = [];
managerEmail: string = '';
managerEmpNo = '';
  loading = false;
  error = '';
showTeamModal = false;
teamMembers: any[] = [];
employees: any[] = [];
  // pagination
  page = 1;
  pageSize = 5;

  // filters
  selectedStatus: 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED' = 'ALL';
  selectedType: 'ALL' | 'CL' | 'SL' | 'EL' = 'ALL';
  fromDate: string = '';
  toDate: string = '';

  rejectPopup = false;
selectedLeaveId: number | null = null;
rejectReason = '';
  // summary cards
  summary = {
    pending: 0,
    approved: 0,
    rejected: 0,
    teamMembers: 0
  };

  constructor(private managerService: ManagerService,  private employeeService: EmployeeService ) {}

ngOnInit(): void {

  this.managerEmail = localStorage.getItem('email') || '';

  this.employeeService.getAll().subscribe(employees => {
    this.employees = employees;

    const manager = employees.find(e => e.email === this.managerEmail);

    if (manager) {
      this.managerEmpNo = manager.empNo;
    }

    // IMPORTANT ORDER
    this.loadAllLeaves();
  });
}

  // 🔥 LOAD ALL LEAVES
  loadAllLeaves(): void {
    this.loading = true;

    this.managerService.getAllLeaves().subscribe({
      next: (data) => {
          // 🔥 SORT: newest first (assuming higher id = newer)
  this.leaves = data.sort((a, b) => b.id - a.id);
        this.calculateSummary();
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load leave data';
        this.loading = false;
      }
    });
  }

  // 📊 SUMMARY CARDS
calculateSummary(): void {

const team = this.employees.filter(e =>
  e.managerEmpNo == this.managerEmpNo &&
  e.empNo != this.managerEmpNo
);

  this.summary.teamMembers = team.length;

  this.summary.pending = this.leaves.filter(l => l.status === 'PENDING').length;
  this.summary.approved = this.leaves.filter(l => l.status === 'APPROVED').length;
  this.summary.rejected = this.leaves.filter(l => l.status === 'REJECTED').length;

  // DEBUG (keep temporarily)
  console.log("MANAGER EMPNO:", this.managerEmpNo);
  console.log("TEAM FOUND:", team);
  console.log(typeof this.managerEmpNo);
console.log(this.managerEmpNo);
this.employees.forEach(e => console.log(typeof e.managerEmpNo, e.managerEmpNo));
}

  // 🔍 APPLY ALL FILTERS
applyFilters(): void {

  let result = [...this.leaves]; // 🔥 ALWAYS start from original data

  // STATUS FILTER
  if (this.selectedStatus !== 'ALL') {
    result = result.filter(l => l.status === this.selectedStatus);
  }

  // LEAVE TYPE FILTER
  if (this.selectedType !== 'ALL') {
    result = result.filter(l => l.leaveType === this.selectedType);
  }

  // FROM DATE
  if (this.fromDate) {
    const from = new Date(this.fromDate).setHours(0,0,0,0);
    result = result.filter(l =>
      new Date(l.fromDate).setHours(0,0,0,0) >= from
    );
  }

  // TO DATE
  if (this.toDate) {
    const to = new Date(this.toDate).setHours(23,59,59,999);
    result = result.filter(l =>
      new Date(l.toDate).setHours(23,59,59,999) <= to
    );
  }

  this.filteredLeaves = result;
  this.page = 1; // reset pagination
}

  // ✅ APPROVE
approveLeave(id: number): void {
  if (this.loading) return; // prevent double click
  this.loading = true;

  this.managerService.approveLeave(id).subscribe({
    next: () => {
      const leave = this.leaves.find(l => l.id === id);
      if (leave) leave.status = 'APPROVED';

      this.applyFilters();
      this.calculateSummary();
      this.loading = false;
    },
    error: err => {
      alert(err.error?.message || 'Approval failed');
      this.loading = false;
    }
  });
}

  // ❌ REJECT
openReject(id: number): void {
  this.selectedLeaveId = id;
  this.rejectReason = '';
  this.rejectPopup = true;
}


confirmReject(): void {
  if (!this.selectedLeaveId) return;

  if (!this.rejectReason.trim()) {
    alert("Please enter rejection reason");
    return;
  }

 this.managerService.rejectLeave(
  this.selectedLeaveId!,
  this.rejectReason
).subscribe({
  next: () => {
    const leave = this.leaves.find(l => l.id === this.selectedLeaveId);
    if (leave) {
      leave.status = 'REJECTED';
      leave.rejectionRemarks = this.rejectReason;
    }

    this.rejectPopup = false;
    this.selectedLeaveId = null;
    this.rejectReason = '';

    this.applyFilters();
    this.calculateSummary();
  },
  error: () => alert('Rejection failed')
});
}
closeReject(): void {
  this.rejectPopup = false;
  this.selectedLeaveId = null;
  this.rejectReason = '';
}
  clearFilters(): void {
  this.selectedStatus = 'ALL';
  this.selectedType = 'ALL';
  this.fromDate = '';
  this.toDate = '';

  this.filteredLeaves = [...this.leaves];
  this.page = 1;
}


 openTeamMembers(): void {
    console.log('Team card clicked'); // ✅ debug
    this.showTeamModal = true;
  }

closeTeamMembers(): void {
  this.showTeamModal = false;
}
}