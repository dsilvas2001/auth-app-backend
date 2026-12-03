import { NotFoundError } from '@/shared/domain/errors'
import type { SupplierRepository } from '../../domain/supplier.repository'

export class DeleteSupplierUseCase {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  /** Los productos de este proveedor quedan sin proveedor (supplierId = null). */
  async execute(id: string): Promise<void> {
    const supplier = await this.supplierRepository.findById(id)
    if (!supplier) throw new NotFoundError('Proveedor no encontrado')

    await this.supplierRepository.delete(id)
  }
}
