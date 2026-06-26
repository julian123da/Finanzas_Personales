import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _currentUser = signal<User | null>(null);
  currentUser = this._currentUser.asReadonly();

  login(email: string, password: string): boolean {
    if (email === 'admin@financeflow.com' && password === '1234') {
      const user: User = {
        id: '1',
        name: 'Julian Acevedo',
        email,
        token: 'fake-jwt-token-xyz'
      };
      this._currentUser.set(user);
      localStorage.setItem('ff_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    this._currentUser.set(null);
    localStorage.removeItem('ff_user');
  }

  restoreSession(): void {
    const stored = localStorage.getItem('ff_user');
    if (stored) {
      this._currentUser.set(JSON.parse(stored));
    }
  }

  isLoggedIn(): boolean {
    return this._currentUser() !== null;
  }
}

