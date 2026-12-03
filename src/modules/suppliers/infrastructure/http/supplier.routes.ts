import { Router, type RequestHandler } from 'express'
import { Role } from '@/shared/domain/role'
import { authorize } from '@/shared/infrastructure/http/middlewares/authorize'
import type { SupplierController } from './supplier.controller'

export function createSupplierRouter(controller: SupplierController, authenticate: RequestHandler): Router {
  const router = Router()

  // Los proveedores solo los gestionan administradores
  router.use(authenticate, authorize(Role.ADMIN))

  router.get('/', controller.list)
  router.get('/:id', controller.getById)
  router.post('/', controller.create)
  router.patch('/:id', controller.update)
  router.delete('/:id', controller.delete)

  return router
}
