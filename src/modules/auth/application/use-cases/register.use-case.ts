import type { CreatePersonUseCase } from '@/modules/persons/application/use-cases/create-person.use-case'
import type { TokenService } from '@/shared/application/ports/token-service'
import { Role } from '@/shared/domain/role'
import type { AuthResponseDto, RegisterDto } from '../dtos/auth.dto'

/**
 * Registro público: crea una persona con rol CLIENTE e inicia su sesión.
 * Reutiliza CreatePersonUseCase para no duplicar las reglas (correo único, hash, etc.).
 * Los administradores NO se registran aquí: los crea otro admin o el seed.
 */
export class RegisterUseCase {
  constructor(
    private readonly createPerson: CreatePersonUseCase,
    private readonly tokenService: TokenService,
  ) {}

  async execute(dto: RegisterDto): Promise<AuthResponseDto> {
    const user = await this.createPerson.execute({ ...dto, role: Role.CLIENT })
    const token = this.tokenService.sign({ userId: user.id, role: user.role })
    return { token, user }
  }
}
