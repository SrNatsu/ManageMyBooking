import { Booking } from './booking.model';

export type CreateBookingDto = Omit<Booking, 'id' | 'code' | 'createdAt'>;

export type UpdateBookingDto = Partial<Pick<Booking, 'status' | 'passengers'>>;
