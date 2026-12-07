import { Router } from 'express';

import { createTour, destroyTour, editTour, listTours, showTour } from 'controllers/tours';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateTour, validatorEditTour } from 'middleware/validation/tours';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTours);
router.get('/:id([0-9]+)', [checkJwt], showTour);
router.post('/', [checkJwt, validatorCreateTour], createTour);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditTour], editTour);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTour);

export default router;
