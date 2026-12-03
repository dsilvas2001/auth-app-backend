import type { SupplierRepository } from '@/modules/suppliers/domain/supplier.repository'
import { Product } from '../../domain/product.entity'
import type { ProductRepository } from '../../domain/product.repository'
import type { CreateProductDto, ProductResponseDto } from '../dtos/product.dto'
import { toProductResponse } from '../product-response.mapper'
import { ensureSupplierExists } from './ensure-supplier-exists'

export class CreateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly supplierRepository: SupplierRepository,
  ) {}

  async execute(dto: CreateProductDto): Promise<ProductResponseDto> {
    await ensureSupplierExists(this.supplierRepository, dto.supplierId)

    const product = Product.create(dto)
    await this.productRepository.save(product)
    return toProductResponse(product)
  }
}
