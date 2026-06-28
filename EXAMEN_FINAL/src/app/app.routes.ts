import { Routes } from '@angular/router';
import { PaginaPrincipal } from './pagina-principal/pagina-principal';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: PaginaPrincipal },
  { path: '**', redirectTo: 'inicio' },
];
