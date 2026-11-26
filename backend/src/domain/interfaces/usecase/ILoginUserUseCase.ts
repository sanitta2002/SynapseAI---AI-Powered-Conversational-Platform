import { LoginDTO } from "../../../application/dtos/LoginDTO";
import { User } from "../../entities/User";

export interface ILoginUserUseCase {
  execute(loginData: LoginDTO): Promise<User>;
}