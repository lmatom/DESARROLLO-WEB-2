import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-listado-peliculas',
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './listado-peliculas.html',
  styleUrl: './listado-peliculas.css',
})
export class ListadoPeliculas {
  arreglopeliculas =[{
    titulo: 'Inside Out 2',
    FechaLanzamiento: new Date(),
    precio: 500.00,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCxxzDI3I5TMHKpJrLJR_G25vS_1GHbrWh9A&s'
  },

  {
    titulo: 'Moana 2',
    FechaLanzamiento: new Date(),
    precio: 400.00,
    poster: 'https://lumiere-a.akamaihd.net/v1/images/image_25b12a37.jpeg'
  },
  
  
  
  ]

}
