import type { RequestHandler, Router } from 'express'
import { CreatePersonUseCase } from '@/modules/persons/application/use-cases/create-person.use-case'
import type { PersonRepository } from '@/modules/persons/domain/person.repository'
import type { PasswordHasher } from '@/shared/application/ports/password-hasher'
import type { TokenService } from '@/shared/application/ports/token-service'
import { GetProfileUseCase } from './application/use-cases/get-profile.use-case'
import { LoginUseCase } from './application/use-cases/login.use-case'
import { RegisterUseCase } from './application/use-cases/register.use-case'
import { AuthController } from './infrastructure/http/auth.controller'
import { createAuthRouter } from './infrastructure/http/auth.routes'

export interface AuthModuleDependencies {
  personRepository: PersonRepository
  passwordHasher: PasswordHasher
  tokenService: TokenService
  authenticate: RequestHandler
}

/** Autenticación construida sobre el módulo de personas. */
export function createAuthModule({
  personRepository,
  passwordHasher,
  tokenService,
  authenticate,
}: AuthModuleDependencies): Router {
  const controller = new AuthController(
    new LoginUseCase(personRepository, passwordHasher, tokenService),
    new RegisterUseCase(new CreatePersonUseCase(personRepository, passwordHasher), tokenService),
    new GetProfileUseCase(personRepository),
  )

  return createAuthRouter(controller, authenticate)
}
