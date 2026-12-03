import type { Supplier } from '../domain/supplier.entity'
import type { SupplierResponseDto } from './dtos/supplier.dto'

export function toSupplierResponse(supplier: Supplier): SupplierResponseDto {
  return {
    id: supplier.id,
    name: supplier.name,
    taxId: supplier.taxId,
    email: supplier.email,
    phone: supplier.phone,
    address: supplier.address,
    createdAt: supplier.createdAt,
    updatedAt: supplier.updatedAt,
  }
}
