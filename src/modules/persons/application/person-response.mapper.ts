import type { Person } from '../domain/person.entity'
import type { PersonResponseDto } from './dtos/person.dto'

/** Convierte la entidad en la respuesta pública (sin passwordHash). */
export function toPersonResponse(person: Person): PersonResponseDto {
  return {
    id: person.id,
    name: person.name,
    email: person.email,
    phone: person.phone,
    role: person.role,
    createdAt: person.createdAt,
    updatedAt: person.updatedAt,
  }
}
