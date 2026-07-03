import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

interface Proveedor {
  proveedorId: number;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
}

@Component({
  selector: 'app-proveedores',
  standalone: false,
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css',
})
export class Proveedores implements OnInit {
  proveedores: Proveedor[] = [];
  mensajeError = '';
  cargando = false;
  guardando = false;

  nuevoProveedor: Proveedor = {
    proveedorId: 0,
    nombre: '',
    direccion: '',
    telefono: '',
    email: ''
  };

  editando = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.cargando = true;
    this.actualizarVista();

    this.http.get<Proveedor[]>('/api/proveedores').subscribe({
      next: data => {
        this.proveedores = data;
        this.mensajeError = '';
        this.cargando = false;
        this.actualizarVista();
      },
      error: error => this.manejarError(error),
    });
  }

  guardar() {
    this.guardando = true;
    this.actualizarVista();

    if (this.editando) {
      this.http.put(`/api/proveedores/${this.nuevoProveedor.proveedorId}`, this.nuevoProveedor).subscribe({
        next: () => this.finalizarGuardado(),
        error: error => this.manejarError(error),
      });
    } else {
      this.http.post<Proveedor>('/api/proveedores', this.nuevoProveedor).subscribe({
        next: () => this.finalizarGuardado(),
        error: error => this.manejarError(error),
      });
    }
  }

  editar(proveedor: Proveedor) {
    this.nuevoProveedor = { ...proveedor };
    this.editando = true;
    this.mensajeError = '';
  }

  eliminar(id: number) {
    this.http.delete(`/api/proveedores/${id}`).subscribe({
      next: () => this.cargarProveedores(),
      error: error => this.manejarError(error),
    });
  }

  cancelar() {
    this.nuevoProveedor = { proveedorId: 0, nombre: '', direccion: '', telefono: '', email: '' };
    this.editando = false;
  }

  private finalizarGuardado() {
    this.guardando = false;
    this.cancelar();
    this.actualizarVista();
    this.cargarProveedores();
  }

  private manejarError(error: unknown) {
    console.error(error);
    this.mensajeError = 'No se pudo completar la operacion.';
    this.cargando = false;
    this.guardando = false;
    this.actualizarVista();
  }

  private actualizarVista() {
    this.cdr.detectChanges();
  }
}
