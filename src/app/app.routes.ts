import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'basic',
    title: 'Pipes básicos',
    loadComponent: () => import('./pages/basic-page/basic-page'),
  },
  {
    path: 'numbers',
    title: 'Pipes numbers',
    loadComponent: () => import('./pages/numbers-pages/numbers-pages'),
  },
  {
    path: 'uncommon',
    title: 'Pipes no comunes',
    loadComponent: () => import('./pages/uncommon-pages/uncommon-pages'),
  },
  {
    path: 'custom',
    title: 'Pipes personalizados',
    loadComponent: () => import('./pages/custom-pages/custom-pages'),
  },
  {
    path: '**',
    redirectTo: 'basic',
  },
];
