import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Inicio } from './inicio/inicio';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'inicio',
    component: Inicio,
    children: [
      { path: '', loadComponent: () => import('./inicio/inicio-productos/inicio-productos').then(m => m.InicioProductos) },
      { path: 'producto1', loadComponent: () => import('./inicio/producto1/producto1').then(m => m.Producto1) },
      { path: 'admin', loadComponent: () => import('./administrador/administrador').then(m => m.Administrador) },
      // Puedes agregar más rutas hijas aquí, por ejemplo:
      // { path: 'carrito', loadComponent: ... },
      // { path: 'perfil', loadComponent: ... },
    ]
  },
  //{ path: 'admin', component: Administrador },
  { path: '**', redirectTo: '/inicio' } // redirección por defecto
];