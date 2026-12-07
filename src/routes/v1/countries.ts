import { Router } from 'express';

import { createCountry, destroyCountry, editCountry, listCountries, showCountry } from 'controllers/countries';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateCountry, validatorEditCountry } from 'middleware/validation/countries';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listCountries);
router.get('/:id([0-9]+)', [checkJwt], showCountry);
router.post('/', [checkJwt, validatorCreateCountry], createCountry);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditCountry], editCountry);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyCountry);

export default router;
