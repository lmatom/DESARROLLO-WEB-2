import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo ="Clase 2 Desarrollo Web"
  nombre = "JOSE"
  apellido = "LOPEZ"
  protected readonly title = signal('Clase_20260419');

  DuplicarNumero(valor: number): number{
    return valor*2;
  }

sumarnumeros(valor1: number, valor2:number): number{
  return valor1+valor2;
}

concatenaNombres(nombre:string, nombre2:string, apellido:string, apellido2:string){
if (nombre!=null && nombre2!=null && apellido!=null && apellido2!=null) {
  console.log("Los datos son correctos");
  return nombre + " " + nombre2 + " " + apellido + " " + apellido2;
}
else { 
  console.log("El dato es null")
  return "Error";
}

} 

pelicula = {
  titulo: 'Spider Man',
  FechaLanzamiento: new Date(),
  precio: 500
}



// ARREGLOS

arregloPelicula=[{
  titulo: 'Spider Man',
  Fechalanzamiento: new Date(),
  Precio: 1400},
  {
titulo: 'Spider Man 2',
  Fechalanzamiento: new Date(),
  Precio: 1500},

  {
titulo: 'Spider Man 3',
  Fechalanzamiento: new Date(),
  Precio: 2500},


  {
titulo: 'Batman: El caballero de la noche',
  Fechalanzamiento: new Date(),
  Precio: 2500},
]


arregloVideoJuego=[
  {
    titulo: 'The Legend of Zelda',
  Fechalanzamiento: new Date(2017, 2, 3),
  Precio: 500,
  imagen:'https://cdn.pacifiko.com/image/cache/catalog/p/B076P6K4YT-500x500.jpg'
},

  {
   titulo: 'God of War',
  Fechalanzamiento: new Date(2018, 2, 20),
  Precio: 558,
  imagen: 'https://www.zonammorpg.com/wp-content/uploads/2026/02/god-of-war.jpeg'
 },

 {
   titulo: 'FIFA 24',
  Fechalanzamiento: new Date(2023, 8, 29),
  Precio: 600,
  imagen: 'https://i.blogs.es/f83ad0/fifa24/500_333.jpeg'
 },

 {
   titulo: 'Call of Duty',
  Fechalanzamiento: new Date(2022, 9, 28),
  Precio: 550,
  imagen: 'https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/store/games/bo6/Store_BO6PDP_Hero.webp'
 }
]
}