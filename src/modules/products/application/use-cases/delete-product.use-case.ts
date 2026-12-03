import { NotFoundError } from '@/shared/domain/errors'
import type { ProductRepository } from '../../domain/product.repository'

export class DeleteProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(id: string): Promise<void> {
    const product = await this.productRepository.findById(id)
    if (!product) throw new NotFoundError('Producto no encontrado')

    await this.productRepository.delete(id)
  }
}
