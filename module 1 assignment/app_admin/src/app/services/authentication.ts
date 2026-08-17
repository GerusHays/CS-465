import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';
import { TripDataService } from './trip-data';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private readonly tokenKey = 'travlr-token';

  constructor(private readonly tripDataService: TripDataService) {}

  // Read the token from browser storage when the admin site needs it.
  getToken(): string {
    if (typeof window === 'undefined') {
      return '';
    }

    return window.localStorage.getItem(this.tokenKey) ?? '';
  }

  saveToken(token: string): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(this.tokenKey, token);
    }
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(this.tokenKey);
    }
  }

  // A token counts as logged in only while its expiration time is still valid.
  isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      this.logout();
      return false;
    }
  }

  getCurrentUser(): User | null {
    const token = this.getToken();

    if (!token || !this.isLoggedIn()) {
      return null;
    }

    try {
      const { email, name } = JSON.parse(atob(token.split('.')[1]));
      return { email, name } as User;
    } catch {
      return null;
    }
  }

  login(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, password).pipe(
      tap((response) => this.saveToken(response.token))
    );
  }

  register(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, password).pipe(
      tap((response) => this.saveToken(response.token))
    );
  }
}
