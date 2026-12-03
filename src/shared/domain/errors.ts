/**
 * Errores del negocio. El dominio y los casos de uso lanzan estos errores
 * SIN saber nada de HTTP; el errorHandler los traduce a códigos de estado.
 */
export abstract class AppError extends Error {
  constructor(message: string) {
    super(message)
    this.name = new.target.name
  }
}

/** Un dato no cumple una regla del negocio (precio negativo, etc.) → 400 */
export class ValidationError extends AppError {}

/** Credenciales inválidas o sesión ausente → 401 */
export class UnauthorizedError extends AppError {
  constructor(message = 'No autenticado') {
    super(message)
  }
}

/** Autenticado pero sin permisos → 403 */
export class ForbiddenError extends AppError {
  constructor(message = 'No tienes permisos para realizar esta acción') {
    super(message)
  }
}

/** El recurso no existe → 404 */
export class NotFoundError extends AppError {}

/** Choca con algo existente (correo duplicado, etc.) → 409 */
export class ConflictError extends AppError {}
