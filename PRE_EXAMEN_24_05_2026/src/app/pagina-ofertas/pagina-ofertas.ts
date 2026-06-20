import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pagina-ofertas',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './pagina-ofertas.html',
  styleUrl: './pagina-ofertas.css',
})
export class PaginaOfertas {

  ofertas = [

    {
      nombre: 'Laptop Gamer',
      descripcion: 'Potente laptop ideal para gaming, diseño y alto rendimiento.',
      precioAnterior: 8500,
      precioOferta: 6999,
      descuento: '18%',
      imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
    },

    {
      nombre: 'Smartphone Samsung',
      descripcion: 'Teléfono de gama alta con excelente cámara y rendimiento.',
      precioAnterior: 4200,
      precioOferta: 3499,
      descuento: '16%',
      imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
    },

    {
      nombre: 'Audífonos Bluetooth',
      descripcion: 'Audífonos inalámbricos con sonido envolvente y batería duradera.',
      precioAnterior: 800,
      precioOferta: 499,
      descuento: '38%',
      imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
    }

  ];

}