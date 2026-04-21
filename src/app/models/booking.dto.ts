import { Booking, Passenger } from './booking.model';

export type CreateBookingDto = Omit<Booking, 'id' | 'code' | 'createdAt'>;

export type UpdateBookingDto = Partial<Pick<Booking, 'status' | 'passengers'>>;

export type BookingSummary = Pick<Booking, 'pnr' | 'status' | 'totalPrice'>;

export type PassengerContact = Pick<Passenger, 'firstName' | 'lastName' | 'email'>;
