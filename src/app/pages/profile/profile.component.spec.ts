/*import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { ProfileComponent } from './profile.component';
import { ProfileService } from '../../services/profile.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

// ===== MOCK SERVICES =====
class MockProfileService {
  getProfile(email: string) {
    return of({
      name: 'John Doe',
      email,
      designation: 'Developer',
      phone: '1234567890',
      address: '123 Main St',
      profileImage: null,
    });
  }

  updateProfile(email: string, profile: any) {
    return of(profile);
  }

  uploadPhoto(email: string, file: File, type: string) {
    return of('Photo uploaded'); // ✅ must match Observable<string>
  }

  deletePhoto(email: string) {
    return of('Photo deleted'); // ✅ must match Observable<string>
  }
}

// ✅ Fixed: MatSnackBar.open must accept 3 arguments
class MockMatSnackBar {
  open(message: string, action: string = '', config: any = {}) {}
}

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let profileService: ProfileService;
  let snackBar: MatSnackBar;

  beforeEach(() => {
    profileService = new MockProfileService() as any;
    snackBar = new MockMatSnackBar() as any;
    component = new ProfileComponent(profileService, snackBar, { detectChanges: () => {} } as any);

    vi.spyOn(Storage.prototype, 'setItem');
    vi.spyOn(Storage.prototype, 'removeItem');

    localStorage.setItem('email', 'test@example.com');
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load profile on init', async () => {
    const spy = vi.spyOn(profileService, 'getProfile');
    component.ngOnInit();
    expect(spy).toHaveBeenCalledWith('test@example.com');
    expect(component.profile.name).toBe('John Doe');
    expect(component.loading).toBe(false);
  });

  it('should open and close edit modal', () => {
    component.openEdit();
    expect(component.showEdit).toBeTruthy();

    component.closeEdit();
    expect(component.showEdit).toBeFalsy();
  });

  it('should save profile successfully', async () => {
    const spyUpdate = vi.spyOn(profileService, 'updateProfile');
    const spySnack = vi.spyOn(snackBar, 'open');

    component.profile = { name: 'New Name' };
    component.saveProfile();

    expect(spyUpdate).toHaveBeenCalledWith('test@example.com', component.profile);
    expect(component.showEdit).toBe(false);
    expect(spySnack).toHaveBeenCalledWith('Profile updated successfully', 'OK', { duration: 3000 });
  });

  it('should handle save profile error', async () => {
    vi.spyOn(profileService, 'updateProfile').mockReturnValue(throwError(() => new Error('Error')));
    const spySnack = vi.spyOn(snackBar, 'open');

    component.profile = { name: 'New Name' };
    component.saveProfile();

    expect(spySnack).toHaveBeenCalledWith('Failed to update profile', 'Close', { duration: 3000 });
  });

  it('should upload photo and update profileImageUrl', async () => {
    const file = new File(['dummy content'], 'photo.png', { type: 'image/png' });
    const event: any = { target: { files: [file] } };

    const spyUpload = vi.spyOn(profileService, 'uploadPhoto').mockReturnValue(of('Photo uploaded'));
    const spySnack = vi.spyOn(snackBar, 'open');

    const mockBase64 = 'data:image/png;base64,mockbase64';

    // Mock FileReader
    class MockFileReader {
      result: string | null = null;
      onload: ((ev: ProgressEvent<FileReader>) => void) | null = null;

      readAsDataURL(_file: File) {
        this.result = mockBase64;
        if (this.onload) {
          const fakeEvent = { target: { result: this.result } } as unknown as ProgressEvent<FileReader>;
          this.onload(fakeEvent);
        }
      }
    }

    vi.stubGlobal('FileReader', MockFileReader);

    await component.onPhotoSelected(event);

    expect(spyUpload).toHaveBeenCalledWith('test@example.com', file, 'text');
    expect(component.profileImageUrl).toBe(mockBase64);
    expect(spySnack).toHaveBeenCalledWith('Photo uploaded successfully', 'OK', { duration: 3000 });
    expect(localStorage.setItem).toHaveBeenCalledWith('profileImage', mockBase64);
  });

  it('should delete photo successfully', async () => {
    const spyDelete = vi.spyOn(profileService, 'deletePhoto');
    const spySnack = vi.spyOn(snackBar, 'open');

    component.profileImageUrl = 'some-image-url';
    component.deletePhoto();

    expect(spyDelete).toHaveBeenCalledWith('test@example.com');
    expect(component.profileImageUrl).toBeNull();
    expect(spySnack).toHaveBeenCalledWith('Photo deleted successfully', 'OK', { duration: 3000 });
    expect(localStorage.setItem).toHaveBeenCalledWith('profileImage', 'assets/default-profile.png');
  });

  it('should handle delete photo error', async () => {
    vi.spyOn(profileService, 'deletePhoto').mockReturnValue(throwError(() => new Error('Error')));
    const spySnack = vi.spyOn(snackBar, 'open');

    component.deletePhoto();

    expect(spySnack).toHaveBeenCalledWith('Failed to delete photo', 'Close', { duration: 3000 });
  });
});
*/