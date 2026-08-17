import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { TripListing } from './components/trip-listing/trip-listing';
import { TripCard } from './components/trip-card/trip-card';
import { AddTrip } from './components/add-trip/add-trip';
import { EditTrip } from './components/edit-trip/edit-trip';
import { Login } from './components/login/login';
import { jwtInterceptor } from './utils/jwt-interceptor';

@NgModule({
  declarations: [
    App,
    TripListing,
    TripCard,
    AddTrip,
    EditTrip,
    Login
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  
  ],
  providers: [provideHttpClient(withInterceptors([jwtInterceptor]))],
  bootstrap: [App]
})
export class AppModule {}
