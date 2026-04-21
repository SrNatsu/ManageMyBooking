export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'checked-in';

export type DocumentType = 'passport' | 'dni' | 'nie';

export interface Flight {
  flightNumber: string;
  origin: string;
  destination: string;
  departureDate: Date;
  arrivalDate: Date;
  price: number;
}

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: Date;
  documentType: DocumentType;
  documentNumber: string;
}

export interface Booking {
  id: string;
  pnr: string;
  flights: Flight[];
  passengers: Passenger[];
  status: BookingStatus;
  totalPrice: number;
  createdAt: Date;
}
