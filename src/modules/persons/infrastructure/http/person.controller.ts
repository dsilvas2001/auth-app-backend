import type { RequestHandler } from 'express'
import { idParamSchema } from '@/shared/infrastructure/http/schemas/common.schemas'
import type { CreatePersonUseCase } from '../../application/use-cases/create-person.use-case'
import type { DeletePersonUseCase } from '../../application/use-cases/delete-person.use-case'
import type { GetPersonUseCase } from '../../application/use-cases/get-person.use-case'
import type { ListPersonsUseCase } from '../../application/use-cases/list-persons.use-case'
import type { UpdatePersonUseCase } from '../../application/use-cases/update-person.use-case'
import { createPersonSchema, listPersonsQuerySchema, updatePersonSchema } from './person.schemas'

/**
 * El controlador solo traduce HTTP ↔ casos de uso:
 * valida la entrada, llama al caso de uso y responde. Sin lógica de negocio.
 */
export class PersonController {
  constructor(
    private readonly createPerson: CreatePersonUseCase,
    private readonly getPerson: GetPersonUseCase,
    private readonly listPersons: ListPersonsUseCase,
    private readonly updatePerson: UpdatePersonUseCase,
    private readonly deletePerson: DeletePersonUseCase,
  ) {}

  list: RequestHandler = async (req, res) => {
    const query = listPersonsQuerySchema.parse(req.query)
    res.json(await this.listPersons.execute(query))
  }

  getById: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    res.json(await this.getPerson.execute(id))
  }

  create: RequestHandler = async (req, res) => {
    const dto = createPersonSchema.parse(req.body)
    res.status(201).json(await this.createPerson.execute(dto))
  }

  update: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    const dto = updatePersonSchema.parse(req.body)
    res.json(await this.updatePerson.execute(id, dto))
  }

  delete: RequestHandler = async (req, res) => {
    const { id } = idParamSchema.parse(req.params)
    await this.deletePerson.execute(id)
    res.status(204).send()
  }
}
