import { Router } from 'express';

import { createTourist, destroyTourist, editTourist, listTourists, showTourist } from 'controllers/tourists';
import { touristDto } from 'dto/tourist';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourists);
router.get('/:id([0-9]+)', [checkJwt], showTourist);
router.post('/', [checkJwt, validateBody(touristDto, 'create')], createTourist);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(touristDto, 'update')], editTourist);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourist);

export default router;
