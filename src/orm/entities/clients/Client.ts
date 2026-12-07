import { Check, Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { Booking } from '../bookings/Booking';

@Entity('clients')
@Check('CHK_clients_phone', `"phone" ~ '^[0-9]+$'`)
@Check('CHK_clients_created_at', `"created_at" > "birth_date"`)
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  fullName: string;

  @Column('date')
  birthDate: string;

  @Column({ length: 15, unique: true })
  phone: string;

  @Column({ length: 254, unique: true })
  email: string;

  @Column('text', { default: '' })
  notes: string;

  @Column('date', { default: () => 'CURRENT_DATE' })
  createdAt: string;

  @OneToMany(() => Booking, (booking) => booking.client)
  bookings: Booking[];
}
