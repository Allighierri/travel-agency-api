import { EntityManager, getManager } from 'typeorm';

import { TourHotelRequestDTO, TourRequestDTO } from 'dto/TourRequestDTO';
import { Tour } from 'orm/entities/tours/Tour';
import { TourHotel } from 'orm/entities/tours/TourHotel';

import { CrudService } from './CrudService';

export type CreateTourData = TourRequestDTO & { createdById: number };

export class TourService extends CrudService<Tour, CreateTourData> {
  constructor() {
    super(Tour, 'Tour');
  }

  // Tour with its operator, author, departures and hotels (with city and country) in visit order.
  private query() {
    return this.repository
      .createQueryBuilder('tour')
      .leftJoinAndSelect('tour.tourOperator', 'tourOperator')
      .leftJoinAndSelect('tour.createdBy', 'createdBy')
      .leftJoinAndSelect('tour.tourHotels', 'tourHotel')
      .leftJoinAndSelect('tourHotel.hotel', 'hotel')
      .leftJoinAndSelect('hotel.city', 'city')
      .leftJoinAndSelect('city.country', 'country')
      .leftJoinAndSelect('tour.departures', 'departure')
      .orderBy('tour.id', 'ASC')
      .addOrderBy('tourHotel.visitOrder', 'ASC')
      .addOrderBy('departure.departureDate', 'ASC');
  }

  findAll() {
    return this.query().getMany();
  }

  protected load(id: number) {
    return this.query().where('tour.id = :id', { id }).getOne();
  }

  // The tour and its hotels are saved in one transaction.
  async create(dto: CreateTourData) {
    const { hotels, ...data } = dto;
    const id = await getManager().transaction(async (manager) => {
      const tour = await manager.save(manager.create(Tour, data));
      if (hotels) await this.replaceHotels(manager, tour.id, hotels);
      return tour.id;
    });
    return this.findOne(id);
  }

  async update(id: number, dto: Partial<CreateTourData>) {
    const { hotels, ...data } = dto;
    await getManager().transaction(async (manager) => {
      const tour = await manager.findOne(Tour, id);
      if (!tour) throw this.notFound(id);
      if (Object.keys(data).length !== 0) await manager.save(manager.merge(Tour, tour, data));
      if (hotels) await this.replaceHotels(manager, id, hotels);
    });
    return this.findOne(id);
  }

  private async replaceHotels(manager: EntityManager, tourId: number, hotels: TourHotelRequestDTO[]) {
    await manager.delete(TourHotel, { tourId });
    if (hotels.length !== 0) {
      await manager.insert(
        TourHotel,
        hotels.map(({ hotelId, visitOrder }) => ({ tourId, hotelId, visitOrder })),
      );
    }
  }
}
