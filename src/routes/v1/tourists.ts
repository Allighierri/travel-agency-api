import { Router } from 'express';

import { createTourist, destroyTourist, editTourist, listTourists, showTourist } from 'controllers/tourists';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateTourist, validatorEditTourist } from 'middleware/validation/tourists';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourists);
router.get('/:id([0-9]+)', [checkJwt], showTourist);
router.post('/', [checkJwt, validatorCreateTourist], createTourist);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditTourist], editTourist);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourist);

export default router;
