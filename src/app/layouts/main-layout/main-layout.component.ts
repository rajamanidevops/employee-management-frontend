/*import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProfileService } from '../../services/profile.service';
import { ChatbotComponent } from '../../chatbot/chatbot.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, ChatbotComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit, OnDestroy {

  profileImage: string = 'assets/default-profile.png';
  userRole: 'ADMIN' | 'USER' | '' = '';
  email = '';

  @ViewChild('chatbot') chatbot!: ChatbotComponent; // 🔹 Added for floating assistant

  get isAdmin(): boolean {
    return this.userRole === 'ADMIN';
  }

  constructor(
    private router: Router,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {

    if (localStorage.getItem('isLoggedIn') !== 'true') {
      this.router.navigate(['/auth']);
      return;
    }

    this.userRole = (localStorage.getItem('role') as 'ADMIN' | 'USER') || '';

    // 🔥 INITIAL LOAD
    this.setEmailAndLoadImage();

    // 🔥 REAL-TIME FIX
    window.addEventListener('storage', this.handleStorageChange);

    const currentUrl = this.router.url;
    if (currentUrl === '/app' || currentUrl === '/app/') {
      this.router.navigateByUrl(this.isAdmin ? '/app/dashboard' : '/app/profile');
    }
  }

  // 🔹 NEW METHOD: toggle floating AI assistant
  toggleChatbot(): void {
    if (this.chatbot) {
      this.chatbot.toggleChat(); // open/close chatbot panel
    }
  }

  // 🔥 HANDLE STORAGE CHANGES
  handleStorageChange = () => {
    this.setEmailAndLoadImage();
  }

  // 🔥 COMMON METHOD
  setEmailAndLoadImage() {
    this.email =
      localStorage.getItem('viewEmployeeEmail') ||
      localStorage.getItem('email') ||
      '';

    if (this.email) {
      this.loadProfileImage();
    }
  }

  loadProfileImage() {
    this.profileService.getProfile(this.email).subscribe({
      next: data => {
        this.profileImage = data.image
          ? 'data:image/jpeg;base64,' + data.image
          : 'assets/default-profile.png';
      },
      error: err => console.error(err)
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('storage', this.handleStorageChange);
  }

  logout(): void {
    localStorage.removeItem('viewEmployeeEmail');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/auth']);
  }
}
*/
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProfileService } from '../../services/profile.service';
import { ChatbotComponent } from '../../chatbot/chatbot.component';
import { KeycloakService } from '../../services/keycloak.service';
import { ChangeDetectorRef } from '@angular/core';
import { ManagerService } from '../../services/manager.service';
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, ChatbotComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit, OnDestroy {

  profileImage: string = 'assets/default-profile.png';
  userRole: 'ADMIN' | 'USER' | '' = '';
  email: string = '';
  isManager = false;

  @ViewChild('chatbot') chatbot!: ChatbotComponent;

  constructor(
    private router: Router,
    private profileService: ProfileService,
    private keycloakService: KeycloakService,
    private managerService: ManagerService,
    private cdr: ChangeDetectorRef
  ) {}

  get isAdmin(): boolean {
    return this.userRole === 'ADMIN';
  }

  ngOnInit(): void {
    this.loadRole();
    this.setEmailAndLoadImage();

    this.checkManagerStatus();

    window.addEventListener('storage', this.handleStorageChange);

    if (this.router.url === '/app' || this.router.url === '/app/') {
      this.router.navigateByUrl(
        this.isAdmin ? '/app/dashboard' : '/app/profile'
      );
    }
  }

  // ✅ SINGLE SOURCE OF TRUTH (FIXED)
checkManagerStatus(): void {
  this.managerService.isManager().subscribe({
    next: (res: boolean) => {
      this.isManager = res;
      this.cdr.detectChanges();
    },
    error: () => {
      this.isManager = false;
    }
  });
}
  loadRole(): void {
    this.userRole = (localStorage.getItem('role') as 'ADMIN' | 'USER') || '';
  }

  toggleChatbot(): void {
    this.chatbot?.toggleChat();
  }

  handleStorageChange = () => {
    this.loadRole();
    this.setEmailAndLoadImage();
    this.checkManagerStatus(); // refresh role if user changes
  };

  setEmailAndLoadImage(): void {
    this.email =
      localStorage.getItem('viewEmployeeEmail') ||
      localStorage.getItem('email') ||
      '';

    if (this.email) {
      this.loadProfileImage();
    } else {
      this.profileImage = 'assets/default-profile.png';
    }
  }

  loadProfileImage(): void {
    this.profileService.getProfile(this.email).subscribe({
      next: data => {
        this.profileImage = data?.image
          ? 'data:image/jpeg;base64,' + data.image
          : 'assets/default-profile.png';

        this.cdr.detectChanges();
      },
      error: () => {
        this.profileImage = 'assets/default-profile.png';
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('storage', this.handleStorageChange);
  }

  logout(): void {
    this.keycloakService.logout();
  }
}