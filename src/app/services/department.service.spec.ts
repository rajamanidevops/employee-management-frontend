// src/app/services/department.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DepartmentService } from './department.service';
import { Department, NewDepartment } from '../models/department';

describe('DepartmentService', () => {
  let service: DepartmentService;
  let httpMock: HttpTestingController;

  const mockDepartments: Department[] = [
    { deptId: 1, name: 'HR', description: 'Human Resources' },
    { deptId: 2, name: 'IT', description: 'Information Technology' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DepartmentService]
    });

    service = TestBed.inject(DepartmentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all departments', () => {
    service.getAll().subscribe((departments) => {
      expect(departments.length).toBe(2);
      expect(departments).toEqual(mockDepartments);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/departments');
    expect(req.request.method).toBe('GET');
    req.flush(mockDepartments);
  });

  it('should create a department', () => {
    const newDept: NewDepartment = { deptId: 3, name: 'Finance', description: 'Finance Dept' };

    service.create(newDept).subscribe((dept) => {
      expect(dept).toEqual(newDept);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/departments');
    expect(req.request.method).toBe('POST');
    req.flush(newDept);
  });

  it('should update a department', () => {
    const updatedDept: NewDepartment = { deptId: 2, name: 'IT Updated', description: 'Updated IT' };

    service.update(2, updatedDept).subscribe((dept) => {
      expect(dept).toEqual(updatedDept);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/departments/2');
    expect(req.request.method).toBe('PUT');
    req.flush(updatedDept);
  });

  it('should delete a department', () => {
    service.delete(2).subscribe((res) => {
      expect(res).toBeNull(); // ✅ fix here, Angular DELETE returns null by default
    });

    const req = httpMock.expectOne('http://localhost:8080/api/departments/2');
    expect(req.request.method).toBe('DELETE');
    req.flush(null); // send null in flush
  });
});
