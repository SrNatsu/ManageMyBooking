import { Booking } from '../models/booking.model';

export function getConfirmedBookings(bookings: Booking[]): Booking[] {
  return bookings.filter((booking) => booking.status === 'confirmed');
}

export function calculateTotalRevenue(bookings: Booking[]): number {
  return bookings.reduce((acc, value) => acc + value.totalPrice, 0);
}

export function getPassengerEmails(booking: Booking): string[] {
  return booking.passengers.map((passenger) => passenger.email);
}
