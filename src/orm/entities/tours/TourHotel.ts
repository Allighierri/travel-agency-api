import { Check, Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn, Unique } from 'typeorm';

import { Hotel } from '../hotels/Hotel';

import { Tour } from './Tour';

// Many-to-many between tours and hotels with an extra column (visit order), so it is an entity of its own.
@Entity('tour_hotels')
@Unique('UQ_tour_hotels_visit_order', ['tourId', 'visitOrder'])
@Check('CHK_tour_hotels_visit_order', `"visit_order" > 0`)
export class TourHotel {
  @PrimaryColumn()
  tourId: number;

  @Index()
  @PrimaryColumn()
  hotelId: number;

  @ManyToOne(() => Tour, (tour) => tour.tourHotels, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tour_id' })
  tour: Tour;

  @ManyToOne(() => Hotel, (hotel) => hotel.tourHotels)
  @JoinColumn({ name: 'hotel_id' })
  hotel: Hotel;

  @Column('smallint')
  visitOrder: number;
}
