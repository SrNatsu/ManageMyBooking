import { Booking } from '../models/booking.model';

export function getConfirmedBookings(bookings: Booking[]): Booking[] {
  return bookings.filter((booking) => booking.status === 'confirmed');
}
