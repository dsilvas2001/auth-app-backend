import type { Request, RequestHandler } from 'express'
import type { AuthTokenPayload, TokenService } from '@/shared/application/ports/token-service'
import { UnauthorizedError } from '@/shared/domain/errors'

const BEARER_PREFIX = 'Bearer '

/** Exige un token válido en el header `Authorization: Bearer <token>` y lo guarda en req.auth */
export function createAuthenticate(tokenService: TokenService): RequestHandler {
  return (req, _res, next) => {
    const header = req.headers.authorization

    if (!header?.startsWith(BEARER_PREFIX)) {
      throw new UnauthorizedError('Falta el token de autenticación')
    }

    req.auth = tokenService.verify(header.slice(BEARER_PREFIX.length))
    next()
  }
}

/** Obtiene el usuario autenticado dentro de un controlador protegido por authenticate. */
export function getAuthUser(req: Request): AuthTokenPayload {
  if (!req.auth) throw new UnauthorizedError()
  return req.auth
}
