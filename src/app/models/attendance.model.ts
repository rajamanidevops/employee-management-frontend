export interface Attendance {
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'LEAVE' | 'WEEK_OFF';

  email: string;        // ✅ ADD THIS
  employeeName?: string; // ✅ OPTIONAL (BEST)

 checkInTime?: string | null;   // ✅ FIX
  checkOutTime?: string | null; 

  workingMinutes?: number;   // 🔴 IMPORTANT
  lateMinutes?: number;
  department?: string;
}