import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

type EstadoKey = 'recibido'|'preparando'|'en_reparto'|'listo'|'entregado'|'cancelado';

@Component({
  selector: 'app-estado',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, FormsModule], // <-- FormsModule incluido
  templateUrl: './estado.page.html',
  styleUrls: ['./estado.page.scss'],
})
export class EstadoPage implements OnInit, OnDestroy {
  pedidoId = '';
  pollingHandle: any = null;
  loading = false;
  estado: EstadoKey | '' = '';
  total = 0;
  items: Array<{ producto_nombre: string; cantidad: number; precio_unitario: number }> = [];
  imgSrc = '';

  IMG: Record<string,string> = {
    'recibido': 'assets/img/pedidolocal.png',
    'preparando': 'assets/img/pedidolocal.png',
    'en_reparto': 'assets/img/pedidoreparto.png',
    'listo': 'assets/img/pedidolocal.png',
    'entregado': 'assets/img/pedidoentregado.png'
  };

  constructor(private router: Router, private toast: ToastController) {}

  ngOnInit() {
    const prev = localStorage.getItem('pedido_id') || '';
    if (prev) this.pedidoId = prev;
    this.consultar();
    this.pollingHandle = setInterval(()=> this.consultar(false), 6000);
  }

  ngOnDestroy() {
    if (this.pollingHandle) clearInterval(this.pollingHandle);
  }

  badgeFor(est: string) {
    return ({
      'recibido':'secondary','preparando':'warning','en_reparto':'primary','listo':'tertiary','entregado':'success','cancelado':'danger'
    }[est]) || 'secondary';
  }

  labelFor(est: string) {
    return ({ 'en_reparto':'en reparto' }[est]) || est;
  }

  private async fetchEstadoApi(pid: string) {
    const res = await fetch(`/api/pedidos/${pid}/`, { credentials: 'same-origin', cache: 'no-store' });
    if (!res.ok) throw new Error('http ' + res.status);
    return res.json();
  }

  async consultar(showToastOnError = true) {
    const pid = (this.pedidoId || localStorage.getItem('pedido_id') || '').trim();
    if (!pid) {
      await this.showMsg('warning', 'Ingresa un ID o crea un pedido.');
      this.clearView();
      return;
    }
    this.pedidoId = pid;
    this.loading = true;

    try {
      const d: any = await this.fetchEstadoApi(pid);
      this.estado = d.estado || '';
      this.total = Number(d.total || 0);
      this.items = (d.items || []).map((it: any) => ({
        producto_nombre: it.producto_nombre || it.nombre || 'Item',
        cantidad: Number(it.cantidad || it.cant || 1),
        precio_unitario: Number(it.precio_unitario || it.precio || 0)
      }));
      this.imgSrc = this.IMG[this.estado] || '';
      localStorage.setItem('pedido_id', pid);
    } catch (e) {
      const pedidoIdStored = localStorage.getItem('pedido_id') || '';
      const pedidoTotalStored = localStorage.getItem('pedido_total') || '';
      if (pedidoIdStored && pid === pedidoIdStored) {
        this.estado = 'recibido';
        this.total = Number(pedidoTotalStored || 0);
        const raw = localStorage.getItem('delicias_cart_backup');
        if (raw) {
          try {
            const arr = JSON.parse(raw);
            const map = new Map<number, any>();
            for (const it of arr) {
              const id = Number(it.id);
              const prev = map.get(id);
              if (prev) prev.cantidad += 1;
              else map.set(id, { producto_nombre: it.nombre, cantidad: 1, precio_unitario: Number(it.precio || 0) });
            }
            this.items = Array.from(map.values());
          } catch(_) { this.items = []; }
        } else {
          this.items = [];
        }
        this.imgSrc = this.IMG[this.estado] || '';
      } else {
        this.clearView();
        if (showToastOnError) await this.showMsg('danger', 'No se pudo consultar el pedido (sin API).');
      }
    } finally {
      this.loading = false;
    }
  }

  clearView() {
    this.estado = '';
    this.items = [];
    this.total = 0;
    this.imgSrc = '';
  }

  async showMsg(color: 'success'|'warning'|'danger'|'info'|'secondary', text: string) {
    const t = await this.toast.create({ message: text, duration: 1500, color });
    await t.present();
  }

  volverMenu() {
    this.router.navigate(['/menu']);
  }
}
