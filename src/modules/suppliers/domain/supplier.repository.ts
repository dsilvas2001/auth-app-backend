import type { PaginatedResult, PaginationParams } from '@/shared/domain/pagination'
import type { Supplier } from './supplier.entity'

export interface SupplierListParams extends PaginationParams {
  /** Busca por nombre (sin distinguir mayúsculas) */
  search?: string
}

export interface SupplierRepository {
  findById(id: string): Promise<Supplier | null>
  findByTaxId(taxId: string): Promise<Supplier | null>
  findAll(params: SupplierListParams): Promise<PaginatedResult<Supplier>>
  save(supplier: Supplier): Promise<void>
  delete(id: string): Promise<void>
}
