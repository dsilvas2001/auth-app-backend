import { Person } from '../../domain/person.entity'
import { PersonOrmEntity } from './person.orm-entity'

/** Traduce entre la entidad de dominio y la fila de la base de datos. */
export const PersonPersistenceMapper = {
  toDomain(row: PersonOrmEntity): Person {
    return Person.fromPersistence({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      role: row.role,
      passwordHash: row.passwordHash,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    })
  },

  toOrm(person: Person): PersonOrmEntity {
    const row = new PersonOrmEntity()
    row.id = person.id
    row.name = person.name
    row.email = person.email
    row.phone = person.phone
    row.role = person.role
    row.passwordHash = person.passwordHash
    row.createdAt = person.createdAt
    row.updatedAt = person.updatedAt
    return row
  },
}
