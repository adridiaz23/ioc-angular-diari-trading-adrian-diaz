import { Routes } from '@angular/router';

export const ESTADISTIQUES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./estadistiques-home/estadistiques-home.component').then(
        m => m.EstadistiquesHome
      ),
  },
];