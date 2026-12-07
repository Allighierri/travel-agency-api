import { Router } from 'express';

import {
  createTourOperator,
  destroyTourOperator,
  editTourOperator,
  listTourOperators,
  showTourOperator,
} from 'controllers/tourOperators';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreateTourOperator, validatorEditTourOperator } from 'middleware/validation/tourOperators';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourOperators);
router.get('/:id([0-9]+)', [checkJwt], showTourOperator);
router.post('/', [checkJwt, validatorCreateTourOperator], createTourOperator);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditTourOperator], editTourOperator);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourOperator);

export default router;
