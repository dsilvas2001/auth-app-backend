import { ValidationError } from './errors'

/** Valida un texto obligatorio y lo devuelve sin espacios al inicio/fin. */
export function requiredText(value: string, field: string, maxLength: number): string {
  const text = value.trim()
  if (!text) throw new ValidationError(`${field} es obligatorio`)
  if (text.length > maxLength) throw new ValidationError(`${field} no puede superar ${maxLength} caracteres`)
  return text
}

/** Convierte textos vacíos en null (campos opcionales). */
export function optionalText(value: string | null | undefined): string | null {
  const text = value?.trim()
  return text ? text : null
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}
