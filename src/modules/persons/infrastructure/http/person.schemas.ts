import { z } from 'zod'
import { Role } from '@/shared/domain/role'
import {
  emailSchema,
  optionalTextSchema,
  paginationQuerySchema,
  passwordSchema,
} from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreatePersonDto } from '../../application/dtos/person.dto'

/** Validación de lo que llega por HTTP. Si falla, el errorHandler responde 400. */
export const createPersonSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  password: passwordSchema,
  phone: optionalTextSchema(20),
  role: z.enum(Role),
}) satisfies z.ZodType<CreatePersonDto>

export const updatePersonSchema = createPersonSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Envía al menos un campo para actualizar')

export const listPersonsQuerySchema = paginationQuerySchema.extend({
  role: z.enum(Role).optional(),
})
