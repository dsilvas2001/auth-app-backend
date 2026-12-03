import type { ValueTransformer } from 'typeorm'

/**
 * PostgreSQL devuelve las columnas `numeric` como string (para no perder precisión).
 * Este transformer las convierte a number al leerlas.
 */
export const decimalTransformer: ValueTransformer = {
  to: (value: number | null) => value,
  from: (value: string | null) => (value === null ? null : Number(value)),
}
