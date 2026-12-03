import { NotFoundError } from '@/shared/domain/errors'
import type { SupplierRepository } from '../../domain/supplier.repository'
import type { SupplierResponseDto } from '../dtos/supplier.dto'
import { toSupplierResponse } from '../supplier-response.mapper'

export class GetSupplierUseCase {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  async execute(id: string): Promise<SupplierResponseDto> {
    const supplier = await this.supplierRepository.findById(id)
    if (!supplier) throw new NotFoundError('Proveedor no encontrado')

    return toSupplierResponse(supplier)
  }
}
