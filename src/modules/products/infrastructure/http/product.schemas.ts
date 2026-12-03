import { z } from 'zod'
import { optionalTextSchema, paginationQuerySchema } from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreateProductDto } from '../../application/dtos/product.dto'

const MAX_PRICE = 9_999_999_999.99 // cabe en numeric(12,2)

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(150),
  description: optionalTextSchema(1000),
  price: z.number().min(0).max(MAX_PRICE),
  stock: z.number().int().min(0),
  supplierId: z.uuid('supplierId debe ser un UUID válido').nullish(),
}) satisfies z.ZodType<CreateProductDto>

export const updateProductSchema = createProductSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Envía al menos un campo para actualizar')

export const listProductsQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
  supplierId: z.uuid().optional(),
})
