import type { PaginatedResult, PaginationParams } from '@/shared/domain/pagination'
import type { Role } from '@/shared/domain/role'
import type { Person } from './person.entity'

export interface PersonListParams extends PaginationParams {
  role?: Role
}

/**
 * PUERTO del repositorio: el dominio dice QUÉ necesita, no CÓMO se guarda.
 * La implementación con TypeORM está en infrastructure/persistence.
 */
export interface PersonRepository {
  findById(id: string): Promise<Person | null>
  findByEmail(email: string): Promise<Person | null>
  findAll(params: PersonListParams): Promise<PaginatedResult<Person>>
  /** Crea o actualiza */
  save(person: Person): Promise<void>
  delete(id: string): Promise<void>
}
