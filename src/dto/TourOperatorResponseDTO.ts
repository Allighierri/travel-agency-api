import { TourOperator } from 'orm/entities/tourOperators/TourOperator';

export class TourOperatorResponseDTO {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: { city: string; street: string; house: number };
  notes: string;
  tours: { id: number; name: string }[];

  constructor(operator: TourOperator) {
    this.id = operator.id;
    this.name = operator.name;
    this.phone = operator.phone;
    this.email = operator.email;
    this.address = { city: operator.address.city, street: operator.address.street, house: operator.address.house };
    this.notes = operator.notes;
    this.tours = (operator.tours ?? []).map(({ id, name }) => ({ id, name }));
  }
}
