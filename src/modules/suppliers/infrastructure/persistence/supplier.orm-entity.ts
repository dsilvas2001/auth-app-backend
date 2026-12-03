import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity({ name: 'suppliers' })
export class SupplierOrmEntity {
  @PrimaryColumn({ type: 'uuid' })
  id!: string

  @Column({ type: 'varchar', length: 150 })
  name!: string

  @Column({ name: 'tax_id', type: 'varchar', length: 20, unique: true })
  taxId!: string

  @Column({ type: 'varchar', length: 150, nullable: true })
  email!: string | null

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string | null

  @Column({ type: 'varchar', length: 255, nullable: true })
  address!: string | null

  @Column({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date

  @Column({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date
}
