import { Check, Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';

import { Address } from '../common/Address';
import { Tour } from '../tours/Tour';

@Entity('tour_operators')
@Unique('UQ_tour_operators_address', ['address.city', 'address.street', 'address.house'])
@Check('CHK_tour_operators_phone', `"phone" ~ '^[0-9]+$'`)
export class TourOperator {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 15, unique: true })
  phone: string;

  @Column({ length: 254, unique: true })
  email: string;

  @Column(() => Address)
  address: Address;

  @Column('text', { default: '' })
  notes: string;

  @OneToMany(() => Tour, (tour) => tour.tourOperator)
  tours: Tour[];
}
