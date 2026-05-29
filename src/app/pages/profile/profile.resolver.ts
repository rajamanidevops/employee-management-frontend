import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { forkJoin, Observable, of } from 'rxjs';
import { ProfileService } from '../../services/profile.service';

@Injectable({ providedIn: 'root' })
export class ProfileResolver implements Resolve<any> {

  constructor(private profileService: ProfileService) {}

  resolve(): Observable<any> {

    const email =
      localStorage.getItem('viewEmployeeEmail') ||
      localStorage.getItem('email');

    if (!email) {
      return of(null);
    }

    return forkJoin({
      basic: this.profileService.getProfile(email),
      snapshot: this.profileService.getSnapshot(email),
      full: this.profileService.getFullProfile(email)
    });
  }
}