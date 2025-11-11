import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-almuerzos',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './almuerzos.page.html',
  styleUrls: ['./almuerzos.page.scss'],
})
export class AlmuerzosPage {
  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Porotos con riendas',
      descripcion: 'Clásico casero con tallarines y zapallo.',
      precio: 4500,
      imagen: 'assets/img/porotosconriendas.png'
    },
    {
      id: 2,
      nombre: 'Pastel de choclo',
      descripcion: 'Dulce de choclo con pino, aceitunas y pollo.',
      precio: 7500,
      imagen: 'assets/img/pasteldechoclo.png'
    },
    {
      id: 3,
      nombre: 'Charquicán con arroz',
      descripcion: 'Guiso tradicional con acompañamiento.',
      precio: 6200,
      imagen: 'assets/img/charquican.png'
    }
  ];

  constructor(private router: Router, private toastCtrl: ToastController) {}

  verDetalle(p: Producto) {
    this.router.navigate(['/detalle'], { queryParams: { id: p.id } });
  }

  async agregarAlCarrito(p: Producto) {
    const raw = localStorage.getItem('delicias_cart');
    const cart: Producto[] = raw ? JSON.parse(raw) : [];
    cart.push({ ...p });
    localStorage.setItem('delicias_cart', JSON.stringify(cart));
    const t = await this.toastCtrl.create({
      message: `${p.nombre} agregado al carrito`,
      duration: 1200,
      color: 'success'
    });
    await t.present();
  }

  volver() {
    this.router.navigate(['/menu']);
  }
}
