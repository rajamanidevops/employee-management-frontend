/*import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { EmployeeComponent } from './employee.component';
import { EmployeeService, Employee } from './employee.service';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';

describe('EmployeeComponent', () => {
  let component: EmployeeComponent;
  let fixture: ComponentFixture<EmployeeComponent>;

  // 🔥 Dialog mock
  const dialogSpy = {
    open: vi.fn().mockReturnValue({
      afterClosed: () => of(undefined)
    })
  };

  const employeeServiceSpy = {
    getAll: vi.fn().mockReturnValue(of([])),
    create: vi.fn().mockReturnValue(of(undefined)),
    update: vi.fn().mockReturnValue(of(undefined)),
    delete: vi.fn().mockReturnValue(of(undefined))
  };

  const departmentServiceSpy = {
    getAll: vi.fn().mockReturnValue(of<Department[]>([]))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EmployeeComponent,
        NoopAnimationsModule
      ],
      providers: [
        { provide: EmployeeService, useValue: employeeServiceSpy },
        { provide: DepartmentService, useValue: departmentServiceSpy },
        { provide: MatSnackBar, useValue: { open: vi.fn() } }
      ]
    })
    // ✅ CRITICAL FIX FOR STANDALONE COMPONENT
    .overrideComponent(EmployeeComponent, {
      set: {
        providers: [
          { provide: MatDialog, useValue: dialogSpy }
        ]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeComponent);
    component = fixture.componentInstance;

    // Required because template uses paginator
    component.paginator = {
      pageIndex: 0,
      pageSize: 10,
      length: 0,
      firstPage: vi.fn()
    } as unknown as MatPaginator;

    component.dataSource = new MatTableDataSource<Employee>([]);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load employees on init', () => {
    expect(employeeServiceSpy.getAll).toHaveBeenCalled();
  });

  it('should open add employee dialog', () => {
    component.openAddEmployee();
    expect(dialogSpy.open).toHaveBeenCalled();
  });

  it('should delete employee', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    component.deleteEmployee(1);
    expect(employeeServiceSpy.delete).toHaveBeenCalledWith(1);
  });
});*/
