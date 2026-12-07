// Body of POST /v1/tour-departures; PATCH accepts any subset of the fields.
export interface TourDepartureRequestDTO {
  tourId: number;
  departureDate: string;
  returnDate: string;
  price: number;
  carrierId: number;
}
