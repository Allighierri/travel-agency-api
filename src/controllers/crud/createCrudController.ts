import { Request, Response, NextFunction } from 'express';

import { CrudService } from 'services/CrudService';
import { CustomError } from 'utils/response/custom-error/CustomError';
import { toHttpError } from 'utils/response/databaseError';

type Options = {
  // singular name for messages, e.g. "Hotel"
  name: string;
  // adds server-side fields to the validated body, e.g. the logged-in user as the author
  prepareCreate?: (body: any, req: Request) => any;
};

export type CrudController = ReturnType<typeof createCrudController>;

// list / show / create / update / destroy handlers for one entity.
export const createCrudController = (service: CrudService<any, any>, { name, prepareCreate }: Options) => {
  const notFound = (id: number) => new CustomError(404, 'General', `${name} with id:${id} not found.`);

  return {
    list: async (req: Request, res: Response, next: NextFunction) => {
      try {
        res.customSuccess(200, `List of ${name.toLowerCase()} records.`, await service.findAll());
      } catch (err) {
        next(toHttpError(err));
      }
    },

    show: async (req: Request, res: Response, next: NextFunction) => {
      const id = Number(req.params.id);
      try {
        const record = await service.findOne(id);
        if (!record) return next(notFound(id));
        res.customSuccess(200, `${name} found.`, record);
      } catch (err) {
        next(toHttpError(err));
      }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const body = prepareCreate ? prepareCreate(req.body, req) : req.body;
        res.customSuccess(201, `${name} successfully created.`, await service.create(body));
      } catch (err) {
        next(toHttpError(err));
      }
    },

    update: async (req: Request, res: Response, next: NextFunction) => {
      const id = Number(req.params.id);
      try {
        const record = await service.update(id, req.body);
        if (!record) return next(notFound(id));
        res.customSuccess(200, `${name} successfully updated.`, record);
      } catch (err) {
        next(toHttpError(err));
      }
    },

    destroy: async (req: Request, res: Response, next: NextFunction) => {
      const id = Number(req.params.id);
      try {
        if (!(await service.remove(id))) return next(notFound(id));
        res.customSuccess(200, `${name} successfully deleted.`, { id });
      } catch (err) {
        next(toHttpError(err));
      }
    },
  };
};
