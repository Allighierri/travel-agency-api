import { Router } from 'express';

import { createCity, destroyCity, editCity, listCities, showCity } from 'controllers/cities';
import { cityDto } from 'dto/city';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listCities);
router.get('/:id([0-9]+)', [checkJwt], showCity);
router.post('/', [checkJwt, validateBody(cityDto, 'create')], createCity);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(cityDto, 'update')], editCity);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyCity);

export default router;
