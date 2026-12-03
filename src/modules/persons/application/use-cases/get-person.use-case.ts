import { NotFoundError } from '@/shared/domain/errors'
import type { PersonRepository } from '../../domain/person.repository'
import type { PersonResponseDto } from '../dtos/person.dto'
import { toPersonResponse } from '../person-response.mapper'

export class GetPersonUseCase {
  constructor(private readonly personRepository: PersonRepository) {}

  async execute(id: string): Promise<PersonResponseDto> {
    const person = await this.personRepository.findById(id)
    if (!person) throw new NotFoundError('Persona no encontrada')

    return toPersonResponse(person)
  }
}
