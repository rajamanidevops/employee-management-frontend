import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideNativeDateAdapter } from '@angular/material/core';
import { CSP_NONCE } from '@angular/core';

import { routes } from './app.routes';
import { KeycloakService } from './services/keycloak.service';
import { tokenInterceptor } from './services/token.interceptor';

export function initializeKeycloak(keycloakService: KeycloakService) {
  return () =>
    keycloakService.init()
      .then(() => console.log('Keycloak initialized'))
      .catch(err => console.error('Keycloak init failed', err));
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideHttpClient(
      withInterceptors([tokenInterceptor])
    ),

    provideAnimations(),
    provideNativeDateAdapter(),

    { provide: CSP_NONCE, useValue: null },

    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      deps: [KeycloakService],
      multi: true
    }
  ]
};