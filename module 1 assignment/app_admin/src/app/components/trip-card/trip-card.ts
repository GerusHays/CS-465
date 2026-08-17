import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Trip } from '../../models/trip';
import { AuthenticationService } from '../../services/authentication';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  constructor(private readonly authenticationService: AuthenticationService) {}

  @Input({ required: true }) trip!: Trip;
  @Output() deleteRequested = new EventEmitter<string>();

  isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  requestDelete(): void {
    this.deleteRequested.emit(this.trip.code);
  }
}
