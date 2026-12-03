import { Router, type RequestHandler } from 'express'
import { Role } from '@/shared/domain/role'
import { authorize } from '@/shared/infrastructure/http/middlewares/authorize'
import type { ProductController } from './product.controller'

export function createProductRouter(controller: ProductController, authenticate: RequestHandler): Router {
  const router = Router()
  const onlyAdmin = authorize(Role.ADMIN)

  router.use(authenticate)

  // Cualquier usuario con sesión puede ver productos
  router.get('/', controller.list)
  router.get('/:id', controller.getById)

  // Solo administradores pueden modificarlos
  router.post('/', onlyAdmin, controller.create)
  router.patch('/:id', onlyAdmin, controller.update)
  router.delete('/:id', onlyAdmin, controller.delete)

  return router
}
