import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';
import {
  ActivatedRoute,
  Router,
} from '@angular/router';

import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  originalCode = '';
  errorMessage = '';
  loading = true;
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
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly tripDataService: TripDataService,
    private readonly changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.originalCode =
      this.route.snapshot.paramMap.get('tripCode') ?? '';

    if (!this.originalCode) {
      this.errorMessage = 'No trip code was provided.';
      this.loading = false;
      this.changeDetector.detectChanges();
      return;
    }

    this.loadTrip();
  }

  loadTrip(): void {
    this.loading = true;
    this.errorMessage = '';

    this.tripDataService.getTrip(this.originalCode).subscribe({
      next: (response: Trip | Trip[]) => {
        // Supports either a single trip object or an array returned by the API.
        const selectedTrip = Array.isArray(response)
          ? response[0]
          : response;

        if (!selectedTrip) {
          this.errorMessage = 'The selected trip could not be found.';
          this.loading = false;
          this.changeDetector.detectChanges();
          return;
        }

        this.trip = {
          ...selectedTrip,
          start: selectedTrip.start
            ? selectedTrip.start.substring(0, 10)
            : ''
        };

        this.loading = false;

        console.log('Trip loaded for editing:', this.trip);
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Unable to load trip:', error);

        this.errorMessage =
          'Unable to load the selected trip. Confirm the API is running.';

        this.loading = false;
        this.changeDetector.detectChanges();
      }
    });
  }

  updateTrip(): void {
    this.errorMessage = '';
    this.submitting = true;

    this.tripDataService
      .updateTrip(this.originalCode, this.trip)
      .subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/trips']);
        },
        error: (error) => {
          console.error('Unable to update trip:', error);
          this.errorMessage = 'Unable to update the selected trip.';
          this.submitting = false;
          this.changeDetector.detectChanges();
        }
      });
  }
}