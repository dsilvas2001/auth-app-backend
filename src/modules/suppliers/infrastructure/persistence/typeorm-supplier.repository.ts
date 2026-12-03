import { ILike, type DataSource, type Repository } from 'typeorm'
import type { PaginatedResult } from '@/shared/domain/pagination'
import type { Supplier } from '../../domain/supplier.entity'
import type { SupplierListParams, SupplierRepository } from '../../domain/supplier.repository'
import { SupplierOrmEntity } from './supplier.orm-entity'
import { SupplierPersistenceMapper } from './supplier.persistence-mapper'

export class TypeOrmSupplierRepository implements SupplierRepository {
  private readonly repository: Repository<SupplierOrmEntity>

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(SupplierOrmEntity)
  }

  async findById(id: string): Promise<Supplier | null> {
    const row = await this.repository.findOneBy({ id })
    return row ? SupplierPersistenceMapper.toDomain(row) : null
  }

  async findByTaxId(taxId: string): Promise<Supplier | null> {
    const row = await this.repository.findOneBy({ taxId })
    return row ? SupplierPersistenceMapper.toDomain(row) : null
  }

  async findAll({ page, limit, search }: SupplierListParams): Promise<PaginatedResult<Supplier>> {
    const [rows, total] = await this.repository.findAndCount({
      where: search ? { name: ILike(`%${search}%`) } : {},
      order: { name: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    })
    return { items: rows.map(SupplierPersistenceMapper.toDomain), total }
  }

  async save(supplier: Supplier): Promise<void> {
    await this.repository.save(SupplierPersistenceMapper.toOrm(supplier))
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete({ id })
  }
}
