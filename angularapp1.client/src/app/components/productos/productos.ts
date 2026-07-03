import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

interface Proveedor {
  proveedorId: number;
  nombre: string;
}

interface Producto {
  productoId: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  proveedorId: number;
  proveedor?: Proveedor;
}

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  productos: Producto[] = [];
  proveedores: Proveedor[] = [];
  mensajeError = '';
  cargando = false;
  cargandoProveedores = false;
  guardando = false;

  nuevoProducto: Producto = {
    productoId: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0,
    proveedorId: 0
  };

  editando = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarProductos();
    this.cargarProveedores();
  }

  cargarProductos() {
    this.cargando = true;
    this.actualizarVista();

    this.http.get<Producto[]>('/api/productos').subscribe({
      next: data => {
        this.productos = data;
        this.mensajeError = '';
        this.cargando = false;
        this.actualizarVista();
      },
      error: error => this.manejarError(error),
    });
  }

  cargarProveedores() {
    this.cargandoProveedores = true;
    this.actualizarVista();

    this.http.get<Proveedor[]>('/api/proveedores').subscribe({
      next: data => {
        this.proveedores = data;
        this.mensajeError = '';
        this.cargandoProveedores = false;
        this.actualizarVista();
      },
      error: error => this.manejarError(error),
    });
  }

  guardar() {
    if (this.nuevoProducto.proveedorId === 0) {
      this.mensajeError = 'Seleccione un proveedor.';
      this.actualizarVista();
      return;
    }

    this.guardando = true;
    this.actualizarVista();

    if (this.editando) {
      this.http.put(`/api/productos/${this.nuevoProducto.productoId}`, this.crearProductoRequest()).subscribe({
        next: () => this.finalizarGuardado(),
        error: error => this.manejarError(error),
      });
    } else {
      this.http.post<Producto>('/api/productos', this.crearProductoRequest()).subscribe({
        next: () => this.finalizarGuardado(),
        error: error => this.manejarError(error),
      });
    }
  }

  editar(producto: Producto) {
    this.nuevoProducto = {
      productoId: producto.productoId,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      proveedorId: producto.proveedorId,
    };
    this.editando = true;
    this.mensajeError = '';
  }

  eliminar(id: number) {
    this.http.delete(`/api/productos/${id}`).subscribe({
      next: () => this.cargarProductos(),
      error: error => this.manejarError(error),
    });
  }

  cancelar() {
    this.nuevoProducto = { productoId: 0, nombre: '', descripcion: '', precio: 0, stock: 0, proveedorId: 0 };
    this.editando = false;
  }

  nombreProveedor(producto: Producto): string {
    return producto.proveedor?.nombre ?? `Proveedor ${producto.proveedorId}`;
  }

  private finalizarGuardado() {
    this.guardando = false;
    this.cancelar();
    this.actualizarVista();
    this.cargarProductos();
  }

  private crearProductoRequest(): Producto {
    return {
      productoId: this.nuevoProducto.productoId,
      nombre: this.nuevoProducto.nombre,
      descripcion: this.nuevoProducto.descripcion,
      precio: this.nuevoProducto.precio,
      stock: this.nuevoProducto.stock,
      proveedorId: this.nuevoProducto.proveedorId,
    };
  }

  private manejarError(error: unknown) {
    console.error(error);
    this.mensajeError = 'No se pudo completar la operacion.';
    this.cargando = false;
    this.cargandoProveedores = false;
    this.guardando = false;
    this.actualizarVista();
  }

  private actualizarVista() {
    this.cdr.detectChanges();
  }
}
