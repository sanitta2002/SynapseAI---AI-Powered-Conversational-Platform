
import { CreateUserDTO } from "../../../application/dtos/CreateUserDTO";
import { User } from "../../../domain/entities/User";

export interface IRegisterUserUseCase {
  execute(userData: CreateUserDTO): Promise<User>;
}