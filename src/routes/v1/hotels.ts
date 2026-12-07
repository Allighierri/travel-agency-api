import { Router } from 'express';

import { createHotel, destroyHotel, editHotel, listHotels, showHotel } from 'controllers/hotels';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateHotel, validatorEditHotel } from 'middleware/validation/hotels';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listHotels);
router.get('/:id([0-9]+)', [checkJwt], showHotel);
router.post('/', [checkJwt, validatorCreateHotel], createHotel);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditHotel], editHotel);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyHotel);

export default router;
