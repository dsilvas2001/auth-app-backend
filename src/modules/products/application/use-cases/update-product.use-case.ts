import type { SupplierRepository } from '@/modules/suppliers/domain/supplier.repository'
import { NotFoundError } from '@/shared/domain/errors'
import type { ProductRepository } from '../../domain/product.repository'
import type { ProductResponseDto, UpdateProductDto } from '../dtos/product.dto'
import { toProductResponse } from '../product-response.mapper'
import { ensureSupplierExists } from './ensure-supplier-exists'

export class UpdateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly supplierRepository: SupplierRepository,
  ) {}

  async execute(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const product = await this.productRepository.findById(id)
    if (!product) throw new NotFoundError('Producto no encontrado')

    await ensureSupplierExists(this.supplierRepository, dto.supplierId)

    product.update(dto)
    await this.productRepository.save(product)
    return toProductResponse(product)
  }
}
