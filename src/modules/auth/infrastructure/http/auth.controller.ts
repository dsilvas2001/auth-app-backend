import type { RequestHandler } from 'express'
import { getAuthUser } from '@/shared/infrastructure/http/middlewares/authenticate'
import type { GetProfileUseCase } from '../../application/use-cases/get-profile.use-case'
import type { LoginUseCase } from '../../application/use-cases/login.use-case'
import type { RegisterUseCase } from '../../application/use-cases/register.use-case'
import { loginSchema, registerSchema } from './auth.schemas'

export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly getProfileUseCase: GetProfileUseCase,
  ) {}

  login: RequestHandler = async (req, res) => {
    const dto = loginSchema.parse(req.body)
    res.json(await this.loginUseCase.execute(dto))
  }

  register: RequestHandler = async (req, res) => {
    const dto = registerSchema.parse(req.body)
    res.status(201).json(await this.registerUseCase.execute(dto))
  }

  me: RequestHandler = async (req, res) => {
    const { userId } = getAuthUser(req)
    res.json(await this.getProfileUseCase.execute(userId))
  }
}
