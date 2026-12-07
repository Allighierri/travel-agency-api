import { DeepPartial, EntityTarget, getRepository, Repository } from 'typeorm';

// Common CRUD operations. `relations` are joined into every read, so responses contain related records.
export class CrudService<T extends { id: number }, Dto = DeepPartial<T>> {
  constructor(protected readonly entity: EntityTarget<T>, protected readonly relations: string[] = []) {}

  protected get repository(): Repository<T> {
    return getRepository(this.entity);
  }

  // Maps a validated DTO to entity fields. Override when they differ.
  protected toEntity(dto: Partial<Dto>): DeepPartial<T> {
    return dto as unknown as DeepPartial<T>;
  }

  findAll(): Promise<T[]> {
    return this.repository.find({ relations: this.relations, order: { id: 'ASC' } as any });
  }

  findOne(id: number): Promise<T | undefined> {
    return this.repository.findOne(id, { relations: this.relations });
  }

  async create(dto: Dto): Promise<T> {
    const saved = await this.repository.save(this.repository.create(this.toEntity(dto)) as DeepPartial<T>);
    return this.findOne(saved.id) as Promise<T>;
  }

  async update(id: number, dto: Partial<Dto>): Promise<T | undefined> {
    const existing = await this.repository.findOne(id);
    if (!existing) return undefined;
    await this.repository.save(this.repository.merge(existing, this.toEntity(dto)) as DeepPartial<T>);
    return this.findOne(id);
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return Boolean(result.affected);
  }
}
