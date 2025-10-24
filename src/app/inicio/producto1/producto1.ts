import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ProductoService } from '../../services/producto-service';
import { Producto } from '../../interfaces/Producto';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-producto1',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatProgressBarModule, MatIcon],
  templateUrl: './producto1.html',
  styleUrl: './producto1.scss'
})
export class Producto1 {

  productos: Producto[] = [];
  loading: boolean = true;

  constructor(private readonly productoService: ProductoService, private readonly cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.obtenerProductos();
  }

  public obtenerProductos(): void {
      this.productoService.obtenerProductos().subscribe({
        next: (response: Producto[]) => {
          this.productos = response;
          this.loading = false;
          this.cdr.detectChanges(); 
          console.log('Productos obtenidos:', this.productos);
        },
        error: (error) => {
          this.loading = false;
          this.cdr.detectChanges();
          console.error('Error al obtener los productos:', error);
        }
      });
  }

  onImageError(event: any) {
    event.target.src = './../../assets/sinProducto.png';
  }

}
