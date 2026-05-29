import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { KeycloakService } from './keycloak.service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const keycloak = inject(KeycloakService);

  if (!keycloak.isLoggedIn()) {
    return next(req);
  }

  return from(keycloak.updateToken()).pipe(
    switchMap(() => {

      const token = keycloak.getKeycloakInstance().token;

      if (!token) {
        return next(req);
      }

      const authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next(authReq);
    })
  );
};