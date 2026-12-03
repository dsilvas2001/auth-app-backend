/**
 * PUERTO (interfaz): lo que la aplicación necesita para manejar contraseñas.
 * La implementación concreta (bcrypt) vive en infrastructure y se puede cambiar
 * sin tocar los casos de uso.
 */
export interface PasswordHasher {
  hash(plainPassword: string): Promise<string>
  compare(plainPassword: string, hashedPassword: string): Promise<boolean>
}
