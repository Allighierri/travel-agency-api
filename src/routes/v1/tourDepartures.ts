import { Router } from 'express';

import {
  createTourDeparture,
  destroyTourDeparture,
  editTourDeparture,
  listTourDepartures,
  showTourDeparture,
} from 'controllers/tourDepartures';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateTourDeparture, validatorEditTourDeparture } from 'middleware/validation/tourDepartures';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourDepartures);
router.get('/:id([0-9]+)', [checkJwt], showTourDeparture);
router.post('/', [checkJwt, validatorCreateTourDeparture], createTourDeparture);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditTourDeparture], editTourDeparture);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourDeparture);

export default router;
