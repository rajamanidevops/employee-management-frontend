import { ChangeDetectorRef } from '@angular/core';
import { forkJoin } from 'rxjs';

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

/* ===== TAB COMPONENTS ===== */
import { SnapshotComponent } from './tabs/snapshot/snapshot.component';
import { PersonalComponent } from './tabs/personal/personal.component';
import { FamilyComponent } from './tabs/family/family.component';
import { ProfessionalComponent } from './tabs/professional/professional.component';
import { EducationComponent } from './tabs/education/education.component';
import { BankComponent } from './tabs/bank/bank.component';
import { DocumentsComponent } from './tabs/documents/documents.component';
import { HistoryComponent } from './tabs/history/history.component';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [
    CommonModule,
    FormsModule,
    SnapshotComponent,
    PersonalComponent,
    FamilyComponent,
    ProfessionalComponent,
    EducationComponent,
    BankComponent,
    DocumentsComponent,
    HistoryComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {

  email = '';
  isAdminView = false;

  profile: any = {
    name: '',
    email: '',
    phone: '',
    address: '',
    designation: '',
    snapshot: {},
    personal: {},
    family: {},
    professional: [],
    education: [],
    bank: {},
    documents: {},
    history: []
  };

  profileImageUrl: string | null = null;
  editMode = false;
  activeTab = 'snapshot';

  private routerSub!: Subscription;
  private hasLoadedOnce = false;

  constructor(
    private profileService: ProfileService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef 
  ) {}

  // ================= INIT =================
  ngOnInit(): void {

    const resolved = this.route.snapshot.data?.['profileData'];
    if (resolved) {
      this.applyResolvedData(resolved);
      this.hasLoadedOnce = true;
    }

    this.resolveEmail();

    if (this.email && !this.hasLoadedOnce) {
      this.loadFullProfile();
      this.hasLoadedOnce = true;
    }

    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd && event.urlAfterRedirects.includes('/app/profile')) {
        this.resolveEmail();
        if (this.email) {
          this.loadFullProfile();
        }
      }
    });
  }

 ngOnDestroy(): void {
  if (this.routerSub) {
    this.routerSub.unsubscribe();
  }
}
  // ================= EMAIL =================
  resolveEmail() {
    const viewEmail = localStorage.getItem('viewEmployeeEmail');
    const storedEmail = localStorage.getItem('email');

    if (viewEmail) {
      this.email = viewEmail;
      this.isAdminView = true;
    } else if (storedEmail) {
      this.email = storedEmail;
      this.isAdminView = false;
    }
  }

  // ================= APPLY =================
  applyResolvedData(resolved: any) {
    this.profile.name = resolved.basic.name;
    this.profile.email = resolved.basic.email;
    this.profile.phone = resolved.basic.phone;
    this.profile.address = resolved.basic.address;
    this.profile.designation = resolved.basic.designation;

    this.profileImageUrl = resolved.basic.image
      ? 'data:image/jpeg;base64,' + resolved.basic.image
      : null;

    this.profile.snapshot = resolved.snapshot;

    this.profile.personal = resolved.full.personal || {};
    this.profile.family = resolved.full.family || {};
    this.profile.professional = resolved.full.professional || [];
    this.profile.education = resolved.full.education || [];
    this.profile.bank = resolved.full.bank || {};
    this.profile.documents = resolved.full.documents || {};
    this.profile.history = resolved.full.history || [];
  }

  // ================= LOAD =================
  loadFullProfile() {

    forkJoin({
      basic: this.profileService.getProfile(this.email),
      snapshot: this.profileService.getSnapshot(this.email),
      full: this.profileService.getFullProfile(this.email)
    }).subscribe({
      next: res => {

        if (res.basic) {
          this.profile.name = res.basic.name;
          this.profile.email = res.basic.email;
          this.profile.phone = res.basic.phone;
          this.profile.address = res.basic.address;
          this.profile.designation = res.basic.designation;

          this.profileImageUrl = res.basic.image
            ? 'data:image/jpeg;base64,' + res.basic.image
            : this.profileImageUrl;
        }

        this.profile.snapshot = res.snapshot ?? this.profile.snapshot;

        if (res.full) {
          this.profile.personal = res.full.personal ?? this.profile.personal;
          this.profile.family = res.full.family ?? this.profile.family;
          this.profile.professional = res.full.professional ?? this.profile.professional;
          this.profile.education = res.full.education ?? this.profile.education;
          this.profile.bank = res.full.bank ?? this.profile.bank;
          this.profile.documents = res.full.documents ?? this.profile.documents;
          this.profile.history = res.full.history ?? this.profile.history;
        }

        this.cdr.detectChanges();
      }
    });
  }

  // ================= ACTIONS =================
  enableEdit() {
    this.editMode = true;
  }

  saveProfile() {
    this.profileService.updateProfile(this.email, this.profile).subscribe({
      next: () => {
        alert('Profile updated successfully');
        this.editMode = false;
        this.loadFullProfile();
      }
    });
  }

onImageSelected(event: any) {

  if (!this.email) {
    alert('Email missing');
    return;
  }

  const file = event.target.files[0];
  if (!file) return;

  this.profileService.uploadPhoto(this.email, file).subscribe({
    next: () => {
      this.loadFullProfile();
      window.dispatchEvent(new Event('storage'));
    },
    error: err => {
      console.error(err);
      alert('Image upload failed');
    }
  });
}

  deleteImage() {
    this.profileService.deletePhoto(this.email).subscribe(() => {
      this.profileImageUrl = null;
    });
  }

  switchTab(tab: string) {
    this.activeTab = tab;
  }
}
