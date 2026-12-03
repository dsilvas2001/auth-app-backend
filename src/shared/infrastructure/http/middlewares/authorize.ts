import type { RequestHandler } from 'express'
import { ForbiddenError, UnauthorizedError } from '@/shared/domain/errors'
import type { Role } from '@/shared/domain/role'

/**
 * Solo deja pasar a los roles indicados. Va DESPUÉS de authenticate.
 *   router.post('/', authorize(Role.ADMIN), controller.create)
 */
export function authorize(...allowedRoles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.auth) throw new UnauthorizedError()
    if (!allowedRoles.includes(req.auth.role)) throw new ForbiddenError()
    next()
  }
}
