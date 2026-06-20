import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pagina-productos',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './pagina-productos.html',
  styleUrl: './pagina-productos.css',
})
export class PaginaProductos {

  productos = [

    {
      nombre: 'Tablet Lenovo',
      descripcion: 'Tablet ideal para estudio y entretenimiento con pantalla HD.',
      precio: 2200,
      imagen: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9'
    },

    {
      nombre: 'Teclado Mecánico RGB',
      descripcion: 'Teclado gamer con iluminación RGB y alta respuesta.',
      precio: 850,
      imagen: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef'
    },

    {
      nombre: 'Mouse Inalámbrico',
      descripcion: 'Mouse ergonómico con conexión Bluetooth y larga duración.',
      precio: 250,
      imagen: 'https://images.unsplash.com/photo-1527814050087-3793815479db'
    },

    {
      nombre: 'Monitor 24 pulgadas',
      descripcion: 'Pantalla Full HD ideal para trabajo y gaming.',
      precio: 1800,
      imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf'
    },

    {
      nombre: 'Parlante Bluetooth',
      descripcion: 'Sonido potente portátil con batería de larga duración.',
      precio: 600,
      imagen: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4'
    }

  ];

}