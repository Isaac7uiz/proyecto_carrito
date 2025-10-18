import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Agregar } from './componentes/agregar/agregar';
import { CommonModule } from '@angular/common';
import { Cart } from './componentes/cart/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Agregar, Cart, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('pro_carrito');

  //Estado central: Array de nombres de productos
  productos = signal<string[]>([]);

  //Estado para controlar la visibilidad del carrito
  mostrarCarrito = signal(true);

  //Mensaje a mostrar cuando se agrega un producto
  mensaje = signal('');

  //METODOS

  //1. Maneja el evento emitido por el compponente Agregar
  agregarProductoAlCarrito(nombreProducto: string) {
    //Actualizar el array de productos de forma inmutable
    this.productos.update(productosActuales => [...productosActuales, nombreProducto]);
    //Mensaje de confirmación
    this.mensaje.set('Producto agregado: ' + nombreProducto);
    //Oculatar el mensaje después de 3 segundos
    setTimeout(() => this.mensaje.set(''), 3000);
  }

  //2. Cambia el estado para mostrar u ocultar el carrito
  toggleCarrito() {
    this.mostrarCarrito.update(value => !value);
  }
}
