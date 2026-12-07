import { Router } from 'express';

import { createBooking, destroyBooking, editBooking, listBookings, showBooking } from 'controllers/bookings';
import { bookingDto } from 'dto/booking';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listBookings);
router.get('/:id([0-9]+)', [checkJwt], showBooking);
router.post('/', [checkJwt, validateBody(bookingDto, 'create')], createBooking);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(bookingDto, 'update')], editBooking);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyBooking);

export default router;
