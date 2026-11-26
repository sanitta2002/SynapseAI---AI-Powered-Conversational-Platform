import { Document, model, Schema } from "mongoose";
import { User } from "../../../domain/entities/User";

export interface UserDocument extends Omit<User, "id">, Document {}
const UserSchema = new Schema<UserDocument>(
  {name: {
    type: String,
    required: true,
    trim: true,
  },
  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true
  },
  password:{
    type:String,
    required:true,
  },},
  {
   timestamps:true
  }
);

export const UserModel = model<UserDocument>("User", UserSchema);
