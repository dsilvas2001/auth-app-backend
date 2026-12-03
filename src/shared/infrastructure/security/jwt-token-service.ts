import jwt, { type SignOptions } from 'jsonwebtoken'
import type { AuthTokenPayload, TokenService } from '@/shared/application/ports/token-service'
import { UnauthorizedError } from '@/shared/domain/errors'
import { isRole } from '@/shared/domain/role'

export class JwtTokenService implements TokenService {
  constructor(
    private readonly secret: string,
    private readonly expiresIn: string,
  ) {}

  sign({ userId, role }: AuthTokenPayload): string {
    return jwt.sign({ role }, this.secret, {
      subject: userId,
      expiresIn: this.expiresIn as SignOptions['expiresIn'],
    })
  }

  verify(token: string): AuthTokenPayload {
    try {
      const decoded = jwt.verify(token, this.secret)

      if (typeof decoded === 'string' || typeof decoded.sub !== 'string' || !isRole(decoded.role)) {
        throw new UnauthorizedError('Token inválido')
      }
      return { userId: decoded.sub, role: decoded.role }
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) throw new UnauthorizedError('La sesión expiró')
      if (error instanceof UnauthorizedError) throw error
      throw new UnauthorizedError('Token inválido')
    }
  }
}
