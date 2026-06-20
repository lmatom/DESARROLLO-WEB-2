import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListadoPeliculas } from './peliculas/listado-peliculas/listado-peliculas';
import { ListadoTecnologia } from "./peliculas/listado-tecnologia/listado-tecnologia";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListadoPeliculas, ListadoTecnologia],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Clase_10_05_2026');
}
