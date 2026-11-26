import "reflect-metadata";
import { container } from "tsyringe";

import { TOKENS } from "./tokens";

import { RegisterUserUseCase } from "../application/use-cases/user/RegisterUserUseCase";
import { IUserRepository } from "../domain/interfaces/repositories/IUserRepository";
import { UserRepository } from "../infrastructure/repositories/UserRepository";
import { IPasswordService } from "../domain/interfaces/services/IPasswordService";
import { PasswordService } from "../application/services/PasswordService";
import { IRegisterUserUseCase } from "../domain/interfaces/usecase/IRegisterUserUseCase";
import { ILoginUserUseCase } from "../domain/interfaces/usecase/ILoginUserUseCase";
import { LoginUserUseCase } from "../application/use-cases/user/LoginUserUseCase";

container.register<IUserRepository>(TOKENS.IUserRepository, {
  useClass: UserRepository,
});

container.register<IPasswordService>(TOKENS.IPasswordService, {
  useClass: PasswordService,
});

container.register<IRegisterUserUseCase>(TOKENS.IRegisterUserUseCase, {
  useClass: RegisterUserUseCase,
});

container.register<ILoginUserUseCase>(TOKENS.ILoginUserUseCase,{
    useClass:LoginUserUseCase
})

export { container };
