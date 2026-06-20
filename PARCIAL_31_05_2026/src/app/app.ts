import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PaginaPrincipal } from './pagina-principal/pagina-principal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PaginaPrincipal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PARCIAL_31_05_2026');
}