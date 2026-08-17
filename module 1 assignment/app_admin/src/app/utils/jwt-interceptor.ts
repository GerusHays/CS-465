import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { AuthenticationService } from '../services/authentication';

// Add the saved JWT to API requests after the user has logged in.
export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const authenticationService = inject(AuthenticationService);
  const token = authenticationService.getToken();
  const isApiRequest = request.url.startsWith('http://localhost:3000/api');
  const isAuthRequest = request.url.endsWith('/login') || request.url.endsWith('/register');

  if (token && authenticationService.isLoggedIn() && isApiRequest && !isAuthRequest) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request);
};
