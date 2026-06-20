import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientJsonpModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, HttpClientJsonpModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pokemonName: string = 'pikachu';
  pokemon: any = null;
  loading: boolean = false;

  error: string = '';

  ngOnInit(): void {
    this.buscarPokemon();
  }

    constructor(private http: HttpClient) {}

  buscarPokemon(): void {
    if(!this.pokemonName || !this.pokemonName.trim()){
      return;
    }
      this.loading = true;
      this.error = '';
      this.http.get<any>('https://pokeapi.co/api/v2/pokemon/${this.pokemonName.toLowerCase()}').subscribe({

        next:(response) => {
          this.pokemon = response;
          this.loading = false;
        },

        error:() => {
          this.loading = false;
          this.error = 'Pokemon no encontrado';
          this.pokemon = null;}
  
  });
  }
}