import { BookingStatus } from 'orm/entities/bookings/Booking';

// Body of POST /v1/bookings; PATCH accepts any subset of the fields.
export interface BookingRequestDTO {
  clientId: number;
  tourDepartureId: number;
  // defaults to the logged-in user
  managerId?: number;
  // defaults to now
  bookingDate?: string;
  totalPrice: number;
  paidAmount?: number;
  notes?: string;
  status?: BookingStatus;
  // replaces the whole list of tourists of the booking
  touristIds?: number[];
}
