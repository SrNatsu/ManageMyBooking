export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'checked-in';

export type DocumentType = 'passpoer' | 'dni' | 'nie';

export interface Flight {
  flightNumber: number;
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
  documentNumber: number;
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
