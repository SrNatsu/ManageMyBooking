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

export function findMostExpensiveBooking(bookings: Booking[]): Booking | undefined {
  if (bookings.length === 0) {
    return undefined;
  }

  return bookings.reduce((max, booking) => (booking.totalPrice > max.totalPrice ? booking : max));
}
