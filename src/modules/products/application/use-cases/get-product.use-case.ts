import { NotFoundError } from '@/shared/domain/errors'
import type { ProductRepository } from '../../domain/product.repository'
import type { ProductResponseDto } from '../dtos/product.dto'
import { toProductResponse } from '../product-response.mapper'

export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(id: string): Promise<ProductResponseDto> {
    const product = await this.productRepository.findById(id)
    if (!product) throw new NotFoundError('Producto no encontrado')

    return toProductResponse(product)
  }
}
