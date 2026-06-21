import { ChangeDetectorRef, Component } from '@angular/core';

@Component({
  selector: 'app-pagina-principal',
  imports: [],
  templateUrl: './pagina-principal.html',
  styleUrl: './pagina-principal.css',
})
export class PaginaPrincipal {
  paises: any[] = [];
  loading: boolean = false;
  error: string = '';

  private url = '/countries/v5?limit=10';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loading = true;

    fetch(this.url)
      .then(res => res.json())
      .then(data => {
        this.paises = data.data.objects;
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
