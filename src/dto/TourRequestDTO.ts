export interface TourHotelRequestDTO {
  hotelId: number;
  visitOrder: number;
}

// Body of POST /v1/tours; PATCH accepts any subset of the fields.
export interface TourRequestDTO {
  tourOperatorId: number;
  name: string;
  description: string;
  durationDays: number;
  basePrice: number;
  // replaces the whole list of hotels of the tour
  hotels?: TourHotelRequestDTO[];
}
