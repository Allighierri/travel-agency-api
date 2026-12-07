import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { City } from '../cities/City';

@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 60, unique: true })
  name: string;

  @OneToMany(() => City, (city) => city.country)
  cities: City[];
}
