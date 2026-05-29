import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { KeycloakService } from './keycloak.service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const keycloak = inject(KeycloakService);
  const token = keycloak.getToken();

  // 🔓 allow public calls
  if (!token) {
    return next(req);
  }

  // 🔄 refresh token safely
  return from(keycloak.updateToken(30)).pipe(
  switchMap(() => {
    const freshToken = keycloak.getToken();

    if (!freshToken) {
      return next(req);
    }

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${freshToken}`
      }
    });

    return next(authReq);
  })
);
};