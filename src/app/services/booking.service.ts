import { Injectable } from '@angular/core';
import { Booking } from '../models/booking.model';
import { Observable } from 'rxjs';

export interface IBookingService {
  getAll(): Observable<Booking[] | undefined>;
  getByCode(png: string): Observable<Booking | undefined>;
  create(data: Booking): void;
  cancel(png: string): void;
}

@Injectable({ providedIn: 'root' })
export class BookingService {}
