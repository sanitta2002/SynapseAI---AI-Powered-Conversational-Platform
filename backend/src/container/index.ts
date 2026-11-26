import "reflect-metadata";
import { container } from "tsyringe";

import { TOKENS } from "./tokens";

import { RegisterUserUseCase } from "../application/use-cases/user/RegisterUserUseCase";
import { IUserRepository } from "../domain/interfaces/repositories/IUserRepository";
import { UserRepository } from "../infrastructure/repositories/UserRepository";
import { IPasswordService } from "../domain/interfaces/services/IPasswordService";
import { PasswordService } from "../application/services/PasswordService";
import { IRegisterUserUseCase } from "../domain/interfaces/usecase/IRegisterUserUseCase";

container.register<IUserRepository>(TOKENS.IUserRepository, {
  useClass: UserRepository,
});

container.register<IPasswordService>(TOKENS.IPasswordService, {
  useClass: PasswordService,
});

container.register<IRegisterUserUseCase>(TOKENS.IRegisterUserUseCase, {
  useClass: RegisterUserUseCase,
});

export { container };
