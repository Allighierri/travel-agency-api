import { Check, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';

import { City } from '../cities/City';
import { Address } from '../common/Address';
import { TourHotel } from '../tours/TourHotel';

@Entity('hotels')
@Unique('UQ_hotels_address', ['address.city', 'address.street', 'address.house'])
@Check('CHK_hotels_phone', `"phone" ~ '^[0-9]+$'`)
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cityId: number;

  @ManyToOne(() => City, (city) => city.hotels, { nullable: false })
  @JoinColumn({ name: 'city_id' })
  city: City;

  @Column({ length: 100, unique: true })
  name: string;

  @Column(() => Address)
  address: Address;

  @Column('text')
  description: string;

  @Column({ length: 15 })
  phone: string;

  @Column({ length: 254 })
  email: string;

  @OneToMany(() => TourHotel, (tourHotel) => tourHotel.hotel)
  tourHotels: TourHotel[];
}
