import { Router } from 'express';

import { createTour, destroyTour, editTour, listTours, showTour } from 'controllers/tours';
import { tourDto } from 'dto/tour';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTours);
router.get('/:id([0-9]+)', [checkJwt], showTour);
router.post('/', [checkJwt, validateBody(tourDto, 'create')], createTour);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(tourDto, 'update')], editTour);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTour);

export default router;
