import { BookingStatus } from 'orm/entities/bookings/Booking';
import { Client } from 'orm/entities/clients/Client';

export class ClientResponseDTO {
  id: number;
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
  bookings: { id: number; bookingDate: Date; status: BookingStatus; totalPrice: number }[];

  constructor(client: Client) {
    this.id = client.id;
    this.fullName = client.fullName;
    this.birthDate = client.birthDate;
    this.phone = client.phone;
    this.email = client.email;
    this.notes = client.notes;
    this.createdAt = client.createdAt;
    this.bookings = (client.bookings ?? []).map(({ id, bookingDate, status, totalPrice }) => ({
      id,
      bookingDate,
      status,
      totalPrice,
    }));
  }
}
