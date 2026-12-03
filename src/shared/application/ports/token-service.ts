import type { Role } from '@/shared/domain/role'

/** Datos del usuario autenticado que viajan dentro del token. */
export interface AuthTokenPayload {
  userId: string
  role: Role
}

/** PUERTO: generar y verificar tokens de sesión (implementado con JWT). */
export interface TokenService {
  sign(payload: AuthTokenPayload): string
  /** Lanza UnauthorizedError si el token es inválido o expiró. */
  verify(token: string): AuthTokenPayload
}
