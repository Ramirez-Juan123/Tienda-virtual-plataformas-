import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonInput,
  IonCard,
  IonCardContent,
  IonSpinner,
  IonText,
  IonBackButton,
  IonButtons,
} from '@ionic/angular/standalone';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonInput,
    IonCard,
    IonCardContent,
    IonSpinner,
    IonText,
    IonBackButton,
    IonButtons,
  ],
})
export class RegisterPage {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  name: string = '';
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onRegister() {
    this.errorMessage = '';

    if (!this.email || !this.password || !this.confirmPassword || !this.name) {
      this.errorMessage = 'Por favor, completa todos los campos';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    this.loading = true;

    try {
      const result = await this.authService.register(this.email, this.password, this.name);
      if (result) {
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Este email ya está registrado';
      }
    } catch (error) {
      this.errorMessage = 'Error al registrarse. Intenta nuevamente.';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  onLoginClick() {
    this.router.navigate(['/login']);
  }
}
