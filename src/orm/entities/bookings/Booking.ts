import { Check, Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { numericTransformer } from '../../transformers/numericTransformer';
import { Client } from '../clients/Client';
import { TourDeparture } from '../tourDepartures/TourDeparture';
import { Tourist } from '../tourists/Tourist';
import { User } from '../users/User';

export const BOOKING_STATUSES = [
  'new',
  'pending',
  'confirmed',
  'paid',
  'partially_paid',
  'cancelled',
  'completed',
] as const;
export type BookingStatus = typeof BOOKING_STATUSES[number];

@Entity('bookings')
@Check('CHK_bookings_total_price', `"total_price" > 0`)
@Check('CHK_bookings_paid_amount', `"paid_amount" >= 0`)
@Check(
  'CHK_bookings_status',
  `"status" IN ('new', 'pending', 'confirmed', 'paid', 'partially_paid', 'cancelled', 'completed')`,
)
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  clientId: number;

  @ManyToOne(() => Client, (client) => client.bookings, { nullable: false })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column()
  tourDepartureId: number;

  @ManyToOne(() => TourDeparture, (departure) => departure.bookings, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tour_departure_id' })
  tourDeparture: TourDeparture;

  // In the course schema this is employees(id); here employees are the boilerplate's users.
  @Column()
  managerId: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'manager_id' })
  manager: User;

  @Column('timestamp', { default: () => 'now()' })
  bookingDate: Date;

  @Column('numeric', { precision: 12, scale: 2, transformer: numericTransformer })
  totalPrice: number;

  @Column('numeric', { precision: 12, scale: 2, default: 0, transformer: numericTransformer })
  paidAmount: number;

  @Column('text', { default: '' })
  notes: string;

  @Column('text', { default: 'new' })
  status: BookingStatus;

  @ManyToMany(() => Tourist, (tourist) => tourist.bookings)
  @JoinTable({
    name: 'booking_tourists',
    joinColumn: { name: 'booking_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tourist_id', referencedColumnName: 'id' },
  })
  tourists: Tourist[];
}
