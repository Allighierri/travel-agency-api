import { Router } from 'express';

import { createClient, destroyClient, editClient, listClients, showClient } from 'controllers/clients';
import { clientDto } from 'dto/client';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listClients);
router.get('/:id([0-9]+)', [checkJwt], showClient);
router.post('/', [checkJwt, validateBody(clientDto, 'create')], createClient);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(clientDto, 'update')], editClient);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyClient);

export default router;
