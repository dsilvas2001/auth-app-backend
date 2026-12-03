import { z } from 'zod'
import {
  emailSchema,
  optionalTextSchema,
  passwordSchema,
} from '@/shared/infrastructure/http/schemas/common.schemas'
import type { LoginDto, RegisterDto } from '../../application/dtos/auth.dto'

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'La contraseña es obligatoria'),
}) satisfies z.ZodType<LoginDto>

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  password: passwordSchema,
  phone: optionalTextSchema(20),
}) satisfies z.ZodType<RegisterDto>
