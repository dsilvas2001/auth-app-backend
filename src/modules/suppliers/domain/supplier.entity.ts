import { randomUUID } from 'node:crypto'
import { normalizeEmail, optionalText, requiredText } from '@/shared/domain/text'

export interface SupplierProps {
  id: string
  name: string
  /** Identificación tributaria: RUC, NIT, RFC... */
  taxId: string
  email: string | null
  phone: string | null
  address: string | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateSupplierProps {
  name: string
  taxId: string
  email?: string | null
  phone?: string | null
  address?: string | null
}

export type UpdateSupplierProps = Partial<CreateSupplierProps>

const NAME_MAX_LENGTH = 150
const TAX_ID_MAX_LENGTH = 20

/** Entidad de dominio: un proveedor de productos. */
export class Supplier {
  private constructor(private readonly props: SupplierProps) {}

  static create(data: CreateSupplierProps): Supplier {
    const now = new Date()
    return new Supplier({
      id: randomUUID(),
      name: requiredText(data.name, 'El nombre', NAME_MAX_LENGTH),
      taxId: requiredText(data.taxId, 'La identificación tributaria', TAX_ID_MAX_LENGTH),
      email: Supplier.optionalEmail(data.email),
      phone: optionalText(data.phone),
      address: optionalText(data.address),
      createdAt: now,
      updatedAt: now,
    })
  }

  static fromPersistence(props: SupplierProps): Supplier {
    return new Supplier({ ...props })
  }

  get id(): string {
    return this.props.id
  }

  get name(): string {
    return this.props.name
  }

  get taxId(): string {
    return this.props.taxId
  }

  get email(): string | null {
    return this.props.email
  }

  get phone(): string | null {
    return this.props.phone
  }

  get address(): string | null {
    return this.props.address
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date {
    return this.props.updatedAt
  }

  update(changes: UpdateSupplierProps): void {
    if (changes.name !== undefined) this.props.name = requiredText(changes.name, 'El nombre', NAME_MAX_LENGTH)
    if (changes.taxId !== undefined) {
      this.props.taxId = requiredText(changes.taxId, 'La identificación tributaria', TAX_ID_MAX_LENGTH)
    }
    if (changes.email !== undefined) this.props.email = Supplier.optionalEmail(changes.email)
    if (changes.phone !== undefined) this.props.phone = optionalText(changes.phone)
    if (changes.address !== undefined) this.props.address = optionalText(changes.address)
    this.props.updatedAt = new Date()
  }

  private static optionalEmail(email: string | null | undefined): string | null {
    const text = optionalText(email)
    return text ? normalizeEmail(text) : null
  }
}
