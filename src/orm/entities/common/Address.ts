import { Column } from 'typeorm';

// The ADDRESS composite type from the course schema, stored as address_city, address_street, address_house.
export class Address {
  @Column({ length: 100 })
  city: string;

  @Column({ length: 100 })
  street: string;

  @Column('smallint')
  house: number;
}
