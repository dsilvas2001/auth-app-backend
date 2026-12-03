import { z } from 'zod'
import {
  emailSchema,
  optionalTextSchema,
  paginationQuerySchema,
} from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreateSupplierDto } from '../../application/dtos/supplier.dto'

export const createSupplierSchema = z.object({
  name: z.string().trim().min(2).max(150),
  taxId: z.string().trim().min(5).max(20),
  email: emailSchema.nullish(),
  phone: optionalTextSchema(20),
  address: optionalTextSchema(255),
}) satisfies z.ZodType<CreateSupplierDto>

export const updateSupplierSchema = createSupplierSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Envía al menos un campo para actualizar')

export const listSuppliersQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
})
