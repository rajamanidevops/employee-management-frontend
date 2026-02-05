export interface Department {
  deptId: number;
  name: string;
  description: string;
}


export type NewDepartment = Omit<Department, 'id'>;

 