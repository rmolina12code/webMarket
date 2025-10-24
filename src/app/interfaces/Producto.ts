export interface Producto {
    productoId: number;
    nombre: string;
    descripcion: string;
    categoria: string;
    precio: number;
    cantidadDisponible: number;
    imgbase64: string;
    createdAt: Date;
}