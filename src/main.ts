import { env } from '@/config/env'
import { AppDataSource } from '@/database/data-source'
import { createApp } from './app'

/** Punto de entrada: conecta la base de datos y levanta el servidor HTTP. */
async function bootstrap(): Promise<void> {
  await AppDataSource.initialize()
  console.log('✅ Conectado a la base de datos')

  const app = createApp(AppDataSource)

  const server = app.listen(env.PORT, (error?: Error) => {
    if (error) {
      console.error(`❌ No se pudo usar el puerto ${env.PORT}:`, error.message)
      process.exit(1)
    }
    console.log(`🚀 API escuchando en http://localhost:${env.PORT}/api`)
  })

  // Cierre ordenado: termina las peticiones en curso y cierra la conexión a la BD
  const shutdown = (signal: string) => {
    console.log(`\n${signal} recibido. Cerrando el servidor...`)
    server.close(() => {
      void AppDataSource.destroy().finally(() => process.exit(0))
    })
  }
  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

bootstrap().catch((error: unknown) => {
  console.error('❌ No se pudo iniciar la aplicación. ¿Es correcta DATABASE_URL en tu archivo .env?')
  console.error(error)
  process.exit(1)
})
