import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UsersService } from '../services/users';

export const authGuard: CanActivateFn = () => {
  const userService = inject(UsersService);
  const router = inject(Router);

  if (userService.isLoggedIn()) {
    return true;
  }

  router.navigate(['/auth/login']);
  return false;
};
