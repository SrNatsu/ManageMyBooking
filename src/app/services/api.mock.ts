import { Injectable } from '@angular/core';
import { Booking, Passenger } from '../models/booking.model';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

const ITEMS: Booking[] = [
  {
    id: 'abc123',
    pnr: 'ABC123',
    flights: [
      {
        flightNumber: 'VY1234',
        origin: 'BCN',
        destination: 'MAD',
        departureDate: new Date('2026-05-10T08:00:00'),
        arrivalDate: new Date('2026-05-10T09:05:00'),
        price: 89.99,
      },
    ],
    passengers: [
      {
        id: 'p1',
        firstName: 'Ana',
        lastName: 'García',
        email: 'ana.garcia@email.com',
        dateOfBirth: new Date('1990-03-15'),
        documentType: 'dni',
        documentNumber: '12345678A',
      },
    ],
    status: 'confirmed',
    totalPrice: 89.99,
    createdAt: new Date('2026-04-01'),
  },
  {
    id: 'def456',
    pnr: 'DEF456',
    flights: [
      {
        flightNumber: 'VY5678',
        origin: 'MAD',
        destination: 'PMI',
        departureDate: new Date('2026-06-20T14:30:00'),
        arrivalDate: new Date('2026-06-20T16:00:00'),
        price: 145.5,
      },
    ],
    passengers: [
      {
        id: 'p2',
        firstName: 'Carlos',
        lastName: 'Martínez',
        email: 'carlos.m@email.com',
        dateOfBirth: new Date('1985-07-22'),
        documentType: 'passport',
        documentNumber: 'AAB123456',
      },
      {
        id: 'p3',
        firstName: 'Laura',
        lastName: 'Martínez',
        email: 'laura.m@email.com',
        dateOfBirth: new Date('2015-01-10'),
        documentType: 'passport',
        documentNumber: 'AAB123457',
      },
    ],
    status: 'pending',
    totalPrice: 291.0,
    createdAt: new Date('2026-04-10'),
  },
];

@Injectable({ providedIn: 'root' })
export class ApiMockService {
  private _items = ITEMS;

  async fetchBooking(pnr: string): Promise<Booking> {
    await delay(500);

    const booking = this._items.find((item) => item.pnr === pnr);

    if (!booking) {
      throw new Error('Booking not found');
    }

    return booking;
  }

  async fetchPassengers(bookingPnr: string): Promise<Passenger[]> {
    await delay(300);

    const booking = await this.fetchBooking(bookingPnr);

    const passengers = booking.passengers;

    if (!passengers || passengers.length === 0) {
      throw new Error('Passengers not found');
    }

    return passengers;
  }

  async getCompleteBookingData(pnr: string): Promise<[Booking, Passenger[]]> {
    try {
      const booking = await this.fetchBooking(pnr);
      const passengers = await this.fetchPassengers(pnr);

      return [booking, passengers];
    } catch (error) {
      throw new Error('Error while fetching complete booking data');
    }
  }

  fetchMultipleBookings(pnrs: string[]): Promise<Booking[]> {
    return Promise.all(pnrs.map((pnr) => this.fetchBooking(pnr)));
  }
}
