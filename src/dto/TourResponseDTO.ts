import { Tour } from 'orm/entities/tours/Tour';

import { EmployeeResponseDTO } from './EmployeeResponseDTO';

type TourHotel = {
  visitOrder: number;
  hotel: { id: number; name: string; city: { id: number; name: string; country: { id: number; name: string } } };
};

// Renamed for the API: createdBy -> author, tourHotels -> hotels (the same key as in the request body).
// The foreign keys (tourOperatorId, createdById) and the join table keys are not repeated.
export class TourResponseDTO {
  id: number;
  name: string;
  description: string;
  durationDays: number;
  basePrice: number;
  tourOperator: { id: number; name: string };
  author: EmployeeResponseDTO;
  hotels: TourHotel[];
  departures: { id: number; departureDate: string; returnDate: string; price: number }[];

  constructor(tour: Tour) {
    this.id = tour.id;
    this.name = tour.name;
    this.description = tour.description;
    this.durationDays = tour.durationDays;
    this.basePrice = tour.basePrice;
    this.tourOperator = { id: tour.tourOperator.id, name: tour.tourOperator.name };
    this.author = new EmployeeResponseDTO(tour.createdBy);
    this.hotels = (tour.tourHotels ?? []).map(({ visitOrder, hotel }) => ({
      visitOrder,
      hotel: {
        id: hotel.id,
        name: hotel.name,
        city: {
          id: hotel.city.id,
          name: hotel.city.name,
          country: { id: hotel.city.country.id, name: hotel.city.country.name },
        },
      },
    }));
    this.departures = (tour.departures ?? []).map(({ id, departureDate, returnDate, price }) => ({
      id,
      departureDate,
      returnDate,
      price,
    }));
  }
}
