import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TripListing } from './components/trip-listing/trip-listing';
import { AddTrip } from './components/add-trip/add-trip';
import { EditTrip } from './components/edit-trip/edit-trip';
import { Login } from './components/login/login';

const routes: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'trips', component: TripListing },
  { path: 'login', component: Login },
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip/:tripCode', component: EditTrip },
  { path: '**', redirectTo: 'trips' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
