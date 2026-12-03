import type { RequestHandler, Router } from 'express'
import type { PasswordHasher } from '@/shared/application/ports/password-hasher'
import { CreatePersonUseCase } from './application/use-cases/create-person.use-case'
import { DeletePersonUseCase } from './application/use-cases/delete-person.use-case'
import { GetPersonUseCase } from './application/use-cases/get-person.use-case'
import { ListPersonsUseCase } from './application/use-cases/list-persons.use-case'
import { UpdatePersonUseCase } from './application/use-cases/update-person.use-case'
import type { PersonRepository } from './domain/person.repository'
import { PersonController } from './infrastructure/http/person.controller'
import { createPersonRouter } from './infrastructure/http/person.routes'

export interface PersonsModuleDependencies {
  personRepository: PersonRepository
  passwordHasher: PasswordHasher
  authenticate: RequestHandler
}

/** Arma el módulo: conecta repositorio → casos de uso → controlador → rutas. */
export function createPersonsModule({
  personRepository,
  passwordHasher,
  authenticate,
}: PersonsModuleDependencies): Router {
  const controller = new PersonController(
    new CreatePersonUseCase(personRepository, passwordHasher),
    new GetPersonUseCase(personRepository),
    new ListPersonsUseCase(personRepository),
    new UpdatePersonUseCase(personRepository, passwordHasher),
    new DeletePersonUseCase(personRepository),
  )

  return createPersonRouter(controller, authenticate)
}
