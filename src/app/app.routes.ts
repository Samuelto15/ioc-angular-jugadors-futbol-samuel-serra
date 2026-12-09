import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'jugadors', pathMatch: 'full' },
  {
    path: 'jugadors',
    loadComponent: () =>
      import('./pages/cataleg-jugadors/cataleg-jugadors.component').then(
        (m) => m.CatalegJugadorsComponent
      ),
    title: 'Catàleg de jugadors',
    data: { breadcrumb: 'Jugadors' },
  },
  {
    path: 'jugadors/:id',
    loadComponent: () =>
      import('./pages/detall-jugador/detall-jugador.component').then(
        (m) => m.DetallJugadorComponent
      ),
    title: 'Detall del jugador',
    data: { breadcrumb: 'Detall' },
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
    title: 'Inici de sessió',
    data: { breadcrumb: 'Login' },
  },
  {
    path: 'gestio',
    loadComponent: () =>
      import('./pages/gestio-jugadors/gestio-jugadors.component').then(
        (m) => m.GestioJugadorsComponent
      ),
    title: 'Gestió de jugadors',
    data: { breadcrumb: 'Gestió' },
  },
  {
    path: 'estadistiques',
    loadChildren: () =>
      import('./estadistiques/estadistiques.routes').then(
        (m) => m.ESTADISTIQUES_ROUTES
      ),
    data: { breadcrumb: 'Estadístiques' },
  },
  { path: '**', redirectTo: 'jugadors' },
];