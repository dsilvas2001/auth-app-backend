import { AppDataSource } from '../data-source'
import { seedAdmin } from './admin.seed'

/** npm run seed → carga los datos iniciales. Agrega aquí nuevos seeds. */
async function runSeeds(): Promise<void> {
  await AppDataSource.initialize()
  try {
    await seedAdmin(AppDataSource)
  } finally {
    await AppDataSource.destroy()
  }
}

runSeeds().catch((error: unknown) => {
  console.error('❌ Error al ejecutar los seeds:', error)
  process.exitCode = 1
})
