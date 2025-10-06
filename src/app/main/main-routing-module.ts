import { Routes } from '@angular/router';
import { authGuard } from '../guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./menu/menu').then((m) => m.Menu),
    children: [
      {
        path: 'populares',
        loadComponent: () => import('./populares/populares').then((m) => m.Populares),
      },
      {
        path: 'descargados',
        loadComponent: () => import('./descargados/descargados').then((m) => m.Descargados),
      },
      {
        path: 'proximamente',
        loadComponent: () => import('./proximamente/proximamente').then((m) => m.Proximamente),
      },
      {
        path: 'agregar',
        loadComponent: () => import('./agregar/agregar').then((m) => m.Agregar),
      },
      {
        path: '',
        redirectTo: 'populares',
        pathMatch: 'full',
      },
    ],
  },
];
