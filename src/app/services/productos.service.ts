import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Teléfono Móvil', precio: 299 },
    { id: 2, nombre: 'Audífonos Bluetooth', precio: 89 },
    { id: 3, nombre: 'Reloj Inteligente', precio: 150 }
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoById(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }
}