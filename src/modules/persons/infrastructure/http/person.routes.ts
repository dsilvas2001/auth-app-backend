import { Router, type RequestHandler } from 'express'
import { Role } from '@/shared/domain/role'
import { authorize } from '@/shared/infrastructure/http/middlewares/authorize'
import type { PersonController } from './person.controller'

export function createPersonRouter(controller: PersonController, authenticate: RequestHandler): Router {
  const router = Router()

  // Gestionar personas (clientes y administradores) es exclusivo de administradores
  router.use(authenticate, authorize(Role.ADMIN))

  router.get('/', controller.list)
  router.get('/:id', controller.getById)
  router.post('/', controller.create)
  router.patch('/:id', controller.update)
  router.delete('/:id', controller.delete)

  return router
}
