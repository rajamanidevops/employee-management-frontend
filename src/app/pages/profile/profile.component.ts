import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  profile: any = {};
  loading = true;
  showEdit = false;

  profileImageUrl: string | null = null;
  selectedFile: File | null = null;

  constructor(
    private profileService: ProfileService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    const email = localStorage.getItem('email');
    if (!email) return;

    this.loading = true;
    this.profileService.getProfile(email).subscribe({
      next: (res) => {
        this.profile = res;
        if (res.image) {
          this.profileImageUrl = 'data:image/jpeg;base64,' + res.image;

          // ✅ SAVE FOR TOPBAR
          localStorage.setItem('profileImage', this.profileImageUrl);
        } else {
          this.profileImageUrl = null;
          localStorage.removeItem('profileImage');
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load profile', 'Close', { duration: 3000 });
      }
    });
  }

  openEdit(): void {
    this.showEdit = true;
  }

  closeEdit(): void {
    this.showEdit = false;
  }

  saveProfile(): void {
    const email = localStorage.getItem('email');
    if (!email) return;

    this.profileService.updateProfile(email, this.profile).subscribe({
      next: () => {
        this.showEdit = false;
        this.snackBar.open('Profile updated successfully', 'OK', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Failed to update profile', 'Close', { duration: 3000 });
      }
    });
  }

  // ✅ IMAGE UPLOAD FIX
  onPhotoSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    const email = localStorage.getItem('email');
    if (!email) return;

    this.profileService.uploadPhoto(email, file, 'text').subscribe({
      next: () => {
        const reader = new FileReader();
        reader.onload = () => {
          this.profileImageUrl = reader.result as string;

          // ✅ SAVE IMAGE FOR TOPBAR
          localStorage.setItem('profileImage', this.profileImageUrl!);
        };
        reader.readAsDataURL(file);

        this.snackBar.open('Photo uploaded successfully', 'OK', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Photo upload failed', 'Close', { duration: 3000 });
      }
    });
  }

  deletePhoto(): void {
    const email = localStorage.getItem('email');
    if (!email) return;

    this.profileService.deletePhoto(email).subscribe({
      next: () => {
        this.profileImageUrl = null;
        localStorage.removeItem('profileImage');

        this.snackBar.open('Photo deleted successfully', 'OK', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Failed to delete photo', 'Close', { duration: 3000 });
      }
    });
  }
}






















