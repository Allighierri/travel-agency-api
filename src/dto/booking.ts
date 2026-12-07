import { BOOKING_STATUSES, BookingStatus } from 'orm/entities/bookings/Booking';

import { DtoSchema } from './validation';

export interface BookingDto {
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

export const bookingDto: DtoSchema<BookingDto> = {
  fields: {
    clientId: { type: 'id', required: true },
    tourDepartureId: { type: 'id', required: true },
    managerId: { type: 'id' },
    bookingDate: { type: 'datetime' },
    totalPrice: { type: 'money', required: true, positive: true },
    paidAmount: { type: 'money' },
    notes: { type: 'string', maxLength: 5000, allowEmpty: true },
    status: { type: 'enum', values: BOOKING_STATUSES },
    touristIds: { type: 'idArray' },
  },
};
