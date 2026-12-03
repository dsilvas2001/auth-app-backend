import { Supplier } from '../../domain/supplier.entity'
import { SupplierOrmEntity } from './supplier.orm-entity'

export const SupplierPersistenceMapper = {
  toDomain(row: SupplierOrmEntity): Supplier {
    return Supplier.fromPersistence({
      id: row.id,
      name: row.name,
      taxId: row.taxId,
      email: row.email,
      phone: row.phone,
      address: row.address,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    })
  },

  toOrm(supplier: Supplier): SupplierOrmEntity {
    const row = new SupplierOrmEntity()
    row.id = supplier.id
    row.name = supplier.name
    row.taxId = supplier.taxId
    row.email = supplier.email
    row.phone = supplier.phone
    row.address = supplier.address
    row.createdAt = supplier.createdAt
    row.updatedAt = supplier.updatedAt
    return row
  },
}
