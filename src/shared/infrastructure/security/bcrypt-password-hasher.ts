import { compare, hash } from 'bcryptjs'
import type { PasswordHasher } from '@/shared/application/ports/password-hasher'

export class BcryptPasswordHasher implements PasswordHasher {
  constructor(private readonly saltRounds: number) {}

  hash(plainPassword: string): Promise<string> {
    return hash(plainPassword, this.saltRounds)
  }

  compare(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return compare(plainPassword, hashedPassword)
  }
}
