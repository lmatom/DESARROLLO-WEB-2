import { Routes } from '@angular/router';
import { PaginaPrincipal } from './pages/pagina-principal/pagina-principal';
import { PaginaProductos } from './pages/pagina-productos/pagina-productos';
import { PaginaOfertas } from './pages/pagina-ofertas/pagina-ofertas';
import { PaginaContacto } from './pages/pagina-contacto/pagina-contacto';


export const routes: Routes = [

  {
    path: '',
    component: PaginaPrincipal
  },

  {
    path: 'productos',
    component: PaginaProductos
  },

  {
    path: 'ofertas',
    component: PaginaOfertas
  },

  {
    path: 'contacto',
    component: PaginaContacto
  }

];
