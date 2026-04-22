import { Booking, BookingStatus } from '../models/booking.model';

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

export function groupBookingsByStatus(bookings: Booking[]): Record<BookingStatus, Booking[]> {
  const confirmedBookings = bookings.filter((booking) => booking.status === 'confirmed');
  const cancelledBookings = bookings.filter((booking) => booking.status === 'cancelled');
  const checkedInBookings = bookings.filter((booking) => booking.status === 'checked-in');
  const pendingBookings = bookings.filter((booking) => booking.status === 'pending');

  return {
    confirmed: confirmedBookings,
    cancelled: cancelledBookings,
    'checked-in': checkedInBookings,
    pending: pendingBookings,
  };
}

export function hasMinorPassengers(booking: Booking): boolean {
  return booking.passengers.some((passenger) => {
    const birthdate = passenger.dateOfBirth;
    const timeDiff = Math.abs(Date.now() - birthdate.getTime());
    const age = Math.floor(timeDiff / (1000 * 3600 * 24) / 365);
    return age < 18;
  });
}
