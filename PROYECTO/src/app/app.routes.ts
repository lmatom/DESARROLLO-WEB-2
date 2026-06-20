import { Routes } from '@angular/router';
import { PaginaPrincipal } from './pages/pagina-principal/pagina-principal';
import { PaginaBusqueda } from './pages/pagina-busqueda/pagina-busqueda';
import { PaginaContinente } from './pages/pagina-continente/pagina-continente';

export const routes: Routes = [
  {
    path: '',
    component: PaginaPrincipal
  },

  {
    path: 'busqueda',
    component: PaginaBusqueda
  },

  {
    path: 'continente',
    component: PaginaContinente
  }

];
