import type { PersonResponseDto } from '@/modules/persons/application/dtos/person.dto'
import { toPersonResponse } from '@/modules/persons/application/person-response.mapper'
import type { PersonRepository } from '@/modules/persons/domain/person.repository'
import { UnauthorizedError } from '@/shared/domain/errors'

/** Devuelve el usuario dueño del token (GET /auth/me). */
export class GetProfileUseCase {
  constructor(private readonly personRepository: PersonRepository) {}

  async execute(userId: string): Promise<PersonResponseDto> {
    const person = await this.personRepository.findById(userId)
    // Si la cuenta fue eliminada, el token deja de ser válido
    if (!person) throw new UnauthorizedError('Sesión inválida')

    return toPersonResponse(person)
  }
}
