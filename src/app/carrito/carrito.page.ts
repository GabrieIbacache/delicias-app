import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

@Component({
  selector: 'app-carrito',
  standalone: true,
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  imports: [CommonModule, IonicModule],
})
export class CarritoPage {

  items: Producto[] = [];

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  // Cargar carrito al entrar
  ionViewWillEnter() {
    const raw = localStorage.getItem('delicias_cart');

    if (raw) {
      const arr: Producto[] = JSON.parse(raw);

      // unificar cantidad de productos iguales
      const agrupado: Producto[] = [];
      arr.forEach(p => {
        const found = agrupado.find(x => x.id === p.id);
        if (found) found.cantidad++;
        else agrupado.push({ ...p, cantidad: 1 });
      });

      this.items = agrupado;
    }
  }

  getTotal(): number {
    return this.items.reduce((total, p) => total + p.precio * p.cantidad, 0);
  }

  saveCart() {
  const plano: Producto[] = [];

  this.items.forEach((p: Producto) => {
    for (let i = 0; i < p.cantidad; i++) {
      plano.push(p);
    }
  });

  localStorage.setItem('delicias_cart', JSON.stringify(plano));
  }


  async removeOne(p: Producto) {
    p.cantidad--;

    if (p.cantidad === 0) {
      this.items = this.items.filter(x => x.id !== p.id);
    }

    this.saveCart();
  }

  async removeAll(p: Producto) {
    this.items = this.items.filter(x => x.id !== p.id);
    this.saveCart();
  }

  // ---- boton para vaciar carrito ---- //
  async clearCartConfirmed() {
    const alert = await this.alertCtrl.create({
      header: 'Vaciar carrito',
      message: '¿Seguro que deseas eliminar todos los productos?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Vaciar',
          handler: () => {
            localStorage.removeItem('delicias_cart');
            this.items = [];
          }
        }
      ]
    });
    await alert.present();
  }

  // ---- ir a pantalla de pago ---- //
  proceedToPago() {
    this.router.navigate(['/pago']);
  }
}
