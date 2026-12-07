import { Router } from 'express';

import { createHotel, destroyHotel, editHotel, listHotels, showHotel } from 'controllers/hotels';
import { hotelDto } from 'dto/hotel';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listHotels);
router.get('/:id([0-9]+)', [checkJwt], showHotel);
router.post('/', [checkJwt, validateBody(hotelDto, 'create')], createHotel);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(hotelDto, 'update')], editHotel);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyHotel);

export default router;
