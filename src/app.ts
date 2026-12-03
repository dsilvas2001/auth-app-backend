import cors from 'cors'
import express, { type Express } from 'express'
import helmet from 'helmet'
import type { DataSource } from 'typeorm'
import { z } from 'zod'
import { env } from '@/config/env'
import { createAuthModule } from '@/modules/auth/auth.module'
import { TypeOrmPersonRepository } from '@/modules/persons/infrastructure/persistence/typeorm-person.repository'
import { createPersonsModule } from '@/modules/persons/persons.module'
import { TypeOrmProductRepository } from '@/modules/products/infrastructure/persistence/typeorm-product.repository'
import { createProductsModule } from '@/modules/products/products.module'
import { TypeOrmSupplierRepository } from '@/modules/suppliers/infrastructure/persistence/typeorm-supplier.repository'
import { createSuppliersModule } from '@/modules/suppliers/suppliers.module'
import { createAuthenticate } from '@/shared/infrastructure/http/middlewares/authenticate'
import { errorHandler } from '@/shared/infrastructure/http/middlewares/error-handler'
import { notFoundHandler } from '@/shared/infrastructure/http/middlewares/not-found-handler'
import { BcryptPasswordHasher } from '@/shared/infrastructure/security/bcrypt-password-hasher'
import { JwtTokenService } from '@/shared/infrastructure/security/jwt-token-service'

// Mensajes de validación de Zod en español
z.config(z.locales.es())

/**
 * COMPOSITION ROOT: el único lugar donde se crean las implementaciones concretas
 * (TypeORM, bcrypt, JWT) y se inyectan en los módulos.
 */
export function createApp(dataSource: DataSource): Express {
  const app = express()

  // ── Middlewares globales ─────────────────────────────────
  app.use(helmet())
  app.use(cors({ origin: env.CORS_ORIGIN }))
  app.use(express.json({ limit: '1mb' }))

  // ── Servicios compartidos ────────────────────────────────
  const passwordHasher = new BcryptPasswordHasher(env.BCRYPT_SALT_ROUNDS)
  const tokenService = new JwtTokenService(env.JWT_SECRET, env.JWT_EXPIRES_IN)
  const authenticate = createAuthenticate(tokenService)

  // ── Repositorios ─────────────────────────────────────────
  const personRepository = new TypeOrmPersonRepository(dataSource)
  const supplierRepository = new TypeOrmSupplierRepository(dataSource)
  const productRepository = new TypeOrmProductRepository(dataSource)

  // ── Rutas (todas bajo /api) ──────────────────────────────
  const api = express.Router()

  api.get('/health', (_req, res) => {
    res.json({ status: 'ok', database: dataSource.isInitialized ? 'up' : 'down' })
  })
  api.use('/auth', createAuthModule({ personRepository, passwordHasher, tokenService, authenticate }))
  api.use('/persons', createPersonsModule({ personRepository, passwordHasher, authenticate }))
  api.use('/suppliers', createSuppliersModule({ supplierRepository, authenticate }))
  api.use('/products', createProductsModule({ productRepository, supplierRepository, authenticate }))
  // 👉 Agrega aquí los módulos nuevos

  app.use('/api', api)

  // ── Manejo de errores (siempre al final) ─────────────────
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
