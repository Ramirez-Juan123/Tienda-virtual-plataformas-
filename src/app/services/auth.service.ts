import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface User {
  id: string;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  // Base de datos simulada de usuarios
  private mockUsers: { email: string; password: string; id: string; name: string }[] = [
    {
      email: 'usuario@example.com',
      password: 'password123',
      id: '1',
      name: 'Usuario Demo',
    },
    {
      email: 'admin@example.com',
      password: 'admin123',
      id: '2',
      name: 'Administrador',
    },
  ];

  constructor() {
    this.checkAuthStatus();
  }

  /**
   * Inicia sesión con email y contraseña
   */
  async login(email: string, password: string): Promise<boolean> {
    return new Promise((resolve) => {
      // Simulamos un retraso de red
      setTimeout(() => {
        const user = this.mockUsers.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          const currentUser: User = {
            id: user.id,
            email: user.email,
            name: user.name,
          };
          this.currentUserSubject.next(currentUser);
          this.isAuthenticatedSubject.next(true);

          // Guardamos en localStorage
          localStorage.setItem('currentUser', JSON.stringify(currentUser));
          localStorage.setItem('isAuthenticated', 'true');

          resolve(true);
        } else {
          resolve(false);
        }
      }, 500);
    });
  }

  /**
   * Registra un nuevo usuario
   */
  async register(
    email: string,
    password: string,
    name: string
  ): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Verificamos si el email ya existe
        const exists = this.mockUsers.some((u) => u.email === email);

        if (!exists) {
          const newUser = {
            email,
            password,
            id: Math.random().toString(36).substr(2, 9),
            name,
          };
          this.mockUsers.push(newUser);

          // Auto-login después del registro
          this.currentUserSubject.next({
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
          });
          this.isAuthenticatedSubject.next(true);

          localStorage.setItem(
            'currentUser',
            JSON.stringify({
              id: newUser.id,
              email: newUser.email,
              name: newUser.name,
            })
          );
          localStorage.setItem('isAuthenticated', 'true');

          resolve(true);
        } else {
          resolve(false);
        }
      }, 500);
    });
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isAuthenticated');
  }

  /**
   * Obtiene el usuario actual
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Verifica el estado de autenticación
   */
  private checkAuthStatus(): void {
    const isAuth = localStorage.getItem('isAuthenticated') === 'true';
    const userStr = localStorage.getItem('currentUser');

    if (isAuth && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch {
        this.logout();
      }
    }
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}
