import { TourDeparture } from 'orm/entities/tourDepartures/TourDeparture';

export class TourDepartureResponseDTO {
  id: number;
  departureDate: string;
  returnDate: string;
  price: number;
  tour: { id: number; name: string; tourOperator: { id: number; name: string } };
  carrier: { id: number; name: string; transportType: string };

  constructor(departure: TourDeparture) {
    this.id = departure.id;
    this.departureDate = departure.departureDate;
    this.returnDate = departure.returnDate;
    this.price = departure.price;
    this.tour = {
      id: departure.tour.id,
      name: departure.tour.name,
      tourOperator: { id: departure.tour.tourOperator.id, name: departure.tour.tourOperator.name },
    };
    this.carrier = {
      id: departure.carrier.id,
      name: departure.carrier.name,
      transportType: departure.carrier.transportType,
    };
  }
}
