import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: 'menu',
    loadComponent: () => import('./menu/menu.page').then(m => m.MenuPage)
  },
  {
    path: 'carrito',
    loadComponent: () => import('./carrito/carrito.page').then(m => m.CarritoPage)
  },
  {
    path: 'estado',
    loadComponent: () => import('./estado/estado.page').then(m => m.EstadoPage)
  },
  {
    path: 'almuerzos',
    loadComponent: () => import('./almuerzos/almuerzos.page').then(m => m.AlmuerzosPage)
  },
  {
    path: 'postres-bebidas',
    loadComponent: () => import('./postres-bebidas/postres-bebidas.page').then(m => m.PostresBebidasPage)
  },
  {
    path: 'pago',
    loadComponent: () => import('./pago/pago.page').then(m => m.PagoPage)
  }
];
