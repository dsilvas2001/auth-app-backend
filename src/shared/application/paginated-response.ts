import type { PaginatedResult, PaginationParams } from '@/shared/domain/pagination'

/** Forma estándar de las respuestas paginadas de la API. */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export function toPaginatedResponse<TEntity, TResponse>(
  result: PaginatedResult<TEntity>,
  { page, limit }: PaginationParams,
  toResponse: (entity: TEntity) => TResponse,
): PaginatedResponse<TResponse> {
  return {
    data: result.items.map(toResponse),
    meta: {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit),
    },
  }
}
