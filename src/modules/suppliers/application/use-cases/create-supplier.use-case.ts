import { ConflictError } from '@/shared/domain/errors'
import { Supplier } from '../../domain/supplier.entity'
import type { SupplierRepository } from '../../domain/supplier.repository'
import type { CreateSupplierDto, SupplierResponseDto } from '../dtos/supplier.dto'
import { toSupplierResponse } from '../supplier-response.mapper'

export class CreateSupplierUseCase {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  async execute(dto: CreateSupplierDto): Promise<SupplierResponseDto> {
    const existing = await this.supplierRepository.findByTaxId(dto.taxId.trim())
    if (existing) throw new ConflictError('Ya existe un proveedor con esa identificación tributaria')

    const supplier = Supplier.create(dto)
    await this.supplierRepository.save(supplier)
    return toSupplierResponse(supplier)
  }
}
