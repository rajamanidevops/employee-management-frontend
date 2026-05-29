import { vi } from 'vitest';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});


import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
//import { vi } from 'vitest';

/* ------------ MOCK AUTH SERVICE ------------ */
class MockAuthService {
  register() {
    return of({ success: true });
  }
}

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RegisterComponent,   // ✅ standalone
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  /* ---------------- BASIC ---------------- */

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* ---------------- VALIDATION ---------------- */

  it('should show error if fields are empty', () => {
    component.register();
    expect(component.errorMessage).toBe('All fields are required');
  });

  /* ---------------- SUCCESS ---------------- */

  it('should register successfully and navigate to login', () => {
    vi.spyOn(authService, 'register').mockReturnValue(
      of({ success: true })
    );

    const routerSpy = vi.spyOn(router, 'navigate');

    component.name = 'Test User';
    component.email = 'test@mail.com';
    component.password = '123456';

    component.register();

    expect(component.successMessage).toBe(
      'Registration successful. Please login.'
    );

    // simulate timeout
    vi.runAllTimers?.(); // safe even if timers are not mocked

    expect(routerSpy).toHaveBeenCalledWith(['/auth']);
  });

  /* ---------------- FAILURE RESPONSE ---------------- */

  it('should show error when registration fails', () => {
    vi.spyOn(authService, 'register').mockReturnValue(
      of({ success: false, message: 'Email already exists' })
    );

    component.name = 'Test User';
    component.email = 'test@mail.com';
    component.password = '123456';

    component.register();

    expect(component.errorMessage).toBe('Email already exists');
  });

  /* ---------------- API ERROR ---------------- */

  it('should handle API error', () => {
    vi.spyOn(authService, 'register').mockReturnValue(
      throwError(() => ({
        error: { message: 'Registration failed' }
      }))
    );

    component.name = 'Test User';
    component.email = 'test@mail.com';
    component.password = '123456';

    component.register();

    expect(component.errorMessage).toBe('Registration failed');
  });

  /* ---------------- LOADING GUARD ---------------- */

  it('should not call register if already loading', () => {
    component.loading = true;

    const registerSpy = vi.spyOn(authService, 'register');

    component.register();

    expect(registerSpy).not.toHaveBeenCalled();
  });
});
