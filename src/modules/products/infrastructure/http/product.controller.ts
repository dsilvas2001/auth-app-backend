import type { RequestHandler } from 'express'
import { idParamSchema } from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreateProductUseCase } from '../../application/use-cases/create-product.use-case'
import type { DeleteProductUseCase } from '../../application/use-cases/delete-product.use-case'
import type { GetProductUseCase } from '../../application/use-cases/get-product.use-case'
import type { ListProductsUseCase } from '../../application/use-cases/list-products.use-case'
import type { UpdateProductUseCase } from '../../application/use-cases/update-product.use-case'
import { createProductSchema, listProductsQuerySchema, updateProductSchema } from './product.schemas'

export class ProductController {
  constructor(
    private readonly createProduct: CreateProductUseCase,
    private readonly getProduct: GetProductUseCase,
    private readonly listProducts: ListProductsUseCase,
    private readonly updateProduct: UpdateProductUseCase,
    private readonly deleteProduct: DeleteProductUseCase,
  ) {}

  list: RequestHandler = async (req, res) => {
    const query = listProductsQuerySchema.parse(req.query)
    res.json(await this.listProducts.execute(query))
  }

  getById: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    res.json(await this.getProduct.execute(id))
  }

  create: RequestHandler = async (req, res) => {
    const dto = createProductSchema.parse(req.body)
    res.status(201).json(await this.createProduct.execute(dto))
  }

  update: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    const dto = updateProductSchema.parse(req.body)
    res.json(await this.updateProduct.execute(id, dto))
  }

  delete: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    await this.deleteProduct.execute(id)
    res.status(204).send()
  }
}
