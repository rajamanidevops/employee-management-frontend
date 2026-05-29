import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

/* ------------ MOCK AUTH SERVICE ------------ */
class MockAuthService {
  login() {
    return of({
      success: true,
      data: {
        email: 'test@mail.com',
        role: 'ADMIN' // ✅ REQUIRED
      }
    });
  }
}

/* ------------ MOCK SNACKBAR ------------ */
class MockSnackBar {
  open() {}
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: AuthService;
  let router: Router;
  let snackBar: MatSnackBar;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LoginComponent, // standalone
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        { provide: MatSnackBar, useClass: MockSnackBar }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    snackBar = TestBed.inject(MatSnackBar);

    localStorage.clear(); // ✅ IMPORTANT
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login successfully as ADMIN and navigate to dashboard', () => {
    vi.spyOn(authService, 'login').mockReturnValue(
      of({
        success: true,
        data: {
          email: 'test@mail.com',
          role: 'ADMIN'
        }
      })
    );

    const routerSpy = vi.spyOn(router, 'navigate');

    component.email = 'TEST@mail.com';
    component.password = '123456';

    component.login();

    expect(localStorage.getItem('isLoggedIn')).toBe('true');
    expect(localStorage.getItem('role')).toBe('ADMIN');
    expect(routerSpy).toHaveBeenCalledWith(['/app/dashboard']);
  });

  it('should login successfully as USER and navigate to profile', () => {
    vi.spyOn(authService, 'login').mockReturnValue(
      of({
        success: true,
        data: {
          email: 'user@mail.com',
          role: 'USER'
        }
      })
    );

    const routerSpy = vi.spyOn(router, 'navigate');

    component.email = 'user@mail.com';
    component.password = '123456';

    component.login();

    expect(localStorage.getItem('role')).toBe('USER');
    expect(routerSpy).toHaveBeenCalledWith(['/app/profile']);
  });

  it('should show snackbar when login fails', () => {
    vi.spyOn(authService, 'login').mockReturnValue(
      of({ success: false, message: 'Invalid credentials' })
    );

    const snackSpy = vi.spyOn(snackBar, 'open');

    component.email = 'test@mail.com';
    component.password = 'wrong';

    component.login();

    expect(snackSpy).toHaveBeenCalled();
    expect(snackSpy.mock.calls[0][0]).toBe('Invalid credentials');
  });

  it('should show snackbar on server error', () => {
    vi.spyOn(authService, 'login').mockReturnValue(
      throwError(() => new Error('Server error'))
    );

    const snackSpy = vi.spyOn(snackBar, 'open');

    component.email = 'test@mail.com';
    component.password = '123456';

    component.login();

    expect(snackSpy).toHaveBeenCalled();
    expect(snackSpy.mock.calls[0][0]).toBe('Server error');
  });

  it('should not call login if already loading', () => {
    component.loading = true;

    const loginSpy = vi.spyOn(authService, 'login');

    component.login();

    expect(loginSpy).not.toHaveBeenCalled();
  });
});

