import { Check, Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

import { Booking } from '../bookings/Booking';

export const GENDERS = ['Male', 'Female', 'Other'] as const;
export type Gender = typeof GENDERS[number];

@Entity('tourists')
@Check('CHK_tourists_gender', `"gender" IN ('Male', 'Female', 'Other')`)
export class Tourist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  fullName: string;

  @Column('date')
  birthDate: string;

  @Column({ length: 10 })
  gender: Gender;

  @Column({ length: 10, unique: true, nullable: true })
  passportData: string | null;

  @Column({ length: 100 })
  citizenship: string;

  @Column('text', { default: '' })
  notes: string;

  @ManyToMany(() => Booking, (booking) => booking.tourists)
  bookings: Booking[];
}
