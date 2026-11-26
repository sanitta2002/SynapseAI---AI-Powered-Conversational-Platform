import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../container/tokens";
import { User } from "../../../domain/entities/User";
import { IUserRepository } from "../../../domain/interfaces/repositories/IUserRepository";
import { IPasswordService } from "../../../domain/interfaces/services/IPasswordService";
import { IRegisterUserUseCase } from "../../../domain/interfaces/usecase/IRegisterUserUseCase";
import { CreateUserDTO } from "../../dtos/CreateUserDTO";
@injectable()
export class RegisterUserUseCase implements IRegisterUserUseCase {
  constructor(
    @inject(TOKENS.IUserRepository)
    private readonly _userRepository: IUserRepository,

    @inject(TOKENS.IPasswordService)
    private readonly _passwordService: IPasswordService
  ) {}

  async execute(userData: CreateUserDTO): Promise<User> {
      const normalizedData = {
        ...userData,
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
      };
      const existingUser = await this._userRepository.findByEmail(normalizedData.email)
      if(existingUser){
        throw new Error('User already exists')
      }
      const hashedPassword = await this._passwordService.hashPassword(userData.password)
      return this._userRepository.create({
        ...normalizedData,
        password:hashedPassword
      })
  }
}
