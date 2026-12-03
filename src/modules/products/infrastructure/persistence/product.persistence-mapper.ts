import { Product } from '../../domain/product.entity'
import { ProductOrmEntity } from './product.orm-entity'

export const ProductPersistenceMapper = {
  toDomain(row: ProductOrmEntity): Product {
    return Product.fromPersistence({
      id: row.id,
      name: row.name,
      description: row.description,
      price: row.price,
      stock: row.stock,
      supplierId: row.supplierId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    })
  },

  toOrm(product: Product): ProductOrmEntity {
    const row = new ProductOrmEntity()
    row.id = product.id
    row.name = product.name
    row.description = product.description
    row.price = product.price
    row.stock = product.stock
    row.supplierId = product.supplierId
    row.createdAt = product.createdAt
    row.updatedAt = product.updatedAt
    return row
  },
}
