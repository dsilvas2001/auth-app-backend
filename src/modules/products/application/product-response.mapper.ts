import type { Product } from '../domain/product.entity'
import type { ProductResponseDto } from './dtos/product.dto'

export function toProductResponse(product: Product): ProductResponseDto {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    supplierId: product.supplierId,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  }
}
