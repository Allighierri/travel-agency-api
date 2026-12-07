import { Hotel } from 'orm/entities/hotels/Hotel';

// cityId is not repeated: the city comes as a nested object together with its country.
export class HotelResponseDTO {
  id: number;
  name: string;
  description: string;
  phone: string;
  email: string;
  address: { city: string; street: string; house: number };
  city: { id: number; name: string; country: { id: number; name: string } };

  constructor(hotel: Hotel) {
    this.id = hotel.id;
    this.name = hotel.name;
    this.description = hotel.description;
    this.phone = hotel.phone;
    this.email = hotel.email;
    this.address = { city: hotel.address.city, street: hotel.address.street, house: hotel.address.house };
    this.city = {
      id: hotel.city.id,
      name: hotel.city.name,
      country: { id: hotel.city.country.id, name: hotel.city.country.name },
    };
  }
}
