import { ChangeDetectorRef, Component } from '@angular/core';

interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  ciudad: string;
}

@Component({
  selector: 'app-pagina-principal',
  imports: [],
  templateUrl: './pagina-principal.html',
  styleUrl: './pagina-principal.css',
})
export class PaginaPrincipal {
  clientes: Cliente[] = [];
  loading = true;
  error = '';
  mostrarClientes = false;
  readonly urlConsumida = 'https://jsonplaceholder.typicode.com/users';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    fetch(this.urlConsumida)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: any[]) => {
        this.clientes = data.map(u => ({
          id: u.id,
          nombre: u.name,
          email: u.email.toLowerCase(),
          telefono: u.phone.split(' ')[0],
          empresa: u.company?.name ?? 'Sin empresa',
          ciudad: u.address?.city ?? 'N/A',
        }));
        this.loading = false;
        this.cdr.detectChanges();
      })
      .catch(err => {
        this.error = 'No se pudieron cargar los clientes: ' + err.message;
        this.loading = false;
        this.cdr.detectChanges();
      });
  }

  toggleClientes(): void {
    this.mostrarClientes = !this.mostrarClientes;
  }

  getInitials(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map(n => n[0])
      .join('')
      .toUpperCase();
  }

  getAvatarColor(id: number): string {
    const colores = ['#e63946', '#d62839', '#c1121f', '#9d0208', '#b5179e', '#7b2d8b', '#3a0ca3', '#023e8a'];
    return colores[(id - 1) % colores.length];
  }
}
