import type { RequestHandler, Router } from 'express'
import { CreateSupplierUseCase } from './application/use-cases/create-supplier.use-case'
import { DeleteSupplierUseCase } from './application/use-cases/delete-supplier.use-case'
import { GetSupplierUseCase } from './application/use-cases/get-supplier.use-case'
import { ListSuppliersUseCase } from './application/use-cases/list-suppliers.use-case'
import { UpdateSupplierUseCase } from './application/use-cases/update-supplier.use-case'
import type { SupplierRepository } from './domain/supplier.repository'
import { SupplierController } from './infrastructure/http/supplier.controller'
import { createSupplierRouter } from './infrastructure/http/supplier.routes'

export interface SuppliersModuleDependencies {
  supplierRepository: SupplierRepository
  authenticate: RequestHandler
}

export function createSuppliersModule({ supplierRepository, authenticate }: SuppliersModuleDependencies): Router {
  const controller = new SupplierController(
    new CreateSupplierUseCase(supplierRepository),
    new GetSupplierUseCase(supplierRepository),
    new ListSuppliersUseCase(supplierRepository),
    new UpdateSupplierUseCase(supplierRepository),
    new DeleteSupplierUseCase(supplierRepository),
  )

  return createSupplierRouter(controller, authenticate)
}
