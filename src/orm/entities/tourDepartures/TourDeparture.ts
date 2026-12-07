import { Check, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { numericTransformer } from '../../transformers/numericTransformer';
import { Booking } from '../bookings/Booking';
import { Carrier } from '../carriers/Carrier';
import { Tour } from '../tours/Tour';

@Entity('tour_departures')
@Check('CHK_tour_departures_dates', `"return_date" > "departure_date"`)
@Check('CHK_tour_departures_price', `"price" > 0`)
export class TourDeparture {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tourId: number;

  @ManyToOne(() => Tour, (tour) => tour.departures, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tour_id' })
  tour: Tour;

  @Column('date')
  departureDate: string;

  @Column('date')
  returnDate: string;

  @Column('numeric', { precision: 12, scale: 2, transformer: numericTransformer })
  price: number;

  @Column()
  carrierId: number;

  @ManyToOne(() => Carrier, (carrier) => carrier.departures, { nullable: false })
  @JoinColumn({ name: 'carrier_id' })
  carrier: Carrier;

  @OneToMany(() => Booking, (booking) => booking.tourDeparture)
  bookings: Booking[];
}
