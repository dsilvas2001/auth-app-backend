import type { AuthTokenPayload } from '@/shared/application/ports/token-service'

// Agrega `req.auth` al tipo Request de Express (lo llena el middleware authenticate)
declare global {
  namespace Express {
    interface Request {
      auth?: AuthTokenPayload
    }
  }
}

export {}
