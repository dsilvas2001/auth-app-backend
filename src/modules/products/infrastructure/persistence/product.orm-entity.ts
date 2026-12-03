import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm'
import { SupplierOrmEntity } from '@/modules/suppliers/infrastructure/persistence/supplier.orm-entity'
import { decimalTransformer } from '@/shared/infrastructure/database/transformers'

@Entity({ name: 'products' })
export class ProductOrmEntity {
  @PrimaryColumn({ type: 'uuid' })
  id!: string

  @Column({ type: 'varchar', length: 150 })
  name!: string

  @Column({ type: 'text', nullable: true })
  description!: string | null

  @Column({ type: 'numeric', precision: 12, scale: 2, transformer: decimalTransformer })
  price!: number

  @Column({ type: 'integer', default: 0 })
  stock!: number

  @Index()
  @Column({ name: 'supplier_id', type: 'uuid', nullable: true })
  supplierId!: string | null

  /** Relación: muchos productos → un proveedor. Si se borra el proveedor, queda en null. */
  @ManyToOne(() => SupplierOrmEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'supplier_id' })
  supplier?: SupplierOrmEntity | null

  @Column({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date

  @Column({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date
}
