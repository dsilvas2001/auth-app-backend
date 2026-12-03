import { toPaginatedResponse, type PaginatedResponse } from '@/shared/application/paginated-response'
import type { PersonListParams, PersonRepository } from '../../domain/person.repository'
import type { PersonResponseDto } from '../dtos/person.dto'
import { toPersonResponse } from '../person-response.mapper'

export class ListPersonsUseCase {
  constructor(private readonly personRepository: PersonRepository) {}

  async execute(params: PersonListParams): Promise<PaginatedResponse<PersonResponseDto>> {
    const result = await this.personRepository.findAll(params)
    return toPaginatedResponse(result, params, toPersonResponse)
  }
}
