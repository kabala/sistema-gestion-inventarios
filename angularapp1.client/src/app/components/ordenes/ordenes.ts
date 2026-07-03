import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

interface Producto {
  productoId: number;
  nombre: string;
}

interface OrdenCompra {
  ordenCompraId: number;
  fecha: string;
  productoId: number;
  cantidad: number;
  producto?: Producto;
}

@Component({
  selector: 'app-ordenes',
  standalone: false,
  templateUrl: './ordenes.html',
  styleUrl: './ordenes.css',
})
export class Ordenes implements OnInit {
  ordenes: OrdenCompra[] = [];
  productos: Producto[] = [];
  mensajeError = '';
  cargando = false;
  cargandoProductos = false;
  guardando = false;

  nuevaOrden: OrdenCompra = {
    ordenCompraId: 0,
    fecha: '',
    productoId: 0,
    cantidad: 1
  };

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarOrdenes();
    this.cargarProductos();
  }

  cargarOrdenes() {
    this.cargando = true;
    this.actualizarVista();

    this.http.get<OrdenCompra[]>('/api/ordenescompra').subscribe({
      next: data => {
        this.ordenes = data;
        this.mensajeError = '';
        this.cargando = false;
        this.actualizarVista();
      },
      error: error => this.manejarError(error),
    });
  }

  cargarProductos() {
    this.cargandoProductos = true;
    this.actualizarVista();

    this.http.get<Producto[]>('/api/productos').subscribe({
      next: data => {
        this.productos = data;
        this.mensajeError = '';
        this.cargandoProductos = false;
        this.actualizarVista();
      },
      error: error => this.manejarError(error),
    });
  }

  guardar() {
    if (this.nuevaOrden.productoId === 0) {
      this.mensajeError = 'Seleccione un producto.';
      this.actualizarVista();
      return;
    }

    if (this.nuevaOrden.cantidad < 1) {
      this.mensajeError = 'La cantidad debe ser mayor que cero.';
      this.actualizarVista();
      return;
    }

    this.guardando = true;
    this.actualizarVista();

    this.http.post<OrdenCompra>('/api/ordenescompra', this.crearOrdenRequest()).subscribe({
      next: () => {
        this.guardando = false;
        this.nuevaOrden = { ordenCompraId: 0, fecha: '', productoId: 0, cantidad: 1 };
        this.actualizarVista();
        this.cargarOrdenes();
      },
      error: error => this.manejarError(error),
    });
  }

  eliminar(id: number) {
    this.http.delete(`/api/ordenescompra/${id}`).subscribe({
      next: () => this.cargarOrdenes(),
      error: error => this.manejarError(error),
    });
  }

  nombreProducto(orden: OrdenCompra): string {
    return orden.producto?.nombre ?? `Producto ${orden.productoId}`;
  }

  private crearOrdenRequest(): OrdenCompra {
    return {
      ordenCompraId: this.nuevaOrden.ordenCompraId,
      fecha: this.nuevaOrden.fecha,
      productoId: this.nuevaOrden.productoId,
      cantidad: this.nuevaOrden.cantidad,
    };
  }

  private manejarError(error: unknown) {
    console.error(error);
    this.mensajeError = 'No se pudo completar la operacion.';
    this.cargando = false;
    this.cargandoProductos = false;
    this.guardando = false;
    this.actualizarVista();
  }

  private actualizarVista() {
    this.cdr.detectChanges();
  }
}
