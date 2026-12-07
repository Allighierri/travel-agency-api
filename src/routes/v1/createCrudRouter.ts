import { Router } from 'express';

import { CrudController } from 'controllers/crud/createCrudController';
import { DtoSchema } from 'dto/validation';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validateBody } from 'middleware/validation/validateBody';

// All endpoints need a JWT; deleting is allowed to administrators only.
export const createCrudRouter = <T>(controller: CrudController, dto: DtoSchema<T>) => {
  const router = Router();

  router.get('/', [checkJwt], controller.list);
  router.get('/:id([0-9]+)', [checkJwt], controller.show);
  router.post('/', [checkJwt, validateBody(dto, 'create')], controller.create);
  router.patch('/:id([0-9]+)', [checkJwt, validateBody(dto, 'update')], controller.update);
  router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], controller.destroy);

  return router;
};
