import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../interfaces/Producto';
import { Url } from '../constants/url';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {

  constructor(private readonly http: HttpClient) { }

  public crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(`${Url.API_URL_BASE}${Url.API_PRODUCTOS}`, producto);
  }

  public obtenerProductos = () : Observable<Producto[]> => {
    return this.http.get<Producto[]>(`${Url.API_URL_BASE}${Url.API_PRODUCTOS}`, {});
  }

}
