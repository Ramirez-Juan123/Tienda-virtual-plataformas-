import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { cube, cart, person, heart, receipt, settings, logOut } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
})
export class HomePage implements OnInit {
  userName: string = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    addIcons({ cube, cart, person, heart, receipt, settings, logOut });
  }

  ngOnInit() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.userName = currentUser.name;
    }
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
