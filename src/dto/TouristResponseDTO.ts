import { BookingStatus } from 'orm/entities/bookings/Booking';
import { Gender, Tourist } from 'orm/entities/tourists/Tourist';

export class TouristResponseDTO {
  id: number;
  fullName: string;
  birthDate: string;
  gender: Gender;
  passportData: string | null;
  citizenship: string;
  notes: string;
  bookings: { id: number; status: BookingStatus }[];

  constructor(tourist: Tourist) {
    this.id = tourist.id;
    this.fullName = tourist.fullName;
    this.birthDate = tourist.birthDate;
    this.gender = tourist.gender;
    this.passportData = tourist.passportData;
    this.citizenship = tourist.citizenship;
    this.notes = tourist.notes;
    this.bookings = (tourist.bookings ?? []).map(({ id, status }) => ({ id, status }));
  }
}
