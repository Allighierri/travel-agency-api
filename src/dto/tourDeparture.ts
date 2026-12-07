import { DtoSchema } from './validation';

export interface TourDepartureDto {
  tourId: number;
  departureDate: string;
  returnDate: string;
  price: number;
  carrierId: number;
}

export const tourDepartureDto: DtoSchema<TourDepartureDto> = {
  fields: {
    tourId: { type: 'id', required: true },
    departureDate: { type: 'date', required: true },
    returnDate: { type: 'date', required: true },
    price: { type: 'money', required: true, positive: true },
    carrierId: { type: 'id', required: true },
  },
  refine: ({ departureDate, returnDate }) =>
    departureDate && returnDate && returnDate <= departureDate
      ? { returnDate: 'must be later than departureDate' }
      : null,
};
