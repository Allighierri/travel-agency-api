import { DeepPartial, EntityTarget, getRepository, Repository } from 'typeorm';

import { CustomError } from 'utils/response/custom-error/CustomError';

// Base class of the entity services: the only place that works with TypeORM repositories.
// `relations` are joined into every read, so the records come back with their related data.
export class CrudService<T extends { id: number }, Dto = DeepPartial<T>> {
  constructor(
    protected readonly entity: EntityTarget<T>,
    // singular name for error messages, e.g. "Hotel"
    protected readonly entityName: string,
    protected readonly relations: string[] = [],
  ) {}

  protected get repository(): Repository<T> {
    return getRepository(this.entity);
  }

  // Maps request data to entity fields. Override when they differ.
  protected toEntity(dto: Partial<Dto>): DeepPartial<T> {
    return dto as unknown as DeepPartial<T>;
  }

  protected notFound(id: number) {
    return new CustomError(404, 'General', `${this.entityName} with id:${id} not found.`);
  }

  // Reads one record with its relations, undefined when there is none.
  protected load(id: number): Promise<T | undefined> {
    return this.repository.findOne(id, { relations: this.relations });
  }

  findAll(): Promise<T[]> {
    return this.repository.find({ relations: this.relations, order: { id: 'ASC' } as any });
  }

  async findOne(id: number): Promise<T> {
    const record = await this.load(id);
    if (!record) throw this.notFound(id);
    return record;
  }

  async create(dto: Dto): Promise<T> {
    const saved = await this.repository.save(this.repository.create(this.toEntity(dto)) as DeepPartial<T>);
    return this.findOne(saved.id);
  }

  async update(id: number, dto: Partial<Dto>): Promise<T> {
    const existing = await this.repository.findOne(id);
    if (!existing) throw this.notFound(id);
    await this.repository.save(this.repository.merge(existing, this.toEntity(dto)) as DeepPartial<T>);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.repository.delete(id);
    if (!result.affected) throw this.notFound(id);
  }
}
