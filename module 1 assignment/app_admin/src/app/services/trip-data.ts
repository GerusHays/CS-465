import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private readonly apiBaseUrl = 'http://localhost:3000/api';

  constructor(private readonly http: HttpClient) {}

  // Authentication endpoints return a JWT that is saved by AuthenticationService.
  login(user: User, password: string): Observable<AuthResponse> {
    return this.handleAuthApiCall('login', user, password);
  }

  register(user: User, password: string): Observable<AuthResponse> {
    return this.handleAuthApiCall('register', user, password);
  }

  private handleAuthApiCall(
    endpoint: 'login' | 'register',
    user: User,
    password: string
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBaseUrl}/${endpoint}`, {
      name: user.name,
      email: user.email,
      password
    });
  }

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiBaseUrl}/trips`);
  }

  getTrip(code: string): Observable<Trip | Trip[]> {
    return this.http.get<Trip | Trip[]>(
      `${this.apiBaseUrl}/trips/${encodeURIComponent(code)}`
    );
  }

  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(`${this.apiBaseUrl}/trips`, trip);
  }

  updateTrip(originalCode: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiBaseUrl}/trips/${encodeURIComponent(originalCode)}`,
      trip
    );
  }

  deleteTrip(code: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiBaseUrl}/trips/${encodeURIComponent(code)}`
    );
  }
}
