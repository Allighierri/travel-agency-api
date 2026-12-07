import { Router } from 'express';

import {
  createTourDeparture,
  destroyTourDeparture,
  editTourDeparture,
  listTourDepartures,
  showTourDeparture,
} from 'controllers/tourDepartures';
import { tourDepartureDto } from 'dto/tourDeparture';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourDepartures);
router.get('/:id([0-9]+)', [checkJwt], showTourDeparture);
router.post('/', [checkJwt, validateBody(tourDepartureDto, 'create')], createTourDeparture);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(tourDepartureDto, 'update')], editTourDeparture);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourDeparture);

export default router;
