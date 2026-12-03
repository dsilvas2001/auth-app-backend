import path from 'node:path'
import { DataSource } from 'typeorm'
import { env } from '@/config/env'
import { PersonOrmEntity } from '@/modules/persons/infrastructure/persistence/person.orm-entity'
import { ProductOrmEntity } from '@/modules/products/infrastructure/persistence/product.orm-entity'
import { SupplierOrmEntity } from '@/modules/suppliers/infrastructure/persistence/supplier.orm-entity'

/**
 * ─────────────────────────────────────────────────────────────
 *  👉 CONEXIÓN A LA BASE DE DATOS (PostgreSQL)
 *  La URL se configura en el archivo .env → DATABASE_URL
 *  Formato: postgres://USUARIO:CONTRASEÑA@HOST:PUERTO/NOMBRE_BD
 * ─────────────────────────────────────────────────────────────
 *
 * Este archivo también lo usa el CLI de TypeORM (migraciones),
 * por eso exporta UNA sola instancia de DataSource.
 */
export const AppDataSource = new DataSource({
  type: 'postgres',
  url: env.DATABASE_URL,
  ssl: env.DB_SSL ? { rejectUnauthorized: false } : false,

  // 👉 Cuando crees un módulo nuevo, agrega aquí su entidad ORM
  entities: [PersonOrmEntity, SupplierOrmEntity, ProductOrmEntity],

  migrations: [path.join(__dirname, 'migrations', '*.{ts,js}')],
  synchronize: env.DB_SYNCHRONIZE,
  logging: env.DB_LOGGING,
})
