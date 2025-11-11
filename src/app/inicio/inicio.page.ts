import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
})
export class InicioPage {
  mode: 'login' | 'register' = 'login';
  // login
  email = '';
  password = '';
  // register
  nombre = '';
  emailR = '';
  direccion = '';
  passwordR = '';
  // mensaje simple de feedback
  message = '';

  constructor(private router: Router) {}

  onLogin() {
    // validación mínima improvisada
    if (!this.email || !this.password) {
      this.message = 'Completa email y contraseña';
      return;
    }
    this.message = '';
    // navegar al menu
    this.router.navigate(['/menu']);
  }

  onRegister() {
    if (!this.nombre || !this.emailR || !this.direccion || !this.passwordR) {
      this.message = 'Completa todos los campos de registro';
      return;
    }
    this.message = 'Cuenta creada (simulada). Inicia sesión.';
    this.mode = 'login';
  }

  onForgot() {
    this.message = 'Funcionalidad de recuperación simulada.';
  }
}
