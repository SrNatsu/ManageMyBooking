import { Routes } from '@angular/router';
import { Home } from './features/home/home/home';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home/home').then((c) => c.Home),
  },
];
