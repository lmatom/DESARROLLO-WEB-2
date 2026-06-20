import { Routes } from '@angular/router';
import { PaginaInicio } from './pagina-inicio/pagina-inicio';
import { PaginaOfertas } from './pagina-ofertas/pagina-ofertas';
import { PaginaProductos } from './pagina-productos/pagina-productos';

export const routes: Routes = [
  {
    path: '',
    component: PaginaInicio
  },
  {
    path: 'ofertas',
    component: PaginaOfertas
  },
  {
    path: 'productos',
    component: PaginaProductos
  }
];