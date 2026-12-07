import { Router } from 'express';

import { createBooking, destroyBooking, editBooking, listBookings, showBooking } from 'controllers/bookings';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateBooking, validatorEditBooking } from 'middleware/validation/bookings';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listBookings);
router.get('/:id([0-9]+)', [checkJwt], showBooking);
router.post('/', [checkJwt, validatorCreateBooking], createBooking);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditBooking], editBooking);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyBooking);

export default router;
