import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ManagerService } from '../services/manager.service';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ManagerGuard implements CanActivate {

  constructor(
    private managerService: ManagerService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean> {
    return this.managerService.isManager().pipe(
      map(isManager => {
        if (!isManager) {
          this.router.navigate(['/app/profile']);
          return false;
        }
        return true;
      })
    );
  }
}