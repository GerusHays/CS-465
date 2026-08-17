import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data';
import { AuthenticationService } from '../../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: false,
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips: Trip[] = [];
  errorMessage = '';
  loading = true;

  constructor(
    private readonly tripDataService: TripDataService,
    private readonly authenticationService: AuthenticationService,
    private readonly changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  loadTrips(): void {
    this.loading = true;
    this.errorMessage = '';

    this.tripDataService.getTrips().subscribe({
      next: (trips: Trip[]) => {
        console.log('Trips received:', trips);

        this.trips = trips;
        this.loading = false;

        // Forces Angular to refresh the component after the API response.
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Unable to retrieve trips:', error);

        this.errorMessage =
          'Unable to retrieve trips. Confirm the Express API and MongoDB are running.';

        this.loading = false;
        this.changeDetector.detectChanges();
      }
    });
  }

  deleteTrip(code: string): void {
    const confirmed = window.confirm(`Delete trip ${code}?`);

    if (!confirmed) {
      return;
    }

    this.tripDataService.deleteTrip(code).subscribe({
      next: () => {
        this.loadTrips();
      },
      error: (error) => {
        console.error('Unable to delete trip:', error);
        this.errorMessage = 'Unable to delete the selected trip.';
        this.changeDetector.detectChanges();
      }
    });
  }
}
