import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina-busqueda',
  imports: [FormsModule],
  templateUrl: './pagina-busqueda.html',
  styleUrl: './pagina-busqueda.css',
})
export class PaginaBusqueda {
  termino: string = '';
  paises: any[] = [];
  loading: boolean = false;
  error: string = '';

  private baseUrl = '/countries/v5';

  constructor(private cdr: ChangeDetectorRef) {}

  buscar(): void {
    if (!this.termino.trim()) return;

    this.loading = true;
    this.error = '';
    this.paises = [];

    fetch(`${this.baseUrl}/name?q=${this.termino.trim()}`)
      .then(res => res.json())
      .then(data => {
        if (data?.data?.objects) {
          this.paises = data.data.objects;
        } else {
          this.error = 'País no encontrado';
        }
        this.loading = false;
        this.cdr.detectChanges();
      })
      .catch(err => {
        this.error = 'Error: ' + err.message;
        this.loading = false;
        this.cdr.detectChanges();
      });
  }
}
