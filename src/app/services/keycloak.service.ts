import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class KeycloakService {

  private keycloak!: Keycloak;
init(): Promise<boolean> {
  this.keycloak = new Keycloak({
    url: environment.keycloak.url,
    realm: environment.keycloak.realm,
    clientId: environment.keycloak.clientId
  });

  return this.keycloak.init({
    onLoad: 'login-required',
    checkLoginIframe: false,
    pkceMethod: 'S256'
  }).then(authenticated => {

    const token: any = this.keycloak.tokenParsed;

    localStorage.setItem('isLoggedIn', 'true');

    // ✅ IMPORTANT FIX
    localStorage.setItem('email', token?.email || '');

    const roles: string[] = token?.realm_access?.roles || [];

    console.log('KEYCLOAK ROLES:', roles);
    console.log('EMAIL:', token?.email);

    localStorage.setItem(
      'role',
      roles.includes('ADMIN') ? 'ADMIN' : 'USER'
    );

    return authenticated;
  });
}
  login() {
    this.keycloak.login();
  }

  logout(): void {
  localStorage.clear();

  this.keycloak.logout({
    redirectUri: window.location.origin
  });
}

  isLoggedIn(): boolean {
    return !!this.keycloak?.authenticated;
  }

  hasRole(role: 'ADMIN' | 'USER'): boolean {
    return localStorage.getItem('role') === role;
  }
getToken(): string | undefined {
  return this.keycloak?.token;
}

 updateToken(minValidity: number = 30): Promise<boolean> {
  return this.keycloak.updateToken(minValidity);
}
    // ✅ ADD THIS METHOD
  getKeycloakInstance(): Keycloak {
    return this.keycloak;
  }
  
}
