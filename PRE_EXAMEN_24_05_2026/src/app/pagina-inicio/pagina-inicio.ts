import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-pagina-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pagina-inicio.html',
  styleUrl: './pagina-inicio.css',
})
export class PaginaInicio {

  empresa = {
    nombre: 'E-COMMERCE',
    descripcion: 'Empresa dedicada a ventas online de productos tecnológicos.',
    banner: 'https://images.unsplash.com/photo-1518770660439-4636190af475',
    logo: 'https://cdn-icons-png.flaticon.com/512/3081/3081559.png'
  }

  menu = [
  { nombre: 'Inicio', ruta: '/' },
  { nombre: 'Ofertas', ruta: '/ofertas' },
  { nombre: 'Productos', ruta: '/productos' }
];

  informacion = [
    {
      titulo: 'Misión',
      descripcion: 'Brindar productos tecnológicos innovadores y accesibles.'
    },
    {
      titulo: 'Visión',
      descripcion: 'Ser líderes en ventas online a nivel nacional.'
    },
    {
      titulo: 'Valores',
      descripcion: 'Responsabilidad, honestidad e innovación.'
    }
  ];

  contactos = [
    {
      tipo: 'Teléfono',
      valor: '5555-5555'
    },
    {
      tipo: 'Correo',
      valor: 'contacto@ecommerce.com'
    },
    {
      tipo: 'Facebook',
      valor: 'E-COMMERCE'
    }
  ];

}