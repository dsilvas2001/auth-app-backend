import type { ErrorRequestHandler } from 'express'
import { QueryFailedError } from 'typeorm'
import { ZodError } from 'zod'
import {
  AppError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '@/shared/domain/errors'

/** Traduce cada error del negocio a su código HTTP. */
function statusCodeFor(error: AppError): number {
  if (error instanceof ValidationError) return 400
  if (error instanceof UnauthorizedError) return 401
  if (error instanceof ForbiddenError) return 403
  if (error instanceof NotFoundError) return 404
  if (error instanceof ConflictError) return 409
  return 400
}

const POSTGRES_UNIQUE_VIOLATION = '23505'

function isUniqueViolation(error: unknown): boolean {
  return (
    error instanceof QueryFailedError &&
    (error.driverError as { code?: string }).code === POSTGRES_UNIQUE_VIOLATION
  )
}

/** Errores que lanza Express al leer el body (JSON mal formado, body muy grande...). */
function isHttpClientError(error: unknown): error is { status: number; message: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500
  )
}

/**
 * Manejador central de errores. Express 5 envía aquí automáticamente
 * cualquier error lanzado en un controlador (también en funciones async).
 * Todas las respuestas de error tienen la forma { message, details? }.
 */
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Datos inválidos',
      details: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  if (error instanceof AppError) {
    res.status(statusCodeFor(error)).json({ message: error.message })
    return
  }

  if (isUniqueViolation(error)) {
    res.status(409).json({ message: 'El registro ya existe' })
    return
  }

  if (isHttpClientError(error)) {
    res.status(error.status).json({ message: 'La petición no es válida (revisa el formato del JSON)' })
    return
  }

  // Error inesperado: se registra completo, pero al cliente no se le muestran detalles internos
  console.error('💥 Error no controlado:', error)
  res.status(500).json({ message: 'Error interno del servidor' })
}
