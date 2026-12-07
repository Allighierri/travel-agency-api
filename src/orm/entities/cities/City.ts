import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { Country } from '../countries/Country';
import { Hotel } from '../hotels/Hotel';

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  countryId: number;

  @ManyToOne(() => Country, (country) => country.cities, { nullable: false })
  @JoinColumn({ name: 'country_id' })
  country: Country;

  @Column({ length: 100 })
  name: string;

  @OneToMany(() => Hotel, (hotel) => hotel.city)
  hotels: Hotel[];
}
