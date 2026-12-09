import { Injectable, computed, signal } from '@angular/core';

// Credencials simulades 
export const DEMO_USER = 'adrian';
export const DEMO_PASSWORD = 'trading2026';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userState = signal<string | null>(null);

  readonly user = this.userState.asReadonly();
  readonly isLoggedIn = computed(() => this.userState() !== null);

  login(username: string, password: string): boolean {
    if (username.trim() === DEMO_USER && password === DEMO_PASSWORD) {
      this.userState.set(DEMO_USER);
      return true;
    }
    return false;
  }

  logout(): void {
    this.userState.set(null);
  }
}