import { Booking, BookingStatus } from 'orm/entities/bookings/Booking';

import { EmployeeResponseDTO } from './EmployeeResponseDTO';

// The foreign keys (clientId, tourDepartureId, managerId) are not repeated: the records come as nested objects.
// amountDue is not stored in the database: it is calculated from totalPrice and paidAmount.
export class BookingResponseDTO {
  id: number;
  bookingDate: Date;
  status: BookingStatus;
  totalPrice: number;
  paidAmount: number;
  amountDue: number;
  notes: string;
  client: { id: number; fullName: string; phone: string; email: string };
  tourDeparture: {
    id: number;
    departureDate: string;
    returnDate: string;
    tour: { id: number; name: string };
    carrier: { id: number; name: string };
  };
  manager: EmployeeResponseDTO;
  tourists: { id: number; fullName: string }[];

  constructor(booking: Booking) {
    this.id = booking.id;
    this.bookingDate = booking.bookingDate;
    this.status = booking.status;
    this.totalPrice = booking.totalPrice;
    this.paidAmount = booking.paidAmount;
    this.amountDue = Math.max(0, Math.round((booking.totalPrice - booking.paidAmount) * 100) / 100);
    this.notes = booking.notes;
    const { client, tourDeparture } = booking;
    this.client = { id: client.id, fullName: client.fullName, phone: client.phone, email: client.email };
    this.tourDeparture = {
      id: tourDeparture.id,
      departureDate: tourDeparture.departureDate,
      returnDate: tourDeparture.returnDate,
      tour: { id: tourDeparture.tour.id, name: tourDeparture.tour.name },
      carrier: { id: tourDeparture.carrier.id, name: tourDeparture.carrier.name },
    };
    this.manager = new EmployeeResponseDTO(booking.manager);
    this.tourists = (booking.tourists ?? []).map(({ id, fullName }) => ({ id, fullName }));
  }
}
