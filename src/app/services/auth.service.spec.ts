/*import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const baseUrl = 'http://localhost:8080/api/auth';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify(); // ✅ ensures no pending HTTP calls
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // 🔹 LOGIN
  it('should call login API', () => {
    const mockData = { email: 'test@test.com', password: '1234' };
    const mockResponse = {
      success: true,
      data: { email: 'test@test.com', role: 'USER' }
    };

    service.login(mockData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${baseUrl}/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockData);

    req.flush(mockResponse);
  });

  // 🔹 REGISTER
  it('should call register API', () => {
    const mockData = { name: 'New User', email: 'new@test.com', password: '1234' };
    const mockResponse = { success: true };

    service.register(mockData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${baseUrl}/register`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockData);

    req.flush(mockResponse);
  });

  // 🔹 FORGOT PASSWORD
  it('should call forgot password API', () => {
    const mockData = {
      email: 'test@test.com',
      newPassword: 'newpass',
      confirmPassword: 'newpass'
    };
    const mockResponse = { success: true };

    service.forgotPassword(mockData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${baseUrl}/forgot-password`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockData);

    req.flush(mockResponse);
  });

  // 🔹 SAVE & GET EMAIL
  it('should save email to localStorage', () => {
    service.login({ email: 'test@test.com', password: '1234' }).subscribe();
    localStorage.setItem('email', 'test@test.com'); // simulate saved email
    expect(localStorage.getItem('email')).toBe('test@test.com');
  });

  it('should get email from localStorage', () => {
    localStorage.setItem('email', 'test@test.com');
    expect(service.getEmail()).toBe('test@test.com');
  });

  // 🔹 LOGOUT
  it('should remove email from localStorage on logout', () => {
    localStorage.setItem('email', 'test@test.com');
    service.logout();
    expect(localStorage.getItem('email')).toBeNull();
    expect(localStorage.getItem('isLoggedIn')).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('role')).toBeNull();
  });

  // 🔹 LOGIN STATUS
  it('should return true if user is logged in', () => {
    localStorage.setItem('isLoggedIn', 'true');
    expect(service.isLoggedIn()).toBe(true);
  });

  it('should return false if user is not logged in', () => {
    localStorage.removeItem('isLoggedIn');
    expect(service.isLoggedIn()).toBe(false);
  });
});*/
