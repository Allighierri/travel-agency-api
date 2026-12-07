import { bookingsController } from 'controllers/bookings';
import { bookingDto } from 'dto/booking';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(bookingsController, bookingDto);
