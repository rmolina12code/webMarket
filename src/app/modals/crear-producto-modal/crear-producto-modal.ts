import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProductoService } from '../../services/producto-service';
import { Producto } from '../../interfaces/Producto';

@Component({
  selector: 'app-crear-producto-modal',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatIcon, MatButtonModule, ReactiveFormsModule],
  templateUrl: './crear-producto-modal.html',
  styleUrl: './crear-producto-modal.scss'
})
export class CrearProductoModal {

  productoForm: FormGroup;
  selectedFile: File | null = null;
  base64Image: string | null = null;
  foods = [
    {value: 'steak-0', viewValue: 'Steak'},
    {value: 'pizza-1', viewValue: 'Pizza'},
    {value: 'tacos-2', viewValue: 'Tacos'},
  ];

  constructor(private dialogRef: MatDialogRef<CrearProductoModal>, private readonly productoService: ProductoService, private fb: FormBuilder) {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: [''],
      categoria: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  public validarNumerico(event: KeyboardEvent) {
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
    if (allowedKeys.includes(event.key)) return;

    // Solo permitir números
    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  public onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        this.base64Image = base64String;
      };
      reader.readAsDataURL(file); // Convierte a base64
    }
  }

  public crearProducto(): void {
    let producto: Producto = {
      productoId: 123,
      nombre: this.productoForm.get('nombre')?.value,
      descripcion: this.productoForm.get('descripcion')?.value,
      categoria: this.productoForm.get('categoria')?.value,
      precio: this.productoForm.get('precio')?.value,
      cantidadDisponible: this.productoForm.get('stock')?.value,
      imgbase64: this.base64Image || '',
      createdAt: new Date()
    };
    this.productoService.crearProducto(producto).subscribe({
      next: (response) => {
        console.log('Producto creado:', response);
        this.cerrarModal();
      },
      error: (error) => {
        console.error('Error al crear el producto:', error);
      }
    });
  }

  public cerrarModal(): void {
    this.dialogRef.close();
  }


}
