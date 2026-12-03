import { existsSync } from 'node:fs'
import { z } from 'zod'

// Node >= 20.12 lee archivos .env sin librerías externas.
// Las variables que ya existen en el sistema tienen prioridad sobre el archivo.
if (existsSync('.env')) process.loadEnvFile('.env')

const booleanString = z
  .enum(['true', 'false'])
  .default('false')
  .transform((value) => value === 'true')

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z
    .string()
    .default('http://localhost:5173')
    .transform((value) => value.split(',').map((origin) => origin.trim())),

  DATABASE_URL: z.string().min(1, 'es obligatoria: configúrala en tu archivo .env'),
  DB_SSL: booleanString,
  DB_LOGGING: booleanString,
  DB_SYNCHRONIZE: booleanString,

  JWT_SECRET: z.string().min(32, 'debe tener al menos 32 caracteres'),
  JWT_EXPIRES_IN: z.string().default('1d'),
  BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(8).max(15).default(10),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('❌ Variables de entorno inválidas (revisa tu archivo .env):')
  for (const issue of parsed.error.issues) {
    console.error(`   • ${issue.path.join('.')}: ${issue.message}`)
  }
  process.exit(1)
}

/** Configuración validada y tipada. El resto de la app nunca lee process.env directamente. */
export const env = parsed.data
