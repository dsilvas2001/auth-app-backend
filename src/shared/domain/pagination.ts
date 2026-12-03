/** Parámetros de paginación que reciben los repositorios. */
export interface PaginationParams {
  page: number
  limit: number
}

/** Lo que devuelve un repositorio al listar: la página pedida + el total de registros. */
export interface PaginatedResult<T> {
  items: T[]
  total: number
}
