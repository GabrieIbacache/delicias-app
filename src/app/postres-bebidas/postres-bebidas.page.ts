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
  selector: 'app-postres-bebidas',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './postres-bebidas.page.html',
  styleUrls: ['./postres-bebidas.page.scss'],
})
export class PostresBebidasPage {

  productos: Producto[] = [
    { id: 7, nombre: 'Sémola con leche', descripcion: 'Clásico postre casero con canela.', precio: 1500, imagen: 'assets/img/semola.png' },
    { id: 8, nombre: 'Arroz con leche', descripcion: 'Suave, dulce y espolvoreado con canela.', precio: 1800, imagen: 'assets/img/arrozconleche.png' },
    { id: 9, nombre: 'Jugo natural', descripcion: 'Fruta fresca exprimida al momento.', precio: 2000, imagen: 'assets/img/jugonatural.png' },
    { id: 10, nombre: 'Bebida', descripcion: 'Lata o botella individual.', precio: 1300, imagen: 'assets/img/bebida.png' }
  ];

  constructor(private router: Router, private toastCtrl: ToastController) {}

  volver() {
    this.router.navigate(['/menu']);
  }

  async agregarAlCarrito(p: Producto) {
    const raw = localStorage.getItem('delicias_cart');
    const cart: Producto[] = raw ? JSON.parse(raw) : [];
    cart.push({ ...p });
    localStorage.setItem('delicias_cart', JSON.stringify(cart));

    const t = await this.toastCtrl.create({
      message: `${p.nombre} agregado`,
      duration: 1100,
      color: 'success'
    });
    await t.present();
  }
}
