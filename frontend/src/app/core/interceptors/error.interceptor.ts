import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AlertService } from '../services/alert.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { fallbackMessage } from '../errors/error-messages';

export const ErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const alertService = inject(AlertService);
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      // Only handle requests aimed at our own API; let other errors pass through untouched.
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/login']);
      }

      const message = error.error?.message || fallbackMessage(error.status);
      alertService.error(message);

      return throwError(() => error);
    })
  );
};
