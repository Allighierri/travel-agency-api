import { Carrier, CarrierStatus } from 'orm/entities/carriers/Carrier';

export class CarrierResponseDTO {
  id: number;
  name: string;
  transportType: string;
  phone: string;
  email: string;
  status: CarrierStatus;
  notes: string;

  constructor(carrier: Carrier) {
    this.id = carrier.id;
    this.name = carrier.name;
    this.transportType = carrier.transportType;
    this.phone = carrier.phone;
    this.email = carrier.email;
    this.status = carrier.status;
    this.notes = carrier.notes;
  }
}
