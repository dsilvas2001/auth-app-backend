import { NotFoundError } from '@/shared/domain/errors'
import type { SupplierRepository } from '@/modules/suppliers/domain/supplier.repository'

/** Regla compartida por crear y actualizar: el proveedor indicado debe existir. */
export async function ensureSupplierExists(
  supplierRepository: SupplierRepository,
  supplierId: string | null | undefined,
): Promise<void> {
  if (!supplierId) return

  const supplier = await supplierRepository.findById(supplierId)
  if (!supplier) throw new NotFoundError('El proveedor indicado no existe')
}
