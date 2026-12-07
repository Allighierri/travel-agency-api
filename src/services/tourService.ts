import { EntityManager, getManager, getRepository } from 'typeorm';

import { TourDto, TourHotelDto } from 'dto/tour';
import { Tour } from 'orm/entities/tours/Tour';
import { TourHotel } from 'orm/entities/tours/TourHotel';

import { CrudService } from './CrudService';

export type CreateTourData = TourDto & { createdById: number };

class TourService extends CrudService<Tour, CreateTourData> {
  constructor() {
    super(Tour);
  }

  // Tour with its operator, author, departures and hotels (with city and country) in visit order.
  private query() {
    return getRepository(Tour)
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

  findOne(id: number) {
    return this.query().where('tour.id = :id', { id }).getOne();
  }

  async create(dto: CreateTourData) {
    const { hotels, ...data } = dto;
    const id = await getManager().transaction(async (manager) => {
      const tour = await manager.save(manager.create(Tour, data));
      if (hotels) await this.replaceHotels(manager, tour.id, hotels);
      return tour.id;
    });
    return this.findOne(id) as Promise<Tour>;
  }

  async update(id: number, dto: Partial<CreateTourData>) {
    const { hotels, ...data } = dto;
    const found = await getManager().transaction(async (manager) => {
      const tour = await manager.findOne(Tour, id);
      if (!tour) return false;
      if (Object.keys(data).length !== 0) await manager.save(manager.merge(Tour, tour, data));
      if (hotels) await this.replaceHotels(manager, id, hotels);
      return true;
    });
    return found ? this.findOne(id) : undefined;
  }

  private async replaceHotels(manager: EntityManager, tourId: number, hotels: TourHotelDto[]) {
    await manager.delete(TourHotel, { tourId });
    if (hotels.length !== 0) {
      await manager.insert(
        TourHotel,
        hotels.map(({ hotelId, visitOrder }) => ({ tourId, hotelId, visitOrder })),
      );
    }
  }
}

export const tourService = new TourService();
