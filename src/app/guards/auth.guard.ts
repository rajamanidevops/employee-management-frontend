import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { KeycloakService } from '../services/keycloak.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private keycloak: KeycloakService,
    private router: Router
  ) {}

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean> {

    // 🔥 WAIT UNTIL KEYCLOAK IS READY
    const loggedIn = await this.keycloak.isLoggedIn();

    if (!loggedIn) {
      this.keycloak.login();
      return false;
    }

    const expectedRole = route.data?.['role'];

    if (expectedRole && !this.keycloak.hasRole(expectedRole)) {
      this.router.navigate(['/app/profile']);
      return false;
    }

    return true;
  }
}