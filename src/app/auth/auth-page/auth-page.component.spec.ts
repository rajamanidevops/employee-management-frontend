import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthPageComponent } from './auth-page.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { of } from 'rxjs';

/* -------- MOCK AUTH SERVICE -------- */
class MockAuthService {
  login() {
    return of({ success: true });
  }

  register() {
    return of({ message: 'Registered successfully' });
  }

  forgotPassword() {
    return of({ message: 'Password updated' });
  }
}

describe('AuthPageComponent', () => {
  let component: AuthPageComponent;
  let fixture: ComponentFixture<AuthPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AuthPageComponent,     // ✅ standalone goes here
        RouterTestingModule,
        MatSnackBarModule
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuthPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default mode as login', () => {
    expect(component.mode).toBe('login');
  });

  it('should switch to register mode', () => {
    component.switchMode('register');
    expect(component.mode).toBe('register');
  });

  it('should switch to forgot mode', () => {
    component.switchMode('forgot');
    expect(component.mode).toBe('forgot');
  });
});
