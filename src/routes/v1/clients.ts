import { Router } from 'express';

import { createClient, destroyClient, editClient, listClients, showClient } from 'controllers/clients';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateClient, validatorEditClient } from 'middleware/validation/clients';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listClients);
router.get('/:id([0-9]+)', [checkJwt], showClient);
router.post('/', [checkJwt, validatorCreateClient], createClient);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditClient], editClient);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyClient);

export default router;
