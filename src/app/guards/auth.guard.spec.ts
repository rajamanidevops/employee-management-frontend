/*import { describe, it, beforeEach, expect, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let routerSpy: { navigate: any };

  beforeEach(() => {
    routerSpy = { navigate: vi.fn() }; // ✅ use vi.fn() instead of jasmine

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: Router, useValue: routerSpy }
      ]
    });
    guard = TestBed.inject(AuthGuard);
  });

  it('should allow activation if logged in and email exists', () => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('email', 'test@test.com');

    expect(guard.canActivate()).toBe(true);
  });

  it('should block activation if not logged in', () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.setItem('email', 'test@test.com');

    expect(guard.canActivate()).toBe(false);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
  });

  it('should block activation if email is missing', () => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.removeItem('email');

    expect(guard.canActivate()).toBe(false);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
  });
});
*/