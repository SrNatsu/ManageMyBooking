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
  documentType: string;
  documentNumber: number;
}

export interface Booking {
  id: string;
  pnr: string;
  flights: Flight[];
  passengers: Passenger[];
  status: string;
  totalPrice: number;
  createdAt: Date;
}
