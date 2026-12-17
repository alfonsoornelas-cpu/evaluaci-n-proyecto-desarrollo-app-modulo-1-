import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { ProductosService, Producto } from '../services/productos.service';

@Component({
  selector: 'ns-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  listaProductos: Producto[] = [];
  mensajePlataforma: string = 'Ejecutando en iOS / Otra plataforma';

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.listaProductos = this.productosService.getProductos();

    // Condicional exclusivo para Android
    if (isAndroid) {
      this.mensajePlataforma = 'Vista personalizada exclusivamente para Android';
    }
  }
}