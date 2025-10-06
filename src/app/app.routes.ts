import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth-routing-module').then((m) => m.routes),
  },
  {
    path: 'main',
    canMatch: [authGuard],
    loadChildren: () => import('./main/main-routing-module').then((m) => m.routes),
  },
  {
    path: '**',
    redirectTo: 'auth',
  },
];
