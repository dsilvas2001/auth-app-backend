import { randomUUID } from 'node:crypto'
import type { Role } from '@/shared/domain/role'
import { normalizeEmail, optionalText, requiredText } from '@/shared/domain/text'

export interface PersonProps {
  id: string
  name: string
  email: string
  phone: string | null
  role: Role
  passwordHash: string
  createdAt: Date
  updatedAt: Date
}

export interface CreatePersonProps {
  name: string
  email: string
  phone?: string | null
  role: Role
  passwordHash: string
}

export type UpdatePersonProps = Partial<Pick<PersonProps, 'name' | 'email' | 'phone' | 'role'>>

const NAME_MAX_LENGTH = 100

/**
 * Entidad de DOMINIO: TypeScript puro, sin Express ni TypeORM.
 * Es la única que puede cambiar sus datos, y siempre respetando sus reglas.
 * Una persona puede ser CLIENTE o ADMINISTRADOR (ver Role).
 */
export class Person {
  private constructor(private readonly props: PersonProps) {}

  /** Crea una persona NUEVA: genera el id y las fechas. */
  static create(data: CreatePersonProps): Person {
    const now = new Date()
    return new Person({
      id: randomUUID(),
      name: requiredText(data.name, 'El nombre', NAME_MAX_LENGTH),
      email: normalizeEmail(data.email),
      phone: optionalText(data.phone),
      role: data.role,
      passwordHash: data.passwordHash,
      createdAt: now,
      updatedAt: now,
    })
  }

  /** Reconstruye una persona que YA existe (por ejemplo, leída de la base de datos). */
  static fromPersistence(props: PersonProps): Person {
    return new Person({ ...props })
  }

  get id(): string {
    return this.props.id
  }

  get name(): string {
    return this.props.name
  }

  get email(): string {
    return this.props.email
  }

  get phone(): string | null {
    return this.props.phone
  }

  get role(): Role {
    return this.props.role
  }

  get passwordHash(): string {
    return this.props.passwordHash
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date {
    return this.props.updatedAt
  }

  update(changes: UpdatePersonProps): void {
    if (changes.name !== undefined) this.props.name = requiredText(changes.name, 'El nombre', NAME_MAX_LENGTH)
    if (changes.email !== undefined) this.props.email = normalizeEmail(changes.email)
    if (changes.phone !== undefined) this.props.phone = optionalText(changes.phone)
    if (changes.role !== undefined) this.props.role = changes.role
    this.touch()
  }

  changePassword(passwordHash: string): void {
    this.props.passwordHash = passwordHash
    this.touch()
  }

  private touch(): void {
    this.props.updatedAt = new Date()
  }
}
