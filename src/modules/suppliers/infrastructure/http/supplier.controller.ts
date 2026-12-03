import type { RequestHandler } from 'express'
import { idParamSchema } from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreateSupplierUseCase } from '../../application/use-cases/create-supplier.use-case'
import type { DeleteSupplierUseCase } from '../../application/use-cases/delete-supplier.use-case'
import type { GetSupplierUseCase } from '../../application/use-cases/get-supplier.use-case'
import type { ListSuppliersUseCase } from '../../application/use-cases/list-suppliers.use-case'
import type { UpdateSupplierUseCase } from '../../application/use-cases/update-supplier.use-case'
import { createSupplierSchema, listSuppliersQuerySchema, updateSupplierSchema } from './supplier.schemas'

export class SupplierController {
  constructor(
    private readonly createSupplier: CreateSupplierUseCase,
    private readonly getSupplier: GetSupplierUseCase,
    private readonly listSuppliers: ListSuppliersUseCase,
    private readonly updateSupplier: UpdateSupplierUseCase,
    private readonly deleteSupplier: DeleteSupplierUseCase,
  ) {}

  list: RequestHandler = async (req, res) => {
    const query = listSuppliersQuerySchema.parse(req.query)
    res.json(await this.listSuppliers.execute(query))
  }

  getById: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    res.json(await this.getSupplier.execute(id))
  }

  create: RequestHandler = async (req, res) => {
    const dto = createSupplierSchema.parse(req.body)
    res.status(201).json(await this.createSupplier.execute(dto))
  }

  update: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    const dto = updateSupplierSchema.parse(req.body)
    res.json(await this.updateSupplier.execute(id, dto))
  }

  delete: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    await this.deleteSupplier.execute(id)
    res.status(204).send()
  }
}
