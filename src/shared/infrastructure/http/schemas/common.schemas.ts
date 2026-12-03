import { z } from 'zod'

/** Valida el parámetro :id de las rutas */
export const idParamSchema = z.object({
  id: z.uuid('El id debe ser un UUID válido'),
})

/** ?page=1&limit=10 (con valores por defecto y un máximo para proteger la BD) */
export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
})

export const emailSchema = z.string().trim().max(150).pipe(z.email('Correo electrónico inválido'))

/** bcrypt solo usa los primeros 72 bytes, por eso el máximo */
export const passwordSchema = z
  .string()
  .min(6, 'La contraseña debe tener al menos 6 caracteres')
  .max(72, 'La contraseña no puede superar 72 caracteres')

export const optionalTextSchema = (maxLength: number) => z.string().trim().max(maxLength).nullish()
