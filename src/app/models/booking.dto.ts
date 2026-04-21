import { Booking } from './booking.model';

export type CreateBookingDto = Omit<Booking, 'id' | 'code' | 'createdAt'>;
