import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina-continente',
  imports: [FormsModule],
  templateUrl: './pagina-continente.html',
  styleUrl: './pagina-continente.css',
})
export class PaginaContinente {
  continenteSeleccionado: string = '';
  paises: any[] = [];
  loading: boolean = false;
  error: string = '';

  continentes = [
    { valor: 'europe',   etiqueta: 'Europa'   },
    { valor: 'asia',     etiqueta: 'Asia'      },
    { valor: 'africa',   etiqueta: 'África'    },
    { valor: 'oceania',  etiqueta: 'Oceanía'   },
    { valor: 'americas', etiqueta: 'Américas'  },
  ];

  private baseUrl = '/countries/v5';

  constructor(private cdr: ChangeDetectorRef) {}

  filtrar(): void {
    if (!this.continenteSeleccionado) return;

    this.loading = true;
    this.error = '';
    this.paises = [];

    fetch(`${this.baseUrl}/region/${this.continenteSeleccionado}?limit=100`)
      .then(res => res.json())
      .then(data => {
        this.paises = data.data.objects;
        this.loading = false;
        this.cdr.detectChanges();
      })
      .catch(err => {
        this.error = 'Error al filtrar: ' + err.message;
        this.loading = false;
        this.cdr.detectChanges();
      });
  }
}
