import { Router } from 'express';

import { createCountry, destroyCountry, editCountry, listCountries, showCountry } from 'controllers/countries';
import { countryDto } from 'dto/country';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listCountries);
router.get('/:id([0-9]+)', [checkJwt], showCountry);
router.post('/', [checkJwt, validateBody(countryDto, 'create')], createCountry);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(countryDto, 'update')], editCountry);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyCountry);

export default router;
