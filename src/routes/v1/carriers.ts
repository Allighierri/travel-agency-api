import { Router } from 'express';

import { createCarrier, destroyCarrier, editCarrier, listCarriers, showCarrier } from 'controllers/carriers';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateCarrier, validatorEditCarrier } from 'middleware/validation/carriers';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listCarriers);
router.get('/:id([0-9]+)', [checkJwt], showCarrier);
router.post('/', [checkJwt, validatorCreateCarrier], createCarrier);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditCarrier], editCarrier);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyCarrier);

export default router;
