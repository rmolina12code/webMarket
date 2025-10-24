import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Producto } from '../interfaces/Producto';
import { ProductoService } from '../services/producto-service';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CrearProductoModal } from '../modals/crear-producto-modal/crear-producto-modal';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  selector: 'app-administrador',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, CurrencyPipe, DatePipe, MatProgressBar],
  templateUrl: './administrador.html',
  styleUrl: './administrador.scss'
})
export class Administrador {
  displayedColumns: string[] = ['productoId', 'nombre', 'descripcion', 'categoria', 'precio', 'cantidadDisponible', 'createdAt'];
  productos: Producto[] = [];
  dataSource = new MatTableDataSource<Producto>([]);
  loading: boolean = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  modalVisible = false;

  constructor(private readonly productoService: ProductoService, private dialog: MatDialog, private readonly cdr: ChangeDetectorRef) {}

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit() {
    this.obtenerProductos();
  }

  public obtenerProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (response: Producto[]) => {
        this.productos = response;
        this.dataSource.data = response;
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

  abrirModalNuevoProducto(): void {
    const dialogRef = this.dialog.open(CrearProductoModal, {
      width: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      console.log('Modal cerrado con resultado:', resultado);
      this.obtenerProductos();
    });
  }

}

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}
