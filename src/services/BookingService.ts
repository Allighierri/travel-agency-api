import { DeepPartial } from 'typeorm';

import { BookingRequestDTO } from 'dto/BookingRequestDTO';
import { Booking } from 'orm/entities/bookings/Booking';
import { Tourist } from 'orm/entities/tourists/Tourist';

import { CrudService } from './CrudService';

export class BookingService extends CrudService<Booking, BookingRequestDTO> {
  constructor() {
    super(Booking, 'Booking', [
      'client',
      'tourDeparture',
      'tourDeparture.tour',
      'tourDeparture.carrier',
      'manager',
      'tourists',
    ]);
  }

  // touristIds -> many-to-many relation; TypeORM rewrites the booking_tourists rows on save
  protected toEntity(dto: Partial<BookingRequestDTO>): DeepPartial<Booking> {
    const { touristIds, bookingDate, ...rest } = dto;
    const entity: DeepPartial<Booking> = { ...rest };
    if (bookingDate) entity.bookingDate = new Date(bookingDate);
    if (touristIds) entity.tourists = touristIds.map((id) => ({ id } as Tourist));
    return entity;
  }
}
