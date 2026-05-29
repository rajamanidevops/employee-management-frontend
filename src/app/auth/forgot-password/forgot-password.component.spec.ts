import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ForgotPasswordComponent } from './forgot-password.component';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

/* ------------ MOCK AUTH SERVICE ------------ */
class MockAuthService {
  forgotPassword() {
    return of({ success: true });
  }
}

describe('ForgotPasswordComponent', () => {
  let component: ForgotPasswordComponent;
  let fixture: ComponentFixture<ForgotPasswordComponent>;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ForgotPasswordComponent, // ✅ standalone
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ForgotPasswordComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error if fields are empty', () => {
    component.resetPassword();
    expect(component.errorMessage).toBe('All fields are required');
  });

  it('should show error if passwords do not match', () => {
    component.email = 'test@mail.com';
    component.newPassword = '123456';
    component.confirmPassword = '123';

    component.resetPassword();

    expect(component.errorMessage).toBe('Passwords do not match');
  });

  it('should reset password successfully', () => {
    vi.spyOn(authService, 'forgotPassword').mockReturnValue(
      of({ success: true })
    );

    component.email = 'test@mail.com';
    component.newPassword = '123456';
    component.confirmPassword = '123456';

    component.resetPassword();

    expect(component.successMessage).toBe('Password reset successful');
    expect(component.loading).toBe(false);
  });

  it('should handle API error response', () => {
    vi.spyOn(authService, 'forgotPassword').mockReturnValue(
      throwError(() => ({
        error: { message: 'Invalid request' }
      }))
    );

    component.email = 'test@mail.com';
    component.newPassword = '123456';
    component.confirmPassword = '123456';

    component.resetPassword();

    expect(component.errorMessage).toBe('Invalid request');
    expect(component.loading).toBe(false);
  });

  it('should navigate back to login', () => {
    const routerSpy = vi.spyOn(router, 'navigate');

    component.backToLogin();

    expect(routerSpy).toHaveBeenCalledWith(['/auth']);
  });
});
