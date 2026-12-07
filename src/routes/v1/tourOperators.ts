import { Router } from 'express';

import {
  createTourOperator,
  destroyTourOperator,
  editTourOperator,
  listTourOperators,
  showTourOperator,
} from 'controllers/tourOperators';
import { tourOperatorDto } from 'dto/tourOperator';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
const router = Router();

router.get('/', [checkJwt], listTourOperators);
router.get('/:id([0-9]+)', [checkJwt], showTourOperator);
router.post('/', [checkJwt, validateBody(tourOperatorDto, 'create')], createTourOperator);
router.patch('/:id([0-9]+)', [checkJwt, validateBody(tourOperatorDto, 'update')], editTourOperator);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyTourOperator);

export default router;
