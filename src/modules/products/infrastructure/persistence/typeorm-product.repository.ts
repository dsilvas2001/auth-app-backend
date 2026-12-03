import { ILike, type DataSource, type FindOptionsWhere, type Repository } from 'typeorm'
import type { PaginatedResult } from '@/shared/domain/pagination'
import type { Product } from '../../domain/product.entity'
import type { ProductListParams, ProductRepository } from '../../domain/product.repository'
import { ProductOrmEntity } from './product.orm-entity'
import { ProductPersistenceMapper } from './product.persistence-mapper'

export class TypeOrmProductRepository implements ProductRepository {
  private readonly repository: Repository<ProductOrmEntity>

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProductOrmEntity)
  }

  async findById(id: string): Promise<Product | null> {
    const row = await this.repository.findOneBy({ id })
    return row ? ProductPersistenceMapper.toDomain(row) : null
  }

  async findAll({ page, limit, search, supplierId }: ProductListParams): Promise<PaginatedResult<Product>> {
    const where: FindOptionsWhere<ProductOrmEntity> = {}
    if (search) where.name = ILike(`%${search}%`)
    if (supplierId) where.supplierId = supplierId

    const [rows, total] = await this.repository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    })
    return { items: rows.map(ProductPersistenceMapper.toDomain), total }
  }

  async save(product: Product): Promise<void> {
    await this.repository.save(ProductPersistenceMapper.toOrm(product))
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete({ id })
  }
}
