import { User } from 'orm/entities/users/User';

// Public part of a user who works with tours and bookings (author, manager).
// The password hash, role, language and timestamps stay on the server.
export class EmployeeResponseDTO {
  id: number;
  name: string | null;
  email: string;

  constructor(user: User) {
    this.id = user.id;
    this.name = user.name ?? null;
    this.email = user.email;
  }
}
