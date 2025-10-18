import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar',
  imports: [FormsModule],
  templateUrl: './agregar.html',
  styleUrl: './agregar.css'
})
export class Agregar {
  //Estado local para el input
  nombreProducto = signal('');

  //Emisor de evento para comunicación con el componente padre
  @Output() productoAgregado = new EventEmitter<string>();

  agregarProducto() {
    const nombre = this.nombreProducto().trim();
    if (nombre) {
      //Emitir el producto agregado al componente padre
      this.productoAgregado.emit(nombre);
      //Limpiar el input después de agregar
      this.nombreProducto.set('');
    } 
  }
}
