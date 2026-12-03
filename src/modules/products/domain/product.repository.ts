import type { PaginatedResult, PaginationParams } from '@/shared/domain/pagination'
import type { Product } from './product.entity'

export interface ProductListParams extends PaginationParams {
  /** Busca por nombre (sin distinguir mayúsculas) */
  search?: string
  supplierId?: string
}

export interface ProductRepository {
  findById(id: string): Promise<Product | null>
  findAll(params: ProductListParams): Promise<PaginatedResult<Product>>
  save(product: Product): Promise<void>
  delete(id: string): Promise<void>
}
