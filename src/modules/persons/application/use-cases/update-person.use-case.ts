import type { PasswordHasher } from '@/shared/application/ports/password-hasher'
import { ConflictError, NotFoundError } from '@/shared/domain/errors'
import { normalizeEmail } from '@/shared/domain/text'
import type { PersonRepository } from '../../domain/person.repository'
import type { PersonResponseDto, UpdatePersonDto } from '../dtos/person.dto'
import { toPersonResponse } from '../person-response.mapper'

export class UpdatePersonUseCase {
  constructor(
    private readonly personRepository: PersonRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(id: string, dto: UpdatePersonDto): Promise<PersonResponseDto> {
    const person = await this.personRepository.findById(id)
    if (!person) throw new NotFoundError('Persona no encontrada')

    if (dto.email !== undefined) {
      const owner = await this.personRepository.findByEmail(normalizeEmail(dto.email))
      if (owner && owner.id !== id) throw new ConflictError('Ya existe una cuenta con ese correo')
    }

    const { password, ...changes } = dto
    person.update(changes)
    if (password) person.changePassword(await this.passwordHasher.hash(password))

    await this.personRepository.save(person)
    return toPersonResponse(person)
  }
}
