import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DepartmentDialogComponent } from './department-dialog.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { vi } from 'vitest';
import { NewDepartment } from '../models/department';

describe('DepartmentDialogComponent', () => {
  let component: DepartmentDialogComponent;
  let fixture: ComponentFixture<DepartmentDialogComponent>;
  let dialogRefSpy: { close: any };

  const mockDepartment: NewDepartment = {
    deptId: 1,
    name: 'HR',
    description: 'Human Resources'
  };

  beforeEach(async () => {
    dialogRefSpy = {
      close: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [DepartmentDialogComponent], // ✅ standalone goes here
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: mockDepartment }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DepartmentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close dialog', () => {
    component.close();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

  it('should save valid department', () => {
    component.department = {
      deptId: 2,
      name: 'IT',
      description: 'Information Technology'
    };

    component.save();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(component.department);
  });

  it('should not save if name is empty', () => {
    component.department = {
      deptId: 3,
      name: '',
      description: 'Invalid'
    };

    component.save();
    expect(dialogRefSpy.close).not.toHaveBeenCalled();
  });
});
