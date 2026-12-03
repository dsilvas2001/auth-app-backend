import type { DataSource, Repository } from 'typeorm'
import type { PaginatedResult } from '@/shared/domain/pagination'
import type { Person } from '../../domain/person.entity'
import type { PersonListParams, PersonRepository } from '../../domain/person.repository'
import { PersonOrmEntity } from './person.orm-entity'
import { PersonPersistenceMapper } from './person.persistence-mapper'

/** ADAPTADOR: implementa el puerto PersonRepository usando TypeORM. */
export class TypeOrmPersonRepository implements PersonRepository {
  private readonly repository: Repository<PersonOrmEntity>

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(PersonOrmEntity)
  }

  async findById(id: string): Promise<Person | null> {
    const row = await this.repository.findOneBy({ id })
    return row ? PersonPersistenceMapper.toDomain(row) : null
  }

  async findByEmail(email: string): Promise<Person | null> {
    const row = await this.repository.findOneBy({ email })
    return row ? PersonPersistenceMapper.toDomain(row) : null
  }

  async findAll({ page, limit, role }: PersonListParams): Promise<PaginatedResult<Person>> {
    const [rows, total] = await this.repository.findAndCount({
      where: role ? { role } : {},
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    })
    return { items: rows.map(PersonPersistenceMapper.toDomain), total }
  }

  async save(person: Person): Promise<void> {
    await this.repository.save(PersonPersistenceMapper.toOrm(person))
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete({ id })
  }
}
