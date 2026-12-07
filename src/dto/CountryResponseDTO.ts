import { Country } from 'orm/entities/countries/Country';

export class CountryResponseDTO {
  id: number;
  name: string;
  cities: { id: number; name: string }[];

  constructor(country: Country) {
    this.id = country.id;
    this.name = country.name;
    this.cities = (country.cities ?? []).map(({ id, name }) => ({ id, name }));
  }
}
