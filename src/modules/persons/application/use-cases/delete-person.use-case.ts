import { NotFoundError } from '@/shared/domain/errors'
import type { PersonRepository } from '../../domain/person.repository'

export class DeletePersonUseCase {
  constructor(private readonly personRepository: PersonRepository) {}

  async execute(id: string): Promise<void> {
    const person = await this.personRepository.findById(id)
    if (!person) throw new NotFoundError('Persona no encontrada')

    await this.personRepository.delete(id)
  }
}
