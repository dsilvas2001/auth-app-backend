import type { Role } from '@/shared/domain/role'

/** Datos de ENTRADA para crear una persona. */
export interface CreatePersonDto {
  name: string
  email: string
  password: string
  phone?: string | null
  role: Role
}

/** Para actualizar, todos los campos son opcionales. */
export type UpdatePersonDto = Partial<CreatePersonDto>

/** Datos de SALIDA: lo que ve el cliente de la API. Nunca incluye la contraseña. */
export interface PersonResponseDto {
  id: string
  name: string
  email: string
  phone: string | null
  role: Role
  createdAt: Date
  updatedAt: Date
}
