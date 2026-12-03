import { toPaginatedResponse, type PaginatedResponse } from '@/shared/application/paginated-response'
import type { SupplierListParams, SupplierRepository } from '../../domain/supplier.repository'
import type { SupplierResponseDto } from '../dtos/supplier.dto'
import { toSupplierResponse } from '../supplier-response.mapper'

export class ListSuppliersUseCase {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  async execute(params: SupplierListParams): Promise<PaginatedResponse<SupplierResponseDto>> {
    const result = await this.supplierRepository.findAll(params)
    return toPaginatedResponse(result, params, toSupplierResponse)
  }
}
