import { DtoSchema } from './validation';

export interface TourHotelDto {
  hotelId: number;
  visitOrder: number;
}

export interface TourDto {
  tourOperatorId: number;
  name: string;
  description: string;
  durationDays: number;
  basePrice: number;
  // replaces the whole list of hotels of the tour
  hotels?: TourHotelDto[];
}

const checkHotels = (value: unknown): string | null => {
  if (!Array.isArray(value)) return 'must be an array of { hotelId, visitOrder }';
  for (const item of value) {
    const keys = item && typeof item === 'object' ? Object.keys(item) : [];
    const valid =
      keys.length === 2 &&
      Number.isInteger(item.hotelId) &&
      item.hotelId >= 1 &&
      item.hotelId <= 2147483647 &&
      Number.isInteger(item.visitOrder) &&
      item.visitOrder >= 1 &&
      item.visitOrder <= 32767;
    if (!valid) return 'each item must be { hotelId: positive integer, visitOrder: 1..32767 }';
  }
  if (new Set(value.map((item) => item.hotelId)).size !== value.length) return 'hotelId must not repeat';
  if (new Set(value.map((item) => item.visitOrder)).size !== value.length) return 'visitOrder must not repeat';
  return null;
};

export const tourDto: DtoSchema<TourDto> = {
  fields: {
    tourOperatorId: { type: 'id', required: true },
    name: { type: 'string', required: true, maxLength: 100 },
    description: { type: 'string', required: true, maxLength: 5000 },
    durationDays: { type: 'integer', required: true, min: 1 },
    basePrice: { type: 'money', required: true, positive: true },
    hotels: { type: 'custom', check: checkHotels },
  },
};
