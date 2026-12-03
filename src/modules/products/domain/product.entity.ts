import { randomUUID } from 'node:crypto'
import { ValidationError } from '@/shared/domain/errors'
import { optionalText, requiredText } from '@/shared/domain/text'

export interface ProductProps {
  id: string
  name: string
  description: string | null
  price: number
  stock: number
  supplierId: string | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateProductProps {
  name: string
  description?: string | null
  price: number
  stock: number
  supplierId?: string | null
}

export type UpdateProductProps = Partial<CreateProductProps>

const NAME_MAX_LENGTH = 150

/** Entidad de dominio: un producto. Sus reglas: precio >= 0 y stock entero >= 0. */
export class Product {
  private constructor(private readonly props: ProductProps) {}

  static create(data: CreateProductProps): Product {
    const now = new Date()
    return new Product({
      id: randomUUID(),
      name: requiredText(data.name, 'El nombre', NAME_MAX_LENGTH),
      description: optionalText(data.description),
      price: Product.validatePrice(data.price),
      stock: Product.validateStock(data.stock),
      supplierId: data.supplierId ?? null,
      createdAt: now,
      updatedAt: now,
    })
  }

  static fromPersistence(props: ProductProps): Product {
    return new Product({ ...props })
  }

  get id(): string {
    return this.props.id
  }

  get name(): string {
    return this.props.name
  }

  get description(): string | null {
    return this.props.description
  }

  get price(): number {
    return this.props.price
  }

  get stock(): number {
    return this.props.stock
  }

  get supplierId(): string | null {
    return this.props.supplierId
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date {
    return this.props.updatedAt
  }

  update(changes: UpdateProductProps): void {
    if (changes.name !== undefined) this.props.name = requiredText(changes.name, 'El nombre', NAME_MAX_LENGTH)
    if (changes.description !== undefined) this.props.description = optionalText(changes.description)
    if (changes.price !== undefined) this.props.price = Product.validatePrice(changes.price)
    if (changes.stock !== undefined) this.props.stock = Product.validateStock(changes.stock)
    if (changes.supplierId !== undefined) this.props.supplierId = changes.supplierId
    this.props.updatedAt = new Date()
  }

  private static validatePrice(price: number): number {
    if (!Number.isFinite(price) || price < 0) throw new ValidationError('El precio no puede ser negativo')
    return Math.round(price * 100) / 100 // máximo 2 decimales
  }

  private static validateStock(stock: number): number {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new ValidationError('El stock debe ser un número entero mayor o igual a 0')
    }
    return stock
  }
}
