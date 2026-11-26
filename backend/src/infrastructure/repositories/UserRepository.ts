import { Model } from "mongoose";
import { CreateUserDTO } from "../../application/dtos/CreateUserDTO";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/interfaces/repositories/IUserRepository";
import { UserDocument } from "../database/models/UserModel";

export class UserRepository implements IUserRepository{
    constructor( protected readonly _model:Model<UserDocument>){}
 async create(userDate: CreateUserDTO): Promise<User> {
     const user =  await this._model.create(userDate)
     return {
        id:user.id,
        name: user.name,
        email: user.email,
        password:user.password
     }
 }
 async findByEmail(email: string): Promise<User | null> {
     const user = await this._model.findOne({email})

     if(!user) return null
     return {
        id:user.id.toString(),
        name:user.name,
        email:user.email,
        password:user.password
     }
 }
 async findById(id: string): Promise<User | null> {
     const user = await this._model.findById(id)
     if(!user) return null
     return {
        id:user.id.toString(),
        name:user.name,
        email:user.email,
        password:user.password
     }
 }
}