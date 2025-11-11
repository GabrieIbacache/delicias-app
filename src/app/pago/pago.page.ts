import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface CartRawItem {
  id: number;
  nombre: string;
  precio: number;
  imagen?: string;
  cantidad?: number;
}

@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, FormsModule],
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
})
export class PagoPage implements OnInit {
  items: CartRawItem[] = [];
  total = 0;

  // campos de tarjeta (demo)
  cardNumber = '';
  cardExp = '';
  cardCvv = '';

  processing = false;

  constructor(private toastCtrl: ToastController, private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  ionViewWillEnter() {
    this.loadCart();
  }

  private loadCart() {
    const raw = localStorage.getItem('delicias_cart');
    const arr = raw ? JSON.parse(raw) : [];

    // Consolidar por id -> cantidad
    const map = new Map<number, CartRawItem>();
    for (const it of arr) {
      const id = Number(it.id);
      const prev = map.get(id);
      if (prev) {
        prev.cantidad = (prev.cantidad || 1) + 1;
      } else {
        map.set(id, {
          id,
          nombre: it.nombre,
          precio: Number(it.precio),
          imagen: it.imagen || '',
          cantidad: 1
        });
      }
    }
    this.items = Array.from(map.values());
    this.total = this.items.reduce((s, i) => s + (i.precio * (i.cantidad || 1)), 0);
  }

  formatCardNumberInput(e: any) {
    let v = (e.target.value || '').replace(/\D/g, '').slice(0,16);
    v = v.replace(/(\d{4})(?=\d)/g,'$1 ');
    this.cardNumber = v;
  }

  formatExpInput(e: any) {
    let v = (e.target.value || '').replace(/\D/g, '').slice(0,4);
    if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2);
    this.cardExp = v;
  }

  validCardData(): boolean {
    const num = (this.cardNumber || '').replace(/\s/g,'');
    const exp = (this.cardExp || '').replace(/\s/g,'');
    return !!(this.items.length && num.length >= 12 && exp.length === 5 && (this.cardCvv || '').length >= 3);
  }

  async processPayment() {
    if (!this.validCardData()) {
      const t = await this.toastCtrl.create({ message: 'Datos de tarjeta inválidos o carrito vacío', duration: 1500, color: 'warning' });
      await t.present();
      return;
    }
    this.processing = true;

    // Simulación ligera de "crear pedido" (reemplazar por fetch si conectas backend)
    setTimeout(async () => {
      const pedidoId = 'PED' + Date.now(); // id simulado
      localStorage.setItem('pedido_id', pedidoId);
      localStorage.setItem('pedido_total', String(this.total));
      // limpiar carrito
      localStorage.removeItem('delicias_cart');

      const toast = await this.toastCtrl.create({ message: `Pago OK. Pedido ${pedidoId}`, duration: 1400, color: 'success' });
      await toast.present();

      this.processing = false;
      // redirigir a estado
      this.router.navigate(['/estado']);
    }, 900);
  }

  volverAlCarrito() {
    this.router.navigate(['/carrito']);
  }
}
