import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';

export const roleGuard = (roles: string[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isLoggedIn()) {
      return router.parseUrl('/login');
    }

    const userRole = authService.getCurrentUser()?.role;
    if (userRole && roles.includes(userRole)) {
      return true;
    }

    // Logged in, but not permitted for this section.
    return router.parseUrl('/');
  };
};
