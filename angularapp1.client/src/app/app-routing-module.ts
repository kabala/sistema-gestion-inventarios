import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Productos } from './components/productos/productos';
import { Proveedores } from './components/proveedores/proveedores';
import { Ordenes } from './components/ordenes/ordenes';

const routes: Routes = [
  { path: '', redirectTo: '/productos', pathMatch: 'full' },
  { path: 'productos', component: Productos },
  { path: 'proveedores', component: Proveedores },
  { path: 'ordenes', component: Ordenes }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
