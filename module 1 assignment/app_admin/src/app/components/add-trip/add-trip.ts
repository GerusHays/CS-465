import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: false,
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  errorMessage = '';
  submitting = false;

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private readonly tripDataService: TripDataService,
    private readonly router: Router
  ) {}

  addTrip(): void {
    this.submitting = true;
    this.errorMessage = '';

    this.tripDataService.addTrip(this.trip).subscribe({
      next: () => this.router.navigate(['/trips']),
      error: (error) => {
        console.error('Unable to add trip:', error);
        this.errorMessage = 'Unable to add the trip. Confirm the code is unique and all fields are valid.';
        this.submitting = false;
      }
    });
  }
}
