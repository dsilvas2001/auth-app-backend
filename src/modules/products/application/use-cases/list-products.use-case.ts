import { toPaginatedResponse, type PaginatedResponse } from '@/shared/application/paginated-response'
import type { ProductListParams, ProductRepository } from '../../domain/product.repository'
import type { ProductResponseDto } from '../dtos/product.dto'
import { toProductResponse } from '../product-response.mapper'

export class ListProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(params: ProductListParams): Promise<PaginatedResponse<ProductResponseDto>> {
    const result = await this.productRepository.findAll(params)
    return toPaginatedResponse(result, params, toProductResponse)
  }
}
