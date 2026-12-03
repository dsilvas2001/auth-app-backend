import { Column, Entity, PrimaryColumn } from 'typeorm'
import { ROLES, type Role } from '@/shared/domain/role'

/**
 * Modelo de TypeORM = cómo se ve la tabla "persons" en la base de datos.
 * NO es la entidad de dominio: se convierte con PersonPersistenceMapper.
 */
@Entity({ name: 'persons' })
export class PersonOrmEntity {
  @PrimaryColumn({ type: 'uuid' })
  id!: string

  @Column({ type: 'varchar', length: 100 })
  name!: string

  @Column({ type: 'varchar', length: 150, unique: true })
  email!: string

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string | null

  @Column({ type: 'enum', enum: ROLES, enumName: 'person_role' })
  role!: Role

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash!: string

  @Column({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date

  @Column({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date
}
