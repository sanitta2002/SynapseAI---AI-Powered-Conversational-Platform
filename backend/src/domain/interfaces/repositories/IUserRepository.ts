import { CreateUserDTO } from "../../../application/dtos/CreateUserDTO";
import { User } from "../../entities/User";

export interface IUserRepository{
    create(userDate:CreateUserDTO):Promise<User>
    findByEmail(email:string):Promise<User |null>
    findById(id: string): Promise<User | null>;
}