// Body of POST /v1/cities; PATCH accepts any subset of the fields.
export interface CityRequestDTO {
  countryId: number;
  name: string;
}
