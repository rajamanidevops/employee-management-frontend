import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { DepartmentComponent } from './department.component';
import { DepartmentService } from '../services/department.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginator } from '@angular/material/paginator';
import { Department } from '../models/department';

describe('DepartmentComponent', () => {
  let component: DepartmentComponent;
  let fixture: ComponentFixture<DepartmentComponent>;

  const mockDepartments: Department[] = [
    { deptId: 1, name: 'HR', description: 'Human Resources' }
  ];

  // ✅ PURE MOCKS
  const departmentServiceMock = {
    getAll: vi.fn().mockReturnValue(of(mockDepartments)),
    create: vi.fn().mockReturnValue(of(void 0)),
    update: vi.fn().mockReturnValue(of(void 0)),
    delete: vi.fn().mockReturnValue(of(void 0))
  };

  const matDialogMock = {
    open: vi.fn()
  };

  const snackBarMock = {
    open: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentComponent],
      schemas: [NO_ERRORS_SCHEMA]
    })
      // 🔥 THIS IS THE KEY FIX
      .overrideComponent(DepartmentComponent, {
        set: {
          providers: [
            { provide: DepartmentService, useValue: departmentServiceMock },
            { provide: MatDialog, useValue: matDialogMock },
            { provide: MatSnackBar, useValue: snackBarMock }
          ]
        }
      })
      .compileComponents();

    fixture = TestBed.createComponent(DepartmentComponent);
    component = fixture.componentInstance;

    // ✅ Prevent paginator crash
    component.paginator = {
      pageIndex: 0,
      pageSize: 10,
      length: 1
    } as MatPaginator;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load departments on init', () => {
    expect(component.dataSource.data.length).toBe(1);
  });

  it('should open add department dialog', () => {
    matDialogMock.open.mockReturnValue({
      afterClosed: () => of({ name: 'IT', description: 'IT Dept' })
    } as any);

    component.openAddDepartment();

    expect(matDialogMock.open).toHaveBeenCalled();
    expect(departmentServiceMock.create).toHaveBeenCalled();
  });

  it('should open edit department dialog', () => {
    matDialogMock.open.mockReturnValue({
      afterClosed: () =>
        of({ name: 'HR Updated', description: 'Updated' })
    } as any);

    component.editDepartment(mockDepartments[0]);

    expect(matDialogMock.open).toHaveBeenCalled();
    expect(departmentServiceMock.update).toHaveBeenCalled();
  });

  it('should delete department', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    component.deleteDepartment(1);

    expect(departmentServiceMock.delete).toHaveBeenCalledWith(1);
  });
});




