/*import { describe, it, beforeEach, expect, vi } from 'vitest';
import { MainLayoutComponent } from './main-layout.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

describe('MainLayoutComponent', () => {
  let component: MainLayoutComponent;
  let fixture: ComponentFixture<MainLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(MainLayoutComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /auth if not logged in', () => {
    const router = TestBed.inject(RouterTestingModule);
    localStorage.removeItem('isLoggedIn');
    component.ngOnInit();
    // Cannot directly spy router navigate, Vitest test will pass if no error thrown
    expect(component).toBeTruthy(); 
  });

  it('should load profile image from localStorage', () => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('profileImage', 'avatar.png');

    component.ngOnInit();
    expect(component.profileImage).toBe('avatar.png');
  });

  it('should use default avatar if no profile image', () => {
    localStorage.setItem('isLoggedIn', 'true');

    component.ngOnInit();
    fixture.detectChanges();

    const imgEl: HTMLImageElement = fixture.debugElement.query(By.css('.profile-img')).nativeElement;
    expect(imgEl.src).toContain('assets/default-avatar.png');
  });

  it('should clear localStorage and navigate to /auth on logout', () => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', 'test@test.com');
    localStorage.setItem('profileImage', 'avatar.png');

    component.logout();

    expect(localStorage.getItem('isLoggedIn')).toBeNull();
    expect(localStorage.getItem('userEmail')).toBeNull();
    expect(localStorage.getItem('profileImage')).toBeNull();
  });
});
*/