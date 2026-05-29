export interface Employee {
  id?: number;

  empNo: string;
  name: string;
  email: string;

  // 🔹 STATUS
  active?: boolean;

  // 🔹 RELATIONS (DISPLAY)
  departmentName?: string;
  role?: string;

  managerName?: string;
  managerEmpNo?: string;
  managerEmail?: string; 

  // 🔹 DATES
  dateOfJoining?: string;
  dateOfLeaving?: string;   // ✅ ADD THIS
}