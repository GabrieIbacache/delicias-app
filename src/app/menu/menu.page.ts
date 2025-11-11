// src/app/menu/menu.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss']
})
export class MenuPage {
  productos: Producto[] = [
    { id: 1, nombre: 'Porotos con riendas', descripcion: 'Clásico casero con tallarines y zapallo.', precio: 4500, imagen: 'assets/img/porotos_riendas.png' },
    { id: 2, nombre: 'Pastel de choclo', descripcion: 'Dulce de choclo con pino, aceitunas y pollo.', precio: 7500, imagen: 'assets/img/pasteldechoclo.png' },
    { id: 3, nombre: 'Charquicán con arroz', descripcion: 'Guiso tradicional con acompañamiento.', precio: 6200, imagen: 'assets/img/charquican.png' }
  ];

  // estado para animaciones por producto (si lo querés usar)
  animState = new Map<number, 'normal' | 'popped'>();

  constructor(private router: Router, private toastCtrl: ToastController) {
    this.productos.forEach(p => this.animState.set(p.id, 'normal'));
  }

  // devuelve el estado actual para el trigger usado en el template (si aplica)
  getState(p: Producto) {
    return this.animState.get(p.id) ?? 'normal';
  }

  verDetalle(p: Producto) {
    this.router.navigate(['/almuerzos'], { queryParams: { id: p.id } });
  }

  async agregarAlCarrito(p: Producto) {
    const raw = localStorage.getItem('delicias_cart');
    const cart: Producto[] = raw ? JSON.parse(raw) : [];
    cart.push({ ...p });
    localStorage.setItem('delicias_cart', JSON.stringify(cart));

    // micro-feedback animState (no rompe si no usás animaciones)
    this.animState.set(p.id, 'popped');
    setTimeout(() => this.animState.set(p.id, 'normal'), 350);

    const t = await this.toastCtrl.create({ message: `${p.nombre} agregado`, duration: 1000, color: 'success' });
    await t.present();
  }

  // método wrapper por compatibilidad con templates antiguos
  agregar(p: Producto) {
    this.agregarAlCarrito(p);
  }

  verCarrito() {
    this.router.navigate(['/carrito']);
  }
}
