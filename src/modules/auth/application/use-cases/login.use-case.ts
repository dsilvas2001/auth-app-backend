import { toPersonResponse } from '@/modules/persons/application/person-response.mapper'
import type { PersonRepository } from '@/modules/persons/domain/person.repository'
import type { PasswordHasher } from '@/shared/application/ports/password-hasher'
import type { TokenService } from '@/shared/application/ports/token-service'
import { UnauthorizedError } from '@/shared/domain/errors'
import { normalizeEmail } from '@/shared/domain/text'
import type { AuthResponseDto, LoginDto } from '../dtos/auth.dto'

export class LoginUseCase {
  constructor(
    private readonly personRepository: PersonRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute({ email, password }: LoginDto): Promise<AuthResponseDto> {
    const person = await this.personRepository.findByEmail(normalizeEmail(email))
    const isValid = person !== null && (await this.passwordHasher.compare(password, person.passwordHash))

    // Mismo mensaje si el correo no existe o la contraseña falla:
    // así no se revela qué correos están registrados.
    if (!person || !isValid) throw new UnauthorizedError('Correo o contraseña incorrectos')

    const token = this.tokenService.sign({ userId: person.id, role: person.role })
    return { token, user: toPersonResponse(person) }
  }
}
