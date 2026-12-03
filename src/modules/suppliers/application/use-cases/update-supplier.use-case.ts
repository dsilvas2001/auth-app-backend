import { ConflictError, NotFoundError } from '@/shared/domain/errors'
import type { SupplierRepository } from '../../domain/supplier.repository'
import type { SupplierResponseDto, UpdateSupplierDto } from '../dtos/supplier.dto'
import { toSupplierResponse } from '../supplier-response.mapper'

export class UpdateSupplierUseCase {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  async execute(id: string, dto: UpdateSupplierDto): Promise<SupplierResponseDto> {
    const supplier = await this.supplierRepository.findById(id)
    if (!supplier) throw new NotFoundError('Proveedor no encontrado')

    if (dto.taxId !== undefined) {
      const owner = await this.supplierRepository.findByTaxId(dto.taxId.trim())
      if (owner && owner.id !== id) {
        throw new ConflictError('Ya existe un proveedor con esa identificación tributaria')
      }
    }

    supplier.update(dto)
    await this.supplierRepository.save(supplier)
    return toSupplierResponse(supplier)
  }
}
