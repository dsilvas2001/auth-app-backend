import type { RequestHandler, Router } from 'express'
import type { SupplierRepository } from '@/modules/suppliers/domain/supplier.repository'
import { CreateProductUseCase } from './application/use-cases/create-product.use-case'
import { DeleteProductUseCase } from './application/use-cases/delete-product.use-case'
import { GetProductUseCase } from './application/use-cases/get-product.use-case'
import { ListProductsUseCase } from './application/use-cases/list-products.use-case'
import { UpdateProductUseCase } from './application/use-cases/update-product.use-case'
import type { ProductRepository } from './domain/product.repository'
import { ProductController } from './infrastructure/http/product.controller'
import { createProductRouter } from './infrastructure/http/product.routes'

export interface ProductsModuleDependencies {
  productRepository: ProductRepository
  supplierRepository: SupplierRepository
  authenticate: RequestHandler
}

export function createProductsModule({
  productRepository,
  supplierRepository,
  authenticate,
}: ProductsModuleDependencies): Router {
  const controller = new ProductController(
    new CreateProductUseCase(productRepository, supplierRepository),
    new GetProductUseCase(productRepository),
    new ListProductsUseCase(productRepository),
    new UpdateProductUseCase(productRepository, supplierRepository),
    new DeleteProductUseCase(productRepository),
  )

  return createProductRouter(controller, authenticate)
}
