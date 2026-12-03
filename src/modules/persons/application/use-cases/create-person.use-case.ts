import type { PasswordHasher } from '@/shared/application/ports/password-hasher'
import { ConflictError } from '@/shared/domain/errors'
import { normalizeEmail } from '@/shared/domain/text'
import { Person } from '../../domain/person.entity'
import type { PersonRepository } from '../../domain/person.repository'
import type { CreatePersonDto, PersonResponseDto } from '../dtos/person.dto'
import { toPersonResponse } from '../person-response.mapper'

/**
 * CASO DE USO: una acción concreta del negocio.
 * Recibe sus dependencias por constructor (interfaces), así no depende de TypeORM ni de bcrypt.
 */
export class CreatePersonUseCase {
  constructor(
    private readonly personRepository: PersonRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(dto: CreatePersonDto): Promise<PersonResponseDto> {
    const existing = await this.personRepository.findByEmail(normalizeEmail(dto.email))
    if (existing) throw new ConflictError('Ya existe una cuenta con ese correo')

    const person = Person.create({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      role: dto.role,
      passwordHash: await this.passwordHasher.hash(dto.password),
    })

    await this.personRepository.save(person)
    return toPersonResponse(person)
  }
}
