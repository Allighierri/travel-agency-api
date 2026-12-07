import { Router } from 'express';

import { createCity, destroyCity, editCity, listCities, showCity } from 'controllers/cities';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateCity, validatorEditCity } from 'middleware/validation/cities';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listCities);
router.get('/:id([0-9]+)', [checkJwt], showCity);
router.post('/', [checkJwt, validatorCreateCity], createCity);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditCity], editCity);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyCity);

export default router;
