import type { DataSource } from 'typeorm'
import { z } from 'zod'
import { env } from '@/config/env'
import { CreatePersonUseCase } from '@/modules/persons/application/use-cases/create-person.use-case'
import { TypeOrmPersonRepository } from '@/modules/persons/infrastructure/persistence/typeorm-person.repository'
import { Role } from '@/shared/domain/role'
import { normalizeEmail } from '@/shared/domain/text'
import { BcryptPasswordHasher } from '@/shared/infrastructure/security/bcrypt-password-hasher'

const adminEnvSchema = z.object({
  ADMIN_NAME: z.string().trim().min(2).default('Administrador'),
  ADMIN_EMAIL: z.email('ADMIN_EMAIL debe ser un correo válido'),
  ADMIN_PASSWORD: z.string().min(6, 'ADMIN_PASSWORD debe tener al menos 6 caracteres'),
})

/**
 * Crea el primer administrador (el registro público solo crea clientes).
 * Es idempotente: si ya existe, no hace nada.
 */
export async function seedAdmin(dataSource: DataSource): Promise<void> {
  const admin = adminEnvSchema.parse(process.env)
  const personRepository = new TypeOrmPersonRepository(dataSource)

  if (await personRepository.findByEmail(normalizeEmail(admin.ADMIN_EMAIL))) {
    console.log(`ℹ️  El administrador ${admin.ADMIN_EMAIL} ya existe`)
    return
  }

  // Reutiliza el caso de uso: mismas reglas que cualquier otra persona
  const createPerson = new CreatePersonUseCase(personRepository, new BcryptPasswordHasher(env.BCRYPT_SALT_ROUNDS))
  await createPerson.execute({
    name: admin.ADMIN_NAME,
    email: admin.ADMIN_EMAIL,
    password: admin.ADMIN_PASSWORD,
    role: Role.ADMIN,
  })

  console.log(`✅ Administrador creado: ${admin.ADMIN_EMAIL}`)
}
