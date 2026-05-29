/*import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeDialogComponent } from './employee-dialog.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DepartmentService } from '../services/department.service';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { Department } from '../models/department';

describe('EmployeeDialogComponent', () => {
  let component: EmployeeDialogComponent;
  let fixture: ComponentFixture<EmployeeDialogComponent>;

  const dialogRefSpy = {
    close: vi.fn()
  };

  const departmentServiceSpy = {
    getAll: vi.fn()
  };

  const mockDepartments: Department[] = [
    { deptId: 1, name: 'HR', description: 'Human Resources' }
  ];

  beforeAll(() => {
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  beforeEach(async () => {
    departmentServiceSpy.getAll.mockReturnValue(of(mockDepartments));

    await TestBed.configureTestingModule({
      imports: [EmployeeDialogComponent], // ✅ standalone
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: null },
        { provide: DepartmentService, useValue: departmentServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load departments on init', () => {
    expect(component.departments.length).toBe(1);
  });

  it('should close dialog when close() is called', () => {
    component.close();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

  it('should close dialog with employee data when save is valid', () => {
    component.employee = {
      empNo: 100,
      name: 'John',
      email: 'john@test.com',
      departmentId: 1
    };

    component.save();

    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

  it('should show alert if department is not selected', () => {
    component.employee = {
      empNo: 100,
      name: 'John',
      email: 'john@test.com',
      departmentId: null
    };

    component.save();
    expect(window.alert).toHaveBeenCalled();
  });
});
*/