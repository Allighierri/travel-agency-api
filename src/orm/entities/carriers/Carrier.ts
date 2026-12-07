import { Check, Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { TourDeparture } from '../tourDepartures/TourDeparture';

export const CARRIER_STATUSES = ['active', 'not active'] as const;
export type CarrierStatus = typeof CARRIER_STATUSES[number];

@Entity('carriers')
@Check('CHK_carriers_phone', `"phone" ~ '^[0-9]+$'`)
@Check('CHK_carriers_status', `"status" IN ('active', 'not active')`)
export class Carrier {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 50 })
  transportType: string;

  @Column({ length: 15 })
  phone: string;

  @Column({ length: 254 })
  email: string;

  @Column('text', { default: 'active' })
  status: CarrierStatus;

  @Column('text', { default: '' })
  notes: string;

  @OneToMany(() => TourDeparture, (departure) => departure.carrier)
  departures: TourDeparture[];
}
