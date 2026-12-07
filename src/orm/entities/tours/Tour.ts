import { Check, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { numericTransformer } from '../../transformers/numericTransformer';
import { TourDeparture } from '../tourDepartures/TourDeparture';
import { TourOperator } from '../tourOperators/TourOperator';
import { User } from '../users/User';

import { TourHotel } from './TourHotel';

@Entity('tours')
@Check('CHK_tours_duration_days', `"duration_days" > 0`)
@Check('CHK_tours_base_price', `"base_price" > 0`)
export class Tour {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tourOperatorId: number;

  @ManyToOne(() => TourOperator, (operator) => operator.tours, { nullable: false })
  @JoinColumn({ name: 'tour_operator_id' })
  tourOperator: TourOperator;

  // In the course schema this is employees(id); here employees are the boilerplate's users.
  @Column()
  createdById: number;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'created_by_id' })
  createdBy: User;

  @Column({ length: 100 })
  name: string;

  @Column('text')
  description: string;

  @Column('integer')
  durationDays: number;

  @Column('numeric', { precision: 12, scale: 2, transformer: numericTransformer })
  basePrice: number;

  @OneToMany(() => TourHotel, (tourHotel) => tourHotel.tour)
  tourHotels: TourHotel[];

  @OneToMany(() => TourDeparture, (departure) => departure.tour)
  departures: TourDeparture[];
}
