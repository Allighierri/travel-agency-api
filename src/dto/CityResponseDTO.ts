import { City } from 'orm/entities/cities/City';

// countryId is not repeated: the country comes as a nested object.
export class CityResponseDTO {
  id: number;
  name: string;
  country: { id: number; name: string };
  hotels: { id: number; name: string }[];

  constructor(city: City) {
    this.id = city.id;
    this.name = city.name;
    this.country = { id: city.country.id, name: city.country.name };
    this.hotels = (city.hotels ?? []).map(({ id, name }) => ({ id, name }));
  }
}
