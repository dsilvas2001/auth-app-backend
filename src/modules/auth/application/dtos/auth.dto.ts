import type { PersonResponseDto } from '@/modules/persons/application/dtos/person.dto'

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  name: string
  email: string
  password: string
  phone?: string | null
}

/** Respuesta de login y registro (es lo que espera el frontend). */
export interface AuthResponseDto {
  token: string
  user: PersonResponseDto
}
