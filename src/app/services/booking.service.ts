import { Injectable } from '@angular/core';
import { Booking } from '../models/booking.model';
import { Observable } from 'rxjs';

export interface IBookingService {
  getAll(): Observable<Booking[] | undefined>;
  getByCode(png: string): Observable<Booking | undefined>;
  create(data: Booking): void;
  cancel(png: string): void;
}

export abstract class BaseService<T> {
  protected items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  protected generateId(): string {
    throw new Error('');
  }
}

@Injectable({ providedIn: 'root' })
export class BookingService extends BaseService implements IBookingService {
  protected items: Booking[];

  getAll(): Observable<Booking[] | undefined> {
    throw new Error('Method not implemented.');
  }
  getByCode(png: string): Observable<Booking | undefined> {
    throw new Error('Method not implemented.');
  }
  create(data: Booking): void {
    throw new Error('Method not implemented.');
  }
  cancel(png: string): void {
    throw new Error('Method not implemented.');
  }
}
