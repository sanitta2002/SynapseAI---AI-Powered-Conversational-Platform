import { inject, injectable } from "tsyringe";
import { ILoginUserUseCase } from "../../../domain/interfaces/usecase/ILoginUserUseCase";
import { IUserRepository } from "../../../domain/interfaces/repositories/IUserRepository";
import { TOKENS } from "../../../container/tokens";
import { IPasswordService } from "../../../domain/interfaces/services/IPasswordService";
import { User } from "../../../domain/entities/User";
import { LoginDTO } from "../../dtos/LoginDTO";

@injectable()
export class LoginUserUseCase implements ILoginUserUseCase {
  constructor(
    @inject(TOKENS.IUserRepository)
    private readonly _userRepository: IUserRepository,

    @inject(TOKENS.IPasswordService)
    private readonly _passwordService: IPasswordService,
  ) {}

  async execute(loginData: LoginDTO): Promise<User> {
    const user = await this._userRepository.findByEmail(loginData.email);
    if (!user) {
      throw new Error('"Invalid email or password"');
    }
    const isPasswordValid = await this._passwordService.comparePassword(
      loginData.password,
      user.password,
    );
    return user
  }
}
