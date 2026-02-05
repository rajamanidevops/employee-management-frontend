export interface Employee {
  id?: number;          // DB ID (hidden)
  empNo: number;        // USER INPUT
  name: string;
  email: string;
  departmentId?: number;
  departmentName?: string;
}
